# Normal D · direction, exasperation and relief

![A10 presents an open palm, A11 puts both hands on her hips and A12 exhales](selected.png)

| Expression | Face only | With gesture | Layers above the face, bottom to top |
| --- | --- | --- | --- |
| A10 · Go ahead | [Speaking](A10.png) | [Open palm](A10-pose.png) | [P11](layers/P11.png) |
| A11 · Did you skip the tests again? | [Pout](A11.png) | [Hands on hips](A11-pose.png) | [P12](layers/P12.png), [sideways ears](layers/ears-sideways.png) |
| A12 · Finally fixed | [Quiet exhale](A12.png) | [Hand at the collar](A12-pose.png) | [P13](layers/P13.png), [lowered tail](layers/tail-low.png) |

[Compare the face edits](preview.png), [see the gestures at dialogue size](lineup.png) or [compare the ear and tail options](alternates.png).

## Layer order

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Use normal source-over blending at the top-left origin, at full size. Composite the matching `Axx-eyes.png` and `Axx-mouth.png` from [layers](layers/), then flatten the face. Composite the gesture and optional layers in the order shown above.

P11 keeps the other hand in the coat pocket. P12 replaces both arms. Hide the sideways ears to keep the upright pair. P13 lowers the shoulders and restores the coat behind the raised arm. The lowered tail includes the adjoining hair and coat edge for P13. Omit it to keep the original tail.

## Dialogue sequence

![Direction, investigation, an offline node, mild reproach and relief](sequence.png)

The sequence places [A05 working](../normal-b/A05-thinking.png) and [A07 reacting to an offline node](../normal-c/A07-machine-offline.png) between A10 and A11. The three new poses keep the screen off.

## Sources

The [fox ear posture references](../../../spec/variant-workflow.md#fox-ear-posture-references) explain the sideways ears in A11 and how the same ear position can also suggest a friendly greeting.

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-d/) includes the raw face edits, settings and crop coordinates. The [OpenAI image edits](../../../prompts/openai-image/archive/normal-d/) use [one prompt per pose](../../../prompts/openai-image/archive/normal-d/gestures.json) with the same standing reference. The pose edits were resized from 1024 × 1536 and aligned locally at the edges of the hair, clothing and tail.
