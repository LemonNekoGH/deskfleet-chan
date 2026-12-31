# Normal A · expression and gesture studies

[Compare the NovelAI V5 expressions on the same gestures](nai/README.md).

![Playful pride, deadpan realization and rare embarrassment](poses.png)

| Expression | Original stance | With gesture | Gesture layer |
| --- | --- | --- | --- |
| A03 · Playing up a compliment | [Face](A03.png) | [Arms folded](A03-pose.png) | [P01](layers/P01.png) |
| A04 · Realizing she took the long way around | [Face](A04.png) | [Hand to temple](A04-pose.png) | [P02](layers/P02.png) |
| A08 · Caught asking for affection | [Face](A08.png) | [Fidgeting with a cuff](A08-pose.png) | [P03](layers/P03.png) |

![Dialogue crops in the same order](preview.png)

## Layer order

All [replacement layers](layers/) are transparent PNG patches registered to the 832 × 1248 canvas. Use normal source-over compositing at the top-left origin, at 100% scale and opacity.

1. Start from [Normal Standing](../normal-standing.jpg) at revision `4943de9`.
2. Add one `Axx-eyes.png` (including brows), then one `Axx-mouth.png`. For A08 add `A08-blush.png` last.
3. Optionally add one gesture layer above the face. P02 places fingers over the hair at the edge of the glasses. The gesture layers include the fabric, hair and background needed to cover the old arms. They are specific to this stance.

For a new expression, start again from the base to avoid stacking opaque skin patches. The ears and tail keep the standing pose in this set.

## Sources

The [face prompts](../../../prompts/openai-image/archive/normal-a/prompts.json) and [gesture prompts](../../../prompts/openai-image/archive/normal-a/gestures.json) include source crop coordinates. The [raw edits](../../../prompts/openai-image/archive/normal-a/) came from OpenAI image generation. Resize each edit to the corresponding crop before masking. The P03 patch uses the P02 source to restore the coat and tail behind the lowered hand. See the [workflow notes](../../../spec/variant-workflow.md) for the production references.
