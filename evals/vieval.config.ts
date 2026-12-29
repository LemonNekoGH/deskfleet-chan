import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vieval'

const evalsDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(evalsDir, '..')

// Load .env from repository root first, allowing evals/.env or process.env to override.
const env = {
  ...loadEnv('test', repoRoot, ''),
  ...loadEnv('test', evalsDir, ''),
}

const generators = (env.EVAL_GENERATOR ?? 'novelai-v5').split(',').map(s => s.trim()).filter(Boolean)
const scenarios = (env.EVAL_SCENARIOS ?? 'normal-standing,upper-portrait,working-screen,flustered-warning')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean)

const imageGeneratorModels = [
  {
    aliases: ['local-dir'],
    id: 'image-gen:local-dir',
    inferenceExecutor: 'image-gen',
    inferenceExecutorId: 'image-gen',
    model: 'local-dir',
  },
  {
    aliases: ['novelai-v5'],
    id: 'image-gen:novelai-v5',
    inferenceExecutor: 'image-gen',
    inferenceExecutorId: 'image-gen',
    model: 'nai-diffusion-5-full',
  },
]

export default defineConfig({
  env,
  models: imageGeneratorModels,
  projects: [
    {
      include: ['tasks/sanity.eval.ts'],
      inferenceExecutors: [{ id: 'image-gen' }],
      name: 'sanity',
      root: '.',
    },
    {
      include: ['tasks/reproducibility.eval.ts'],
      inferenceExecutors: [{ id: 'image-gen' }],
      name: 'reproducibility',
      root: '.',
      runMatrix: {
        extend: {
          generator: generators,
          scenario: scenarios,
        },
      },
    },
  ],
  // Global single-case concurrency protects NovelAI subscriptions from HTTP 429 parallel generation errors.
  scheduler: {
    concurrency: {
      case: 1,
    },
  },
})
