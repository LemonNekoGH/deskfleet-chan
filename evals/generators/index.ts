import { resolve } from 'node:path'
import { EVALS_ROOT } from '../lib/spec.js'
import { createLocalDirGenerator } from './local-dir.js'
import { createNovelAiV5Generator } from './novelai-v5.js'
import type { GeneratorAdapter } from './types.js'

export function resolveGenerator(generatorId: string, env: Record<string, string | undefined> = process.env): GeneratorAdapter {
  if (generatorId === 'local-dir') {
    const dir = env.EVAL_IMAGES_DIR ?? resolve(EVALS_ROOT, 'fixtures')
    return createLocalDirGenerator(dir)
  }
  if (generatorId === 'novelai-v5') {
    return createNovelAiV5Generator({ apiToken: env.NAI_API_TOKEN })
  }
  throw new Error(`Unknown generator "${generatorId}". Supported: "local-dir", "novelai-v5".`)
}

export * from './local-dir.js'
export * from './novelai-v5.js'
export * from './types.js'
