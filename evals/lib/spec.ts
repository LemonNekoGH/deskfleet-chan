import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const __dirname = dirname(fileURLToPath(import.meta.url))
export const EVALS_ROOT = resolve(__dirname, '..')
export const REPO_ROOT = resolve(EVALS_ROOT, '..')

export type ScenarioId = 'normal-standing' | 'upper-portrait' | 'working-screen' | 'flustered-warning'

export interface TagRule {
  alt_tags?: string[]
  applies_to: 'all' | ScenarioId[]
  max_prob?: number
  min_prob?: number
  tag: string
}

export interface AtomicQuestion {
  applies_to: 'all' | ScenarioId[]
  depends_on?: string
  id: string
  label: { 'en': string, 'zh-Hans': string }
  question?: string
  question_by_scenario?: Partial<Record<ScenarioId, string>>
  weight: number
}

export interface CharacterSpecYaml {
  evaluation: {
    atomic_questions: AtomicQuestion[]
    thresholds: {
      ccip_diff_perfect: number
      ccip_diff_zero: number
      palette_delta_e_perfect: number
      palette_delta_e_zero: number
    }
    wd14_tags: {
      core: TagRule[]
      forbidden: TagRule[]
    }
  }
  id: string
  palette: Record<string, {
    alt_hex?: string
    hex: string
    primary_garment_target?: boolean
    role: string
  }>
  references: {
    archive_raw_v1: string
    canonical_standing: string
    palette_card: string
    proportion_mannequin: string
  }
  scenarios: Record<ScenarioId, {
    description: string
    framing: string
    state: string
  }>
  seeds: {
    full: number[]
    smoke: number[]
  }
  version: number
}

let cachedSpec: CharacterSpecYaml | undefined

export function loadCharacterSpec(): CharacterSpecYaml {
  if (cachedSpec == null) {
    const raw = readFileSync(resolve(REPO_ROOT, 'spec/character.yaml'), 'utf8')
    cachedSpec = parse(raw) as CharacterSpecYaml
  }
  return cachedSpec
}

export function ruleAppliesToScenario(appliesTo: 'all' | ScenarioId[], scenario: ScenarioId): boolean {
  return appliesTo === 'all' || appliesTo.includes(scenario)
}

export function resolveQuestionText(q: AtomicQuestion, scenario: ScenarioId): string {
  const byScenario = q.question_by_scenario?.[scenario]
  if (byScenario != null)
    return byScenario
  if (q.question != null)
    return q.question
  throw new Error(`Atomic question "${q.id}" has no question text for scenario "${scenario}".`)
}
