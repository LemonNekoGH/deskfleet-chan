import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { basename, dirname, extname, relative, resolve } from 'node:path'
import { platform } from 'node:process'
import { EVALS_ROOT, loadCharacterSpec, REPO_ROOT } from '../lib/spec.ts'
import type { ScenarioId } from '../lib/spec.ts'
import type { HumanAnnotationFile } from '../graders/human.ts'

interface ImageTarget {
  filePath: string
  key: string
  label: string
  scenario: ScenarioId
}

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp'])
const SCENARIOS = new Set<ScenarioId>(['normal-standing', 'upper-portrait', 'working-screen', 'flustered-warning'])

function walkImages(dir: string): string[] {
  if (!existsSync(dir))
    return []
  const out: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name)
    if (entry.isDirectory())
      out.push(...walkImages(full))
    else if (IMAGE_EXTS.has(extname(entry.name).toLowerCase()))
      out.push(full)
  }
  return out
}

function inferScenario(filePath: string): ScenarioId {
  const parts = filePath.split('/')
  for (const p of parts) {
    if (SCENARIOS.has(p as ScenarioId))
      return p as ScenarioId
  }
  for (const sc of SCENARIOS) {
    if (basename(filePath).startsWith(sc))
      return sc
  }
  return 'normal-standing'
}

function inferKey(filePath: string, customDir?: string): string {
  const base = basename(filePath)
  const scenario = inferScenario(filePath)
  const seedMatch = base.match(/seed-(\d+)/)
  if (customDir != null && seedMatch != null) {
    return `local-dir/${scenario}/seed-${seedMatch[1]}`
  }
  if (filePath.includes('/cache/novelai-v5/') && seedMatch != null) {
    return `novelai-v5/${scenario}/seed-${seedMatch[1]}`
  }
  return base
}

export function collectAnnotationTargets(options: { dir?: string, sanityOnly?: boolean } = {}): ImageTarget[] {
  const spec = loadCharacterSpec()

  if (options.dir != null) {
    const files = walkImages(resolve(options.dir)).sort()
    return files.map(f => ({
      filePath: f,
      key: inferKey(f, options.dir),
      label: relative(resolve(options.dir!), f),
      scenario: inferScenario(f),
    }))
  }

  const cacheDir = resolve(EVALS_ROOT, '.vieval/cache/novelai-v5')
  const cachedFiles = options.sanityOnly ? [] : walkImages(cacheDir).sort()
  if (cachedFiles.length > 0) {
    // Keep latest file per (scenario, seed)
    const byKey = new Map<string, string>()
    for (const f of cachedFiles) {
      const key = inferKey(f)
      const prev = byKey.get(key)
      if (prev == null || statSync(f).mtimeMs >= statSync(prev).mtimeMs)
        byKey.set(key, f)
    }
    return [...byKey.entries()].map(([key, f]) => ({
      filePath: f,
      key,
      label: key,
      scenario: inferScenario(f),
    }))
  }

  // Fallback to the built-in sanity pair so `./eval human` works out-of-the-box with 0 setup.
  const polished = resolve(REPO_ROOT, spec.references.canonical_standing)
  const raw = resolve(REPO_ROOT, spec.references.archive_raw_v1)
  return [
    { filePath: polished, key: basename(polished), label: '定稿立绘 (normal-standing.jpg)', scenario: 'normal-standing' },
    { filePath: raw, key: basename(raw), label: '初版未修底图 (v1-seed-3966549390-raw.png)', scenario: 'normal-standing' },
  ]
}

function openBrowser(url: string): void {
  const cmd = platform === 'darwin' ? 'open' : platform === 'win32' ? 'cmd' : 'xdg-open'
  const args = platform === 'win32' ? ['/c', 'start', url] : [url]
  execFile(cmd, args, () => {})
}

export async function startAnnotateServer(options: { dir?: string, open?: boolean, sanityOnly?: boolean } = {}): Promise<void> {
  const spec = loadCharacterSpec()
  const targets = collectAnnotationTargets(options)
  if (targets.length === 0) {
    throw new Error('没有找到可打分的图片。')
  }

  const savePath = resolve(EVALS_ROOT, process.env.EVAL_HUMAN_SCORES ?? 'annotations/human-scores.json')
  const existing: HumanAnnotationFile = existsSync(savePath)
    ? (JSON.parse(readFileSync(savePath, 'utf8')) as HumanAnnotationFile)
    : { annotator: 'lemonneko', items: {} }

  const persist = (next: HumanAnnotationFile) => {
    mkdirSync(dirname(savePath), { recursive: true })
    writeFileSync(savePath, `${JSON.stringify(next, null, 2)}\n`, 'utf8')
  }

  const html = renderAutoSaveHtml()

  await new Promise<void>((resolveDone) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1')

      if (req.method === 'GET' && url.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(html)
        return
      }

      if (req.method === 'GET' && url.pathname === '/api/state') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({
          annotations: existing,
          questions: spec.evaluation.atomic_questions,
          savePath: relative(REPO_ROOT, savePath),
          targets: targets.map((t, idx) => ({
            index: idx,
            key: t.key,
            label: t.label,
            scenario: t.scenario,
            url: `/api/image?i=${idx}`,
          })),
        }))
        return
      }

      if (req.method === 'GET' && url.pathname === '/api/image') {
        const idx = Number(url.searchParams.get('i') ?? -1)
        const target = targets[idx]
        if (target == null || !existsSync(target.filePath)) {
          res.writeHead(404)
          res.end('Not found')
          return
        }
        const ext = extname(target.filePath).toLowerCase()
        const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'
        res.writeHead(200, { 'Cache-Control': 'no-store', 'Content-Type': mime })
        res.end(readFileSync(target.filePath))
        return
      }

      if (req.method === 'POST' && url.pathname === '/api/save') {
        let body = ''
        req.on('data', chunk => (body += chunk))
        req.on('end', () => {
          const parsed = JSON.parse(body) as HumanAnnotationFile
          existing.annotator = parsed.annotator || 'lemonneko'
          existing.items = parsed.items ?? {}
          persist(existing)
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ ok: true, savedTo: relative(REPO_ROOT, savePath) }))
        })
        return
      }

      if (req.method === 'POST' && url.pathname === '/api/quit') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true }))
        setTimeout(() => {
          server.close(() => resolveDone())
        }, 80)
        return
      }

      res.writeHead(404)
      res.end('Not found')
    })

    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      const port = typeof addr === 'object' && addr != null ? addr.port : 0
      const url = `http://127.0.0.1:${port}`
      console.log(`碳基打分板已启动 (${targets.length} 张图，实时自动保存到 ${relative(REPO_ROOT, savePath)})：${url}`)
      console.log('网页点右上角「完成并退出」或终端按 Ctrl+C 结束。')
      if (options.open !== false)
        openBrowser(url)
    })
  })
}

function renderAutoSaveHtml(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>DeskFleet-chan 碳基评审打分板</title>
  <style>
    :root { color-scheme: dark; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
    body { margin: 0; display: grid; grid-template-columns: 1fr 440px; height: 100vh; background: #0f172a; color: #e2e8f0; }
    .stage { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 16px; overflow: hidden; background: #090d1a; }
    .stage img { max-width: 100%; max-height: calc(100vh - 84px); object-fit: contain; border-radius: 8px; background: #fff; }
    .toolbar { display: flex; gap: 10px; align-items: center; margin-bottom: 10px; font-size: 13px; }
    .panel { padding: 18px; overflow-y: auto; border-left: 1px solid #1e293b; display: flex; flex-direction: column; gap: 10px; }
    h1 { font-size: 15px; margin: 0; }
    .meta { font-size: 12px; color: #94a3b8; }
    .saved { color: #4ade80; font-size: 12px; }
    .q-row { padding: 9px 11px; border-radius: 8px; background: #1e293b; display: flex; flex-direction: column; gap: 6px; border: 1px solid transparent; }
    .q-row.active { border-color: #4db5ff; }
    .q-row.disabled { opacity: 0.4; }
    .q-title { font-size: 13px; font-weight: 600; }
    .btns { display: flex; gap: 6px; }
    button { cursor: pointer; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; border-radius: 6px; padding: 5px 10px; font-size: 12px; }
    button.sel-1 { background: #166534; border-color: #22c55e; }
    button.sel-05 { background: #854d0e; border-color: #eab308; }
    button.sel-0 { background: #991b1b; border-color: #ef4444; }
    .primary-btn { background: #0284c7; border-color: #38bdf8; font-weight: 600; }
    input { background: #0f172a; color: #e2e8f0; border: 1px solid #334155; border-radius: 6px; padding: 5px 8px; font-size: 12px; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="toolbar">
      <button id="prevBtn">← 上一张 ([)</button>
      <span id="counter">加载中...</span>
      <button id="nextBtn">下一张 (]) →</button>
    </div>
    <img id="preview" alt="评测图像" />
  </div>
  <div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <h1>DeskFleet-chan 碳基评审</h1>
      <button id="quitBtn" class="primary-btn">完成并退出</button>
    </div>
    <div class="meta">按键即自动存盘：<code>1</code> = ✓ (1.0) · <code>2</code> = △ (0.5) · <code>3</code> = ✗ (0.0) · <code>[ / ]</code> 切图</div>
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span id="scoreSummary" class="meta">当前得分：—</span>
      <span id="saveStatus" class="saved"></span>
    </div>
    <div id="questions"></div>
    <input id="noteInput" placeholder="可选备注（回车或切图自动保存）" />
  </div>
  <script>
    let state = null;
    let imgIndex = 0;
    let qCursor = 0;

    function activeQs() {
      if (!state) return [];
      const sc = state.targets[imgIndex]?.scenario || 'normal-standing';
      return state.questions.filter(q => q.applies_to === 'all' || q.applies_to.includes(sc));
    }

    async function saveNow() {
      if (!state) return;
      await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.annotations),
      });
      document.getElementById('saveStatus').textContent = '✓ 已自动保存';
    }

    function render() {
      if (!state || !state.targets.length) return;
      const target = state.targets[imgIndex];
      const qs = activeQs();
      document.getElementById('counter').textContent = (imgIndex + 1) + ' / ' + state.targets.length + ' · ' + target.label;
      document.getElementById('preview').src = target.url;

      const entry = state.annotations.items[target.key] || { answers: {}, note: '' };
      document.getElementById('noteInput').value = entry.note || '';

      let wSum = 0, wTotal = 0;
      const box = document.getElementById('questions');
      box.innerHTML = '';
      qs.forEach((q, idx) => {
        const parentZero = q.depends_on && entry.answers[q.depends_on] === 0;
        const val = parentZero ? 0 : entry.answers[q.id];
        if (val !== undefined) { wSum += val * q.weight; wTotal += q.weight; }

        const row = document.createElement('div');
        row.className = 'q-row ' + (idx === qCursor ? 'active ' : '') + (parentZero ? 'disabled' : '');
        row.onclick = () => { qCursor = idx; render(); };
        const zh = q.label?.['zh-Hans'] || q.label?.en || q.id;
        row.innerHTML = '<div class="q-title">' + (idx + 1) + '. ' + zh + '</div>';
        const btns = document.createElement('div');
        btns.className = 'btns';
        [[1, '✓ 1.0', 'sel-1'], [0.5, '△ 0.5', 'sel-05'], [0, '✗ 0.0', 'sel-0']].forEach(([v, label, cls]) => {
          const b = document.createElement('button');
          b.textContent = label;
          if (val === v) b.className = cls;
          b.disabled = Boolean(parentZero);
          b.onclick = (e) => { e.stopPropagation(); setAnswer(idx, v); };
          btns.appendChild(b);
        });
        row.appendChild(btns);
        box.appendChild(row);
      });
      document.getElementById('scoreSummary').textContent = wTotal > 0
        ? '当前得分：' + (wSum / wTotal).toFixed(3) + ' (' + target.scenario + ')'
        : '当前得分：未打分 (' + target.scenario + ')';
    }

    async function setAnswer(idx, val) {
      const qs = activeQs();
      const q = qs[idx];
      if (!q) return;
      const key = state.targets[imgIndex].key;
      state.annotations.items[key] = state.annotations.items[key] || { answers: {} };
      state.annotations.items[key].answers[q.id] = val;
      let next = idx + 1;
      while (next < qs.length && qs[next].depends_on && state.annotations.items[key].answers[qs[next].depends_on] === 0) next++;
      if (next < qs.length) qCursor = next;
      render();
      await saveNow();
    }

    document.getElementById('prevBtn').onclick = () => { if (imgIndex > 0) { imgIndex--; qCursor = 0; render(); } };
    document.getElementById('nextBtn').onclick = () => { if (imgIndex + 1 < state.targets.length) { imgIndex++; qCursor = 0; render(); } };
    document.getElementById('noteInput').onchange = async (e) => {
      const key = state.targets[imgIndex].key;
      state.annotations.items[key] = state.annotations.items[key] || { answers: {} };
      state.annotations.items[key].note = e.target.value;
      await saveNow();
    };
    document.getElementById('quitBtn').onclick = async () => {
      await saveNow();
      await fetch('/api/quit', { method: 'POST' });
      document.body.innerHTML = '<div style="padding:40px;font-size:15px;">✓ 打分已保存至 ' + state.savePath + '，可以直接关闭此标签页。</div>';
    };
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === '1') setAnswer(qCursor, 1);
      else if (e.key === '2') setAnswer(qCursor, 0.5);
      else if (e.key === '3') setAnswer(qCursor, 0);
      else if (e.key === '[') document.getElementById('prevBtn').click();
      else if (e.key === ']') document.getElementById('nextBtn').click();
      else if (e.key === 'ArrowDown') { qCursor = Math.min(activeQs().length - 1, qCursor + 1); render(); }
      else if (e.key === 'ArrowUp') { qCursor = Math.max(0, qCursor - 1); render(); }
    });

    fetch('/api/state').then(r => r.json()).then(data => { state = data; render(); });
  </script>
</body>
</html>`
}
