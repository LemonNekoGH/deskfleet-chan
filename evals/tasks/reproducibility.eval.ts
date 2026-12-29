import { extname } from 'node:path'
import { describeTask, expect } from 'vieval'
import { resolveGenerator } from '../generators/index.js'
import { ALL_CHARACTER_SCORES, evaluateImageWithJury } from '../graders/jury.js'
import { loadCharacterSpec } from '../lib/spec.js'
import type { ScenarioId } from '../lib/spec.js'

const spec = loadCharacterSpec()
const tier = process.env.EVAL_TIER === 'full' ? 'full' : 'smoke'
const seeds = spec.seeds[tier]

describeTask('character-reproducibility', ({ casesFromInputs }) => {
  const seedInputs = seeds.map(seed => ({ seed }))

  casesFromInputs('seed', seedInputs, async (context) => {
    const generatorId = String(context.matrix.run.generator ?? process.env.EVAL_GENERATOR ?? 'novelai-v5')
    const scenario = String(context.matrix.run.scenario ?? 'normal-standing') as ScenarioId
    const { seed } = context.matrix.inputs

    const generator = resolveGenerator(generatorId)
    const gen = await generator.generate({
      scenario,
      seed,
      signal: context.signal,
    })

    const ext = extname(gen.imagePath) || '.png'
    const summary = await evaluateImageWithJury(context, {
      artifactName: `${scenario}-seed-${seed}${ext}`,
      generatorId,
      imagePath: gen.imagePath,
      latencyMs: gen.latencyMs,
      scenario,
      seed,
    })

    expect(summary.autoApprox).toBeGreaterThanOrEqual(0)
  })
}, {
  scores: ALL_CHARACTER_SCORES,
})
