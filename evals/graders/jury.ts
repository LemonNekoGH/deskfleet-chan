import { extname } from 'node:path'
import { defineMetric, defineScore } from 'vieval'
import type { ScenarioId } from '../lib/spec.js'
import { gradeHuman } from './human.js'
import { gradeOnnx } from './onnx.js'
import { gradePalette } from './palette.js'
import { gradeVqa } from './vqa.js'

export const paletteDeltaEMetric = defineMetric('palette.deltaE00', {
  better: 'lower',
  description: {
    'en': 'CIEDE2000 perceptual color difference from canonical sky ice-blue (#9AD9FF).',
    'zh-Hans': '服装主蓝色块相对标准天空冰蓝 (#9AD9FF) 的 CIEDE2000 色差。',
  },
  label: { 'en': 'Garment Color ΔE00', 'zh-Hans': '服装色差 ΔE00' },
  unit: 'ΔE00',
})

export const ccipDiffMetric = defineMetric('identity.ccip_diff', {
  better: 'lower',
  description: {
    'en': 'DeepGHS CCIP feature distance from canonical standing illustration (< 0.18 indicates same character).',
    'zh-Hans': '相对标准立绘的 CCIP 二次元角色特征距离（通常 < 0.18 属于同一角色）。',
  },
  label: { 'en': 'CCIP Distance', 'zh-Hans': 'CCIP 角色距离' },
})

export const genLatencyMetric = defineMetric('generation.latency_ms', {
  better: 'lower',
  label: { 'en': 'Generation Latency', 'zh-Hans': '生图耗时' },
  unit: 'ms',
})

export const paletteScore = defineScore('char.palette', {
  description: {
    'en': 'Sky ice-blue (#9AD9FF) garment fidelity score mapped from CIEDE2000.',
    'zh-Hans': '天空冰蓝 (#9AD9FF) 服装主色还原度。',
  },
  grader: { id: 'ciede2000', kind: 'rule' },
  label: { 'en': 'Palette Fidelity', 'zh-Hans': '冰蓝色准' },
})

export const identityScore = defineScore('char.identity', {
  description: {
    'en': 'Anime character identity consistency via DeepGHS CCIP ONNX.',
    'zh-Hans': '基于 DeepGHS CCIP (ONNX) 的二次元角色身份一致性。',
  },
  grader: { id: 'dghs-ccip-onnx', kind: 'external' },
  label: { 'en': 'Character Identity (CCIP)', 'zh-Hans': '角色特征一致性' },
})

export const tagsScore = defineScore('char.tags', {
  description: {
    'en': 'Core visual tag recall minus forbidden tag penalties via WD-ViT-Tagger-v3 ONNX.',
    'zh-Hans': '基于 WD-ViT-v3 (ONNX) 的核心特征 Tag 命中率与违禁特征扣分。',
  },
  grader: { id: 'wd-vit-tagger-v3', kind: 'external' },
  label: { 'en': 'Attribute Tags (WD-v3)', 'zh-Hans': '特征标签命中' },
})

export const autoHeadlineScore = defineScore('char.auto', {
  combine: {
    weighted: [
      { score: identityScore, weight: 0.45 },
      { score: tagsScore, weight: 0.30 },
      { score: paletteScore, weight: 0.25 },
    ],
  },
  description: {
    'en': 'Default lightweight automated score (CCIP + WD-ViT-v3 + CIEDE2000), runnable everywhere without VLM APIs.',
    'zh-Hans': '默认轻量自动总分（CCIP + WD-ViT-v3 + 色准），零大模型依赖。',
  },
  label: { 'en': 'Auto Reproducibility', 'zh-Hans': '自动复现总分' },
  rank: 1,
})

export const juryEnsembleScore = defineScore('char.jury', {
  description: {
    'en': 'Adaptive carbon-silicon jury ensemble incorporating optional VLM VQAScore and low-weight human review.',
    'zh-Hans': '自适应碳硅陪审团总分（动态融合自动层、可选 VLM 是非题与低权重人类评审）。',
  },
  grader: { id: 'carbon-silicon-jury', kind: 'rule', reducer: 'weighted_available' },
  label: { 'en': 'Jury Ensemble', 'zh-Hans': '陪审团综合分' },
  rank: 2,
})

export const vqaScore = defineScore('char.vqa', {
  description: {
    'en': 'Optional VLM atomic Yes/No VQAScore over DSG-structured character questions.',
    'zh-Hans': '可选 VLM 细粒度原子是非题得分（VQAScore）。',
  },
  grader: { id: 'vlm-vqa', kind: 'model' },
  label: { 'en': 'Atomic VQA', 'zh-Hans': 'VLM 细节是非题' },
  rank: 3,
})

export const humanScore = defineScore('char.human', {
  description: {
    'en': 'Optional human reviewer scorecard from evals/tools/annotator.html (capped at 10% jury weight).',
    'zh-Hans': '可选人类评审打分（在陪审团总分中占 10% 低权重）。',
  },
  grader: { id: 'reviewer', kind: 'human' },
  label: { 'en': 'Human Review', 'zh-Hans': '碳基评审' },
  rank: 4,
})

export const aestheticScore = defineScore('char.aesthetic', {
  description: {
    'en': 'Standalone anime drawing quality & aesthetic percentile via HakuBooru/DeepGHS anime_dbaesthetic (kept separate from character consistency weights).',
    'zh-Hans': '基于 anime_dbaesthetic (ONNX) 的二次元画面美学/画质分位数（独立监控画崩，不挤占角色一致性权重）。',
  },
  grader: { id: 'anime-dbaesthetic', kind: 'external' },
  label: { 'en': 'Anime Aesthetic', 'zh-Hans': '二次元画质美学' },
  rank: 5,
})

export const ALL_CHARACTER_SCORES = [
  autoHeadlineScore,
  juryEnsembleScore,
  paletteScore,
  identityScore,
  tagsScore,
  vqaScore,
  humanScore,
  aestheticScore,
] as const

export interface JuryCaseSummary {
  aestheticLabel: string
  aestheticScore: number
  autoApprox: number
  ccipDiff: number
  deltaE00: number
  identityScore: number
  juryScore: number
  paletteScore: number
  tagScore: number
}

interface RecordableCaseContext {
  recordArtifact: (name: string, options: {
    contentType: string
    description?: { 'en': string, 'zh-Hans': string }
    label?: { 'en': string, 'zh-Hans': string }
    path: string
  }) => Promise<void>
  recordMetric: (metric: any, value: any) => void
  recordScore: (score: any, value: number, options?: any) => void
  recordUnscored: (score: any, reason: string, options?: any) => void
  signal: AbortSignal
}

function mimeForPath(p: string): string {
  const ext = extname(p).toLowerCase()
  if (ext === '.png')
    return 'image/png'
  if (ext === '.webp')
    return 'image/webp'
  return 'image/jpeg'
}

export async function evaluateImageWithJury(
  context: RecordableCaseContext,
  options: {
    artifactName: string
    generatorId: string
    imagePath: string
    latencyMs?: number
    scenario: ScenarioId
    seed?: number
  },
): Promise<JuryCaseSummary> {
  await context.recordArtifact(options.artifactName, {
    contentType: mimeForPath(options.imagePath),
    label: { 'en': 'Evaluated Image', 'zh-Hans': '评测图像' },
    path: options.imagePath,
  })

  if (options.latencyMs != null) {
    context.recordMetric(genLatencyMetric, options.latencyMs)
  }

  const [pal, onnx, vqa] = await Promise.all([
    gradePalette(options.imagePath),
    gradeOnnx(options.imagePath, options.scenario),
    gradeVqa(options.imagePath, options.scenario, context.signal),
  ])
  const hum = gradeHuman({
    generatorId: options.generatorId,
    imagePath: options.imagePath,
    scenario: options.scenario,
    seed: options.seed,
  })

  context.recordMetric(paletteDeltaEMetric, pal.deltaE00)
  context.recordMetric(ccipDiffMetric, onnx.ccipDiff)

  context.recordScore(paletteScore, pal.score, {
    metadata: { measuredHex: pal.measuredHex, pixels: pal.matchedPixelCount, targetHex: pal.targetHex },
    rationale: pal.rationale,
  })
  context.recordScore(identityScore, onnx.identityScore, {
    metadata: { ccipDiff: onnx.ccipDiff },
    rationale: onnx.identityRationale,
  })
  context.recordScore(tagsScore, onnx.tagScore, {
    metadata: { coreTags: onnx.coreTagDetails, forbidden: onnx.forbiddenViolations },
    rationale: onnx.tagRationale,
  })
  context.recordScore(aestheticScore, onnx.aestheticScore, {
    metadata: { tier: onnx.aestheticLabel },
    rationale: onnx.aestheticRationale,
  })

  const juryVotes: Array<{ id: string, value: number, weight: number }> = [
    { id: 'identity', value: onnx.identityScore, weight: 0.35 },
    { id: 'tags', value: onnx.tagScore, weight: 0.15 },
    { id: 'palette', value: pal.score, weight: 0.10 },
  ]

  if (vqa.enabled && vqa.score != null) {
    context.recordScore(vqaScore, vqa.score, {
      grader: { id: 'vlm-vqa', kind: 'model', model: vqa.model },
      metadata: { perQuestion: vqa.perQuestion },
      rationale: vqa.rationale,
    })
    juryVotes.push({ id: 'vqa', value: vqa.score, weight: 0.30 })
  }
  else {
    context.recordUnscored(vqaScore, 'no_response', { rationale: vqa.rationale })
  }

  if (hum.found && hum.score != null) {
    context.recordScore(humanScore, hum.score, {
      grader: { id: hum.annotator ?? 'reviewer', kind: 'human' },
      metadata: { answers: hum.answers },
      rationale: hum.rationale,
    })
    juryVotes.push({ id: 'human', value: hum.score, weight: 0.10 })
  }
  else {
    context.recordUnscored(humanScore, 'no_response', { rationale: hum.rationale })
  }

  const weightTotal = juryVotes.reduce((acc, v) => acc + v.weight, 0)
  const juryScore = Number((juryVotes.reduce((acc, v) => acc + v.value * v.weight, 0) / weightTotal).toFixed(4))
  context.recordScore(juryEnsembleScore, juryScore, {
    grader: { id: 'carbon-silicon-jury', kind: 'rule', reducer: 'weighted_available', votes: juryVotes.length },
    rationale: `Active votes (${juryVotes.map(v => `${v.id}:${v.weight}`).join(', ')}) -> ${juryScore.toFixed(3)}`,
  })

  const autoApprox = Number((onnx.identityScore * 0.45 + onnx.tagScore * 0.30 + pal.score * 0.25).toFixed(4))
  return {
    aestheticLabel: onnx.aestheticLabel,
    aestheticScore: onnx.aestheticScore,
    autoApprox,
    ccipDiff: onnx.ccipDiff,
    deltaE00: pal.deltaE00,
    identityScore: onnx.identityScore,
    juryScore,
    paletteScore: pal.score,
    tagScore: onnx.tagScore,
  }
}
