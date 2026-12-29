import { readFileSync } from 'node:fs'
import { extname } from 'node:path'
import { loadCharacterSpec, resolveQuestionText, ruleAppliesToScenario } from '../lib/spec.js'
import type { ScenarioId } from '../lib/spec.js'

export interface VqaGradeResult {
  enabled: boolean
  model?: string
  perQuestion: Record<string, number>
  rationale: string
  score?: number
}

interface ChatCompletionLogprobResponse {
  choices?: Array<{
    logprobs?: {
      content?: Array<{
        token: string
        top_logprobs?: Array<{ logprob: number, token: string }>
      }>
    }
    message?: { content?: string }
  }>
}

function imageToDataUrl(imagePath: string): string {
  const ext = extname(imagePath).toLowerCase()
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg'
  const b64 = readFileSync(imagePath).toString('base64')
  return `data:${mime};base64,${b64}`
}

function extractYesProbability(resp: ChatCompletionLogprobResponse): number | undefined {
  const choice = resp.choices?.[0]
  if (choice == null)
    return undefined

  const top = choice.logprobs?.content?.[0]?.top_logprobs
  if (top != null && top.length > 0) {
    let pYes = 0
    let pNo = 0
    for (const item of top) {
      const norm = item.token.trim().toLowerCase()
      if (norm === 'yes' || norm.startsWith('yes'))
        pYes += Math.exp(item.logprob)
      else if (norm === 'no' || norm.startsWith('no'))
        pNo += Math.exp(item.logprob)
    }
    if (pYes + pNo > 1e-6)
      return Number((pYes / (pYes + pNo)).toFixed(4))
  }

  const text = choice.message?.content?.trim().toLowerCase() ?? ''
  if (text.startsWith('yes'))
    return 1
  if (text.startsWith('no'))
    return 0
  return undefined
}

/**
 * Optional VLM atomic VQAScore grader (compatible with local mlx_vlm.server Qwen3-VL or OpenAI-style Vision APIs).
 * Enabled when EVAL_VLM_MODEL is set.
 */
export async function gradeVqa(imagePath: string, scenario: ScenarioId, signal?: AbortSignal): Promise<VqaGradeResult> {
  const model = process.env.EVAL_VLM_MODEL
  if (!model) {
    return {
      enabled: false,
      perQuestion: {},
      rationale: 'EVAL_VLM_MODEL not configured (optional local mlx_vlm.server or OpenAI-compatible vision endpoint).',
    }
  }

  const baseUrl = (process.env.EVAL_VLM_BASE_URL ?? 'http://127.0.0.1:8080/v1').replace(/\/$/, '')
  const apiKey = process.env.EVAL_VLM_API_KEY ?? 'local'
  const spec = loadCharacterSpec()
  const activeQuestions = spec.evaluation.atomic_questions.filter(q => ruleAppliesToScenario(q.applies_to, scenario))
  const dataUrl = imageToDataUrl(imagePath)

  const perQuestion: Record<string, number> = {}
  let weightedSum = 0
  let totalWeight = 0

  for (const q of activeQuestions) {
    // DSG parent-child dependency pruning
    if (q.depends_on != null && (perQuestion[q.depends_on] ?? 1) < 0.25) {
      perQuestion[q.id] = 0
      totalWeight += q.weight
      continue
    }

    const qText = resolveQuestionText(q, scenario)
    const res = await fetch(`${baseUrl}/chat/completions`, {
      body: JSON.stringify({
        logprobs: true,
        max_tokens: 2,
        messages: [
          {
            content: [
              { image_url: { url: dataUrl }, type: 'image_url' },
              { text: `${qText}\nAnswer with a single word: Yes or No.`, type: 'text' },
            ],
            role: 'user',
          },
        ],
        model,
        temperature: 0,
        top_logprobs: 5,
      }),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      method: 'POST',
      signal,
    })

    if (!res.ok) {
      const errText = await res.text().catch(() => '')
      throw new Error(`VLM endpoint HTTP ${res.status}: ${errText.slice(0, 200)}`)
    }

    const json = (await res.json()) as ChatCompletionLogprobResponse
    const pYes = extractYesProbability(json) ?? 0.5
    perQuestion[q.id] = pYes
    weightedSum += pYes * q.weight
    totalWeight += q.weight
  }

  const score = totalWeight === 0 ? 1 : Number((weightedSum / totalWeight).toFixed(4))
  const lowest = Object.entries(perQuestion)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([k, v]) => `${k}=${v.toFixed(2)}`)
    .join(', ')

  return {
    enabled: true,
    model,
    perQuestion,
    rationale: `VQAScore (${model}): ${score.toFixed(3)} (lowest: ${lowest})`,
    score,
  }
}
