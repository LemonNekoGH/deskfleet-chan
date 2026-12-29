import type { ScenarioId } from '../lib/spec.js'

export interface GenerationRequest {
  scenario: ScenarioId
  seed: number
  signal?: AbortSignal
}

export interface GenerationResult {
  cached: boolean
  generatorId: string
  imagePath: string
  latencyMs: number
  metadata?: Record<string, unknown>
  promptHash?: string
}

export interface GeneratorAdapter {
  readonly id: string
  generate: (req: GenerationRequest) => Promise<GenerationResult>
}
