import { existsSync, readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { EVALS_ROOT, loadCharacterSpec, ruleAppliesToScenario } from '../lib/spec.js'
import type { ScenarioId } from '../lib/spec.js'

export interface HumanAnnotationFile {
  annotator?: string
  /**
   * Keyed by `<generator>/<scenario>/seed-<seed>` or image file basename (e.g. `normal-standing.jpg`).
   * Values map questionId -> 0 | 0.5 | 1.
   */
  items: Record<string, {
    answers: Record<string, number>
    note?: string
  }>
}

export interface HumanGradeResult {
  annotator?: string
  answers?: Record<string, number>
  found: boolean
  rationale: string
  score?: number
}

export function gradeHuman(options: {
  generatorId: string
  imagePath: string
  keyOverride?: string
  scenario: ScenarioId
  seed?: number
}): HumanGradeResult {
  const filePath = resolve(
    EVALS_ROOT,
    process.env.EVAL_HUMAN_SCORES ?? 'annotations/human-scores.json',
  )
  if (!existsSync(filePath)) {
    return {
      found: false,
      rationale: 'No human annotations file at evals/annotations/human-scores.json (use evals/tools/annotator.html).',
    }
  }

  const parsed = JSON.parse(readFileSync(filePath, 'utf8')) as HumanAnnotationFile
  const keysToTry = [
    options.keyOverride,
    options.seed != null ? `${options.generatorId}/${options.scenario}/seed-${options.seed}` : undefined,
    options.seed != null ? `${options.scenario}/seed-${options.seed}` : undefined,
    basename(options.imagePath),
  ].filter((k): k is string => Boolean(k))

  const entryKey = keysToTry.find(k => parsed.items[k] != null)
  if (entryKey == null) {
    return {
      annotator: parsed.annotator,
      found: false,
      rationale: `No human annotation recorded for ${keysToTry[0] ?? basename(options.imagePath)}.`,
    }
  }

  const entry = parsed.items[entryKey]!
  const spec = loadCharacterSpec()
  const activeQuestions = spec.evaluation.atomic_questions.filter(q => ruleAppliesToScenario(q.applies_to, options.scenario))

  const resolvedAnswers: Record<string, number> = {}
  let weightedSum = 0
  let totalWeight = 0

  for (const q of activeQuestions) {
    if (q.depends_on != null && (resolvedAnswers[q.depends_on] ?? 1) === 0) {
      resolvedAnswers[q.id] = 0
      totalWeight += q.weight
      continue
    }
    const raw = entry.answers[q.id]
    if (raw == null)
      continue
    const clamped = Math.max(0, Math.min(1, raw))
    resolvedAnswers[q.id] = clamped
    weightedSum += clamped * q.weight
    totalWeight += q.weight
  }

  if (totalWeight === 0) {
    return {
      annotator: parsed.annotator,
      found: false,
      rationale: `Human entry "${entryKey}" has no scored questions.`,
    }
  }

  const score = Number((weightedSum / totalWeight).toFixed(4))
  return {
    annotator: parsed.annotator ?? 'human',
    answers: resolvedAnswers,
    found: true,
    rationale: entry.note
      ? `Human (${parsed.annotator ?? 'reviewer'}): ${score.toFixed(3)} — ${entry.note}`
      : `Human (${parsed.annotator ?? 'reviewer'}): ${score.toFixed(3)}`,
    score,
  }
}
