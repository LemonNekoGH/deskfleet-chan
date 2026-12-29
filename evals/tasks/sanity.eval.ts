import { resolve } from 'node:path'
import { describeTask, expect } from 'vieval'
import { ALL_CHARACTER_SCORES, evaluateImageWithJury } from '../graders/jury.js'
import { loadCharacterSpec, REPO_ROOT } from '../lib/spec.js'

describeTask('grader-calibration', ({ caseOf }) => {
  const spec = loadCharacterSpec()
  const polishedPath = resolve(REPO_ROOT, spec.references.canonical_standing)
  const rawPath = resolve(REPO_ROOT, spec.references.archive_raw_v1)

  let polishedSummary: Awaited<ReturnType<typeof evaluateImageWithJury>> | undefined
  let rawSummary: Awaited<ReturnType<typeof evaluateImageWithJury>> | undefined

  caseOf('canonical-polished-standing', async (context) => {
    polishedSummary = await evaluateImageWithJury(context, {
      artifactName: 'normal-standing.jpg',
      generatorId: 'canonical',
      imagePath: polishedPath,
      scenario: 'normal-standing',
    })
    expect(polishedSummary.paletteScore).toBeGreaterThanOrEqual(0.8)
    expect(polishedSummary.identityScore).toBeGreaterThanOrEqual(0.95)
  })

  caseOf('archive-nai-v1-unretouched-vs-polished', async (context) => {
    rawSummary = await evaluateImageWithJury(context, {
      artifactName: 'v1-seed-3966549390-raw.png',
      generatorId: 'novelai-v5-archive',
      imagePath: rawPath,
      scenario: 'normal-standing',
      seed: 3966549390,
    })

    // The unretouched mint-shifted raw image must have larger #9AD9FF color drift than the calibrated reference.
    if (polishedSummary != null) {
      expect(polishedSummary.paletteScore).toBeGreaterThan(rawSummary.paletteScore)
      expect(polishedSummary.deltaE00).toBeLessThan(rawSummary.deltaE00)
      expect(polishedSummary.autoApprox).toBeGreaterThan(rawSummary.autoApprox)
    }
  })
}, {
  concurrency: { case: 1 },
  scores: ALL_CHARACTER_SCORES,
})
