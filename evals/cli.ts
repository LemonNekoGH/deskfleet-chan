import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { EVALS_ROOT } from './lib/spec.ts'
import { startAnnotateServer } from './tools/annotate-server.ts'

const VIEVAL_BIN = resolve(EVALS_ROOT, 'node_modules/.bin/vieval')
const REPORTS_ROOT = resolve(EVALS_ROOT, '.vieval/reports')

function runVieval(args: string[], extraEnv: Record<string, string> = {}): number {
  const res = spawnSync(VIEVAL_BIN, args, {
    cwd: EVALS_ROOT,
    env: { ...process.env, ...extraEnv },
    stdio: 'inherit',
  })
  return res.status ?? 1
}

interface DiscoveredRun {
  dir: string
  experiment: string
  mtimeMs: number
  project: string
}

function findCompletedRuns(root: string): DiscoveredRun[] {
  if (!existsSync(root))
    return []
  const runs: DiscoveredRun[] = []
  const walk = (dir: string, depth: number) => {
    if (depth > 6)
      return
    const entries = readdirSync(dir, { withFileTypes: true })
    if (entries.some(e => e.isFile() && e.name === 'events.jsonl')) {
      const parts = dir.split('/')
      // .../<workspace>/<project>/<experiment>/<attempt>/<run>
      const experiment = parts.at(-3) ?? 'unknown'
      const project = parts.at(-4) ?? 'unknown'
      const mtimeMs = statSync(resolve(dir, 'events.jsonl')).mtimeMs
      runs.push({ dir, experiment, mtimeMs, project })
      return
    }
    for (const e of entries) {
      if (e.isDirectory())
        walk(resolve(dir, e.name), depth + 1)
    }
  }
  walk(root, 0)
  return runs.sort((a, b) => a.mtimeMs - b.mtimeMs)
}

function printHelp(): void {
  console.log(`DeskFleet-chan 评测快捷入口 (无需 cd、无需记环境变量)

用法:
  ./eval check [--open]                     零成本自检（对比精修定稿 vs 未修底图）
  ./eval run [选项]                         跑角色复现率评测（默认读取根目录 .env）
      -s, --scene <场景>                    只跑指定场景 (如 normal-standing)
      -n, --name <实验名>                   给本次实验起个短名字，方便后续 diff (如 v1, v2)
      -d, --dir <图片目录>                  不调生图 API，直接评测某目录下的本地图片
      --full                                跑满 16 seeds (默认 smoke 只跑 4 seeds)
      --open                                跑完自动在浏览器打开可视化报告
  ./eval human [-d <图片目录>] [--sanity]   自动开浏览器给图片打分，按键即自动保存，无需挪文件
  ./eval diff [实验A] [实验B]               对比两次实验涨跌（不填参数默认对比最近两次）
  ./eval view                               在浏览器打开历史评测看板
`)
}

async function main(): Promise<number> {
  const [sub = 'help', ...rest] = process.argv.slice(2)

  if (sub === 'help' || sub === '-h' || sub === '--help') {
    printHelp()
    return 0
  }

  if (sub === 'check') {
    const { values } = parseArgs({
      args: rest,
      options: { open: { default: false, type: 'boolean' } },
    })
    const extraFlags = values.open ? ['--with-viewer', '--open'] : []
    return runVieval(['run', '--config', './vieval.config.ts', '--project', 'sanity', ...extraFlags])
  }

  if (sub === 'run') {
    const { values } = parseArgs({
      args: rest,
      options: {
        dir: { short: 'd', type: 'string' },
        full: { default: false, type: 'boolean' },
        name: { short: 'n', type: 'string' },
        open: { default: false, type: 'boolean' },
        scene: { short: 's', type: 'string' },
      },
    })
    const extraEnv: Record<string, string> = {
      EVAL_TIER: values.full ? 'full' : 'smoke',
    }
    if (values.dir != null) {
      extraEnv.EVAL_GENERATOR = 'local-dir'
      extraEnv.EVAL_IMAGES_DIR = resolve(process.cwd(), values.dir)
    }
    if (values.scene != null) {
      extraEnv.EVAL_SCENARIOS = values.scene
    }
    const cliArgs = ['run', '--config', './vieval.config.ts', '--project', 'reproducibility']
    if (values.name != null)
      cliArgs.push('--experiment', values.name)
    if (values.open)
      cliArgs.push('--with-viewer', '--open')
    return runVieval(cliArgs, extraEnv)
  }

  if (sub === 'human') {
    const { values } = parseArgs({
      args: rest,
      options: {
        'dir': { short: 'd', type: 'string' },
        'no-open': { default: false, type: 'boolean' },
        'sanity': { default: false, type: 'boolean' },
      },
    })
    await startAnnotateServer({
      dir: values.dir != null ? resolve(process.cwd(), values.dir) : undefined,
      open: !values['no-open'],
      sanityOnly: values.sanity,
    })
    return 0
  }

  if (sub === 'view') {
    return runVieval(['viewer', REPORTS_ROOT, '--open'])
  }

  if (sub === 'diff') {
    const allRuns = findCompletedRuns(REPORTS_ROOT)
    const reproRuns = allRuns.filter(r => r.project === 'reproducibility')
    const pool = reproRuns.length >= 2 ? reproRuns : allRuns

    let left: DiscoveredRun | undefined
    let right: DiscoveredRun | undefined

    if (rest.length >= 2) {
      left = [...pool].reverse().find(r => r.experiment === rest[0] || r.dir.includes(rest[0]!))
      right = [...pool].reverse().find(r => r.experiment === rest[1] || r.dir.includes(rest[1]!))
    }
    else if (pool.length >= 2) {
      left = pool.at(-2)
      right = pool.at(-1)
    }

    if (left == null || right == null) {
      console.error('至少需要两次已完成的运行记录才能对比（可先跑两次 `./eval run -n v1` 和 `./eval run -n v2`）。')
      return 1
    }
    console.log(`对比: [${left.experiment}] vs [${right.experiment}]`)
    return runVieval(['report', 'compare', left.dir, right.dir, '--score', 'char.auto'])
  }

  console.error(`未知子命令: "${sub}"\n`)
  printHelp()
  return 1
}

main().then((code) => {
  process.exitCode = code
})
