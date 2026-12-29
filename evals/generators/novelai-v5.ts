import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { unzipSync } from 'fflate'
import { EVALS_ROOT, REPO_ROOT } from '../lib/spec.js'
import type { ScenarioId } from '../lib/spec.js'
import type { GenerationRequest, GenerationResult, GeneratorAdapter } from './types.js'

interface NovelAiCharacterConfig {
  character_caption: string
  defaults: Record<string, unknown>
  endpoint: string
  model: string
  negative_base: string
  quality_suffix: string
}

interface NovelAiScenarioEntry {
  base_caption: string
  character_state_append: string
  description: string
  height: number
  negative_append?: string
  state: string
  width: number
}

interface NovelAiScenariosConfig {
  scenarios: Record<ScenarioId, NovelAiScenarioEntry>
}

function extractPngFromResponse(bytes: Uint8Array): Uint8Array {
  // Raw PNG magic: 89 50 4E 47
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) {
    return bytes
  }
  // PK ZIP magic: 50 4B 03 04
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4B) {
    const entries = unzipSync(bytes)
    const pngName = Object.keys(entries).find(name => name.toLowerCase().endsWith('.png')) ?? Object.keys(entries)[0]
    if (pngName == null)
      throw new Error('NovelAI returned an empty ZIP archive.')
    return entries[pngName]!
  }
  throw new Error('Unexpected response format from NovelAI (neither PNG nor ZIP).')
}

export function createNovelAiV5Generator(options: { apiToken?: string, cacheDir?: string } = {}): GeneratorAdapter {
  const charPath = resolve(REPO_ROOT, 'prompts/novelai-v5/character.json')
  const scenPath = resolve(REPO_ROOT, 'prompts/novelai-v5/scenarios.json')
  const charCfg = JSON.parse(readFileSync(charPath, 'utf8')) as NovelAiCharacterConfig
  const scenCfg = JSON.parse(readFileSync(scenPath, 'utf8')) as NovelAiScenariosConfig
  const cacheRoot = options.cacheDir ?? resolve(EVALS_ROOT, '.vieval/cache/novelai-v5')

  return {
    id: 'novelai-v5',
    async generate(req: GenerationRequest): Promise<GenerationResult> {
      const scenario = scenCfg.scenarios[req.scenario]
      if (scenario == null)
        throw new Error(`Scenario "${req.scenario}" is not defined in prompts/novelai-v5/scenarios.json.`)

      const baseCaption = `${scenario.base_caption}, ${charCfg.quality_suffix}`
      const charCaption = `${charCfg.character_caption}, ${scenario.character_state_append}`
      const negativeCaption = scenario.negative_append
        ? `${charCfg.negative_base}, ${scenario.negative_append}`
        : charCfg.negative_base

      const payload = {
        action: 'generate',
        input: baseCaption,
        model: charCfg.model,
        parameters: {
          ...charCfg.defaults,
          height: scenario.height,
          n_samples: 1,
          seed: req.seed,
          v4_negative_prompt: {
            caption: {
              base_caption: negativeCaption,
              char_captions: [{ centers: [{ x: 0.5, y: 0.5 }], char_caption: '' }],
            },
            legacy_uc: false,
          },
          v4_prompt: {
            caption: {
              base_caption: baseCaption,
              char_captions: [{ centers: [{ x: 0.5, y: 0.5 }], char_caption: charCaption }],
            },
            use_coords: false,
            use_order: true,
          },
          width: scenario.width,
        },
      }

      const promptHash = createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 12)
      const cacheFile = resolve(cacheRoot, req.scenario, `seed-${req.seed}-${promptHash}.png`)
      if (existsSync(cacheFile)) {
        return {
          cached: true,
          generatorId: 'novelai-v5',
          imagePath: cacheFile,
          latencyMs: 0,
          promptHash,
        }
      }

      const token = options.apiToken ?? process.env.NAI_API_TOKEN
      if (!token) {
        throw new Error(
          'Missing NAI_API_TOKEN environment variable for generator "novelai-v5" (and image was not found in local cache). '
          + 'Set NAI_API_TOKEN or use EVAL_GENERATOR=local-dir with pre-generated images.',
        )
      }

      const t0 = performance.now()
      const res = await fetch(charCfg.endpoint, {
        body: JSON.stringify(payload),
        headers: {
          'Accept': 'application/x-zip-compressed, image/png',
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        method: 'POST',
        signal: req.signal,
      })

      if (!res.ok) {
        const errBody = await res.text().catch(() => '')
        throw new Error(`NovelAI API HTTP ${res.status}: ${errBody.slice(0, 240)}`)
      }

      const bytes = new Uint8Array(await res.arrayBuffer())
      const png = extractPngFromResponse(bytes)
      const latencyMs = Math.round(performance.now() - t0)

      mkdirSync(dirname(cacheFile), { recursive: true })
      const tmpFile = `${cacheFile}.tmp-${process.pid}`
      writeFileSync(tmpFile, png)
      renameSync(tmpFile, cacheFile)

      return {
        cached: false,
        generatorId: 'novelai-v5',
        imagePath: cacheFile,
        latencyMs,
        promptHash,
      }
    },
  }
}
