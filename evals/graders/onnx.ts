import { spawn } from 'node:child_process'
import type { ChildProcessWithoutNullStreams } from 'node:child_process'
import { resolve } from 'node:path'
import { createInterface } from 'node:readline'
import { EVALS_ROOT, loadCharacterSpec, REPO_ROOT, ruleAppliesToScenario } from '../lib/spec.js'
import type { ScenarioId, TagRule } from '../lib/spec.js'

export interface OnnxGradeResult {
  aestheticLabel: string
  aestheticRationale: string
  aestheticScore: number
  ccipDiff: number
  coreTagDetails: Record<string, number>
  forbiddenViolations: Array<{ prob: number, tag: string }>
  identityRationale: string
  identityScore: number
  tagRationale: string
  tagScore: number
}

interface WorkerResponse {
  aesthetic_label?: string
  aesthetic_percentile?: number
  ccip_diff?: number
  error?: string
  id?: number
  ok?: boolean
  ready?: boolean
  tags?: Record<string, number>
}

class OnnxWorkerClient {
  private nextId = 1
  private pending = new Map<number, { reject: (err: Error) => void, resolve: (val: WorkerResponse) => void }>()
  private proc: ChildProcessWithoutNullStreams | undefined
  private readyPromise: Promise<void> | undefined

  private setActiveRef(active: boolean): void {
    if (this.proc == null)
      return
    const method = active ? 'ref' : 'unref'
    this.proc[method]()
    ;(this.proc.stdin as unknown as { ref?: () => void, unref?: () => void })[method]?.()
    ;(this.proc.stdout as unknown as { ref?: () => void, unref?: () => void })[method]?.()
    ;(this.proc.stderr as unknown as { ref?: () => void, unref?: () => void })[method]?.()
  }

  private ensureStarted(): Promise<void> {
    if (this.readyPromise != null)
      return this.readyPromise

    const spec = loadCharacterSpec()
    const refPath = resolve(REPO_ROOT, spec.references.canonical_standing)
    const workerScript = resolve(EVALS_ROOT, 'graders/onnx_worker.py')

    this.readyPromise = new Promise<void>((resolveReady, rejectReady) => {
      const child = spawn('uv', ['run', '--script', workerScript, '--ref', refPath, '--stdio'], {
        cwd: EVALS_ROOT,
        stdio: ['pipe', 'pipe', 'pipe'],
      })
      this.proc = child

      let stderrBuf = ''
      child.stderr.on('data', (chunk: Buffer) => {
        stderrBuf += chunk.toString('utf8')
      })

      const rl = createInterface({ input: child.stdout })
      let initialized = false

      rl.on('line', (line) => {
        let msg: WorkerResponse
        try {
          msg = JSON.parse(line) as WorkerResponse
        }
        catch {
          return
        }
        if (!initialized && msg.ready) {
          initialized = true
          if (this.pending.size === 0)
            this.setActiveRef(false)
          resolveReady()
          return
        }
        if (msg.id != null) {
          const waiter = this.pending.get(msg.id)
          if (waiter != null) {
            this.pending.delete(msg.id)
            if (this.pending.size === 0)
              this.setActiveRef(false)
            if (msg.ok)
              waiter.resolve(msg)
            else
              waiter.reject(new Error(msg.error ?? 'ONNX worker error'))
          }
        }
      })

      child.on('exit', (code) => {
        rl.close()
        if (!initialized) {
          rejectReady(new Error(`ONNX worker exited early (code=${String(code)}): ${stderrBuf.slice(-500)}`))
        }
        for (const [, waiter] of this.pending) {
          waiter.reject(new Error(`ONNX worker terminated (code=${String(code)})`))
        }
        this.pending.clear()
        this.proc = undefined
        this.readyPromise = undefined
      })

      process.once('beforeExit', () => {
        this.dispose()
      })
      process.once('exit', () => {
        this.dispose()
      })
    })

    return this.readyPromise
  }

  async evaluate(imagePath: string): Promise<{
    aestheticLabel: string
    aestheticPercentile: number
    ccipDiff: number
    tags: Record<string, number>
  }> {
    await this.ensureStarted()
    const id = this.nextId++
    this.setActiveRef(true)
    const res = await new Promise<WorkerResponse>((resolveReq, rejectReq) => {
      this.pending.set(id, { reject: rejectReq, resolve: resolveReq })
      this.proc!.stdin.write(`${JSON.stringify({ id, image: resolve(imagePath) })}\n`)
    })
    return {
      aestheticLabel: res.aesthetic_label ?? 'unknown',
      aestheticPercentile: res.aesthetic_percentile ?? 0,
      ccipDiff: res.ccip_diff ?? 1,
      tags: res.tags ?? {},
    }
  }

  dispose(): void {
    if (this.proc != null && !this.proc.killed) {
      try {
        this.proc.stdin.write('{"cmd":"quit"}\n')
        this.proc.kill()
      }
      catch {}
    }
    this.proc = undefined
    this.readyPromise = undefined
  }
}

const sharedClient = new OnnxWorkerClient()

function bestTagProb(rule: TagRule, tags: Record<string, number>): { matchedTag: string, prob: number } {
  const candidates = [rule.tag, ...(rule.alt_tags ?? [])]
  let bestTag = rule.tag
  let bestProb = 0
  for (const name of candidates) {
    const p = tags[name] ?? 0
    if (p > bestProb) {
      bestProb = p
      bestTag = name
    }
  }
  return { matchedTag: bestTag, prob: bestProb }
}

export async function gradeOnnx(imagePath: string, scenario: ScenarioId): Promise<OnnxGradeResult> {
  const spec = loadCharacterSpec()
  const { ccip_diff_perfect: perfectDiff, ccip_diff_zero: zeroDiff } = spec.evaluation.thresholds
  const { aestheticLabel, aestheticPercentile, ccipDiff, tags } = await sharedClient.evaluate(imagePath)

  // 1. CCIP identity score
  let identityScore = 1
  if (ccipDiff >= zeroDiff) {
    identityScore = 0
  }
  else if (ccipDiff > perfectDiff) {
    identityScore = (zeroDiff - ccipDiff) / (zeroDiff - perfectDiff)
  }
  identityScore = Number(Math.max(0, Math.min(1, identityScore)).toFixed(4))

  // 2. WD-ViT-v3 core & forbidden tags score
  const activeCore = spec.evaluation.wd14_tags.core.filter(r => ruleAppliesToScenario(r.applies_to, scenario))
  const activeForbidden = spec.evaluation.wd14_tags.forbidden.filter(r => ruleAppliesToScenario(r.applies_to, scenario))

  const coreTagDetails: Record<string, number> = {}
  const missingCore: string[] = []
  let coreSum = 0

  for (const rule of activeCore) {
    const { prob } = bestTagProb(rule, tags)
    const threshold = rule.min_prob ?? 0.3
    coreTagDetails[rule.tag] = prob
    const unitScore = prob >= threshold ? 1 : prob / threshold
    if (prob < threshold)
      missingCore.push(`${rule.tag}(${prob.toFixed(2)}<${threshold})`)
    coreSum += Math.min(1, unitScore)
  }

  const forbiddenViolations: Array<{ prob: number, tag: string }> = []
  let penalty = 0
  for (const rule of activeForbidden) {
    const { matchedTag, prob } = bestTagProb(rule, tags)
    const maxProb = rule.max_prob ?? 0.25
    if (prob > maxProb) {
      forbiddenViolations.push({ prob, tag: matchedTag })
      penalty += Math.min(0.35, (prob - maxProb) * 0.6)
    }
  }

  const baseCoreScore = activeCore.length === 0 ? 1 : coreSum / activeCore.length
  const tagScore = Number(Math.max(0, Math.min(1, baseCoreScore - penalty)).toFixed(4))

  const missingNote = missingCore.length === 0 ? 'all core tags hit' : `weak/missing: ${missingCore.join(', ')}`
  const forbiddenNote = forbiddenViolations.length === 0
    ? 'no forbidden tags'
    : `violations: ${forbiddenViolations.map(v => `${v.tag}=${v.prob.toFixed(2)}`).join(', ')}`

  const aestheticScore = Number(Math.max(0, Math.min(1, aestheticPercentile)).toFixed(4))
  return {
    aestheticLabel,
    aestheticRationale: `anime_dbaesthetic tier="${aestheticLabel}" (percentile ${(aestheticScore * 100).toFixed(1)}%)`,
    aestheticScore,
    ccipDiff,
    coreTagDetails,
    forbiddenViolations,
    identityRationale: `CCIP difference = ${ccipDiff.toFixed(4)} vs canonical standing (<= ${perfectDiff} -> 1.0)`,
    identityScore,
    tagRationale: `WD-ViT-v3: ${missingNote}; ${forbiddenNote}`,
    tagScore,
  }
}

export function disposeOnnxWorker(): void {
  sharedClient.dispose()
}
