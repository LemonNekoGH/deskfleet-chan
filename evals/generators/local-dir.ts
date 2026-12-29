import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { GenerationRequest, GenerationResult, GeneratorAdapter } from './types.js'

const EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'] as const

export function createLocalDirGenerator(baseDir: string): GeneratorAdapter {
  const root = resolve(baseDir)
  return {
    id: 'local-dir',
    async generate(req: GenerationRequest): Promise<GenerationResult> {
      const candidates: string[] = []
      for (const ext of EXTENSIONS) {
        candidates.push(
          resolve(root, req.scenario, `seed-${req.seed}.${ext}`),
          resolve(root, req.scenario, `${req.seed}.${ext}`),
          resolve(root, `${req.scenario}_seed-${req.seed}.${ext}`),
          resolve(root, `${req.scenario}_${req.seed}.${ext}`),
          resolve(root, `seed-${req.seed}.${ext}`),
        )
      }
      const match = candidates.find(p => existsSync(p))
      if (match == null) {
        throw new Error(
          `No local image found for scenario="${req.scenario}" seed=${req.seed} under ${root}. `
          + `Expected <dir>/${req.scenario}/seed-${req.seed}.{png,jpg,webp}.`,
        )
      }
      return {
        cached: true,
        generatorId: 'local-dir',
        imagePath: match,
        latencyMs: 0,
      }
    },
  }
}
