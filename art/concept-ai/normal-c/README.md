# Normal C · teasing, alarm and confidence

![Wink, startled reaction and a reassuring promise](selected.png)

| Expression | Face only | Gesture | Layers above the face, bottom to top |
| --- | --- | --- | --- |
| A01 · Teasing | [Wink](A01.png) | [Hand on hip](A01-pose.png) | [P08](layers/P08.png) |
| A07 · Alarm | [Surprise](A07.png) | [Raised hands](A07-pose.png) | [P09](layers/P09.png), [bristled tail](layers/tail-bristled.png), [alert ears](layers/ears-alert.png), [amber cap](layers/cap-amber.png) |
| A09 · Confidence | [Direct gaze](A09.png) | [Hand over heart](A09-pose.png) | [P10](layers/P10.png) |

[Compare the faces](preview.png) or [view the upper-body gestures](lineup.png).

## Layer order

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Place the matching `Axx-eyes.png` and `Axx-mouth.png` from [layers](layers/) at the top-left origin, using normal source-over blending at full size. Flatten the face, then composite the layers in the table in a second pass.

The warning tint is a separate replacement for the projected cap on the upright head. The white helm stays visible over soft amber shading. The [warning study](A07-warning.png) shows the cap first, then the raised hands, then the alert ears and bristled tail. P09 uses hair and coat details from [P07](../normal-b/layers/P07.png) behind the lifted arm. The bristled tail includes adjacent hair and is fitted to P09.

## A07 · Alarm at work

![Working, noticing an offline node and reacting](A07-reaction.png)

1. Start with [A05 working](../normal-b/A05-thinking.png).
2. For [the first sign of trouble](A07-noticed.png), use [A07's surprised face](A07.png) with [P07](../normal-b/layers/P07.png) and the [amber cap](layers/cap-amber.png). Flatten the pose, then add the [compact AR desktop](../normal-b/layers/ar-desktop-compact.png) and the [offline notice](layers/ar-node-offline.png) in separate passes.
3. For [the full reaction](A07-offline.png), start with [A07's raised hands and bristled tail](A07-pose.png). Use the same screen and notice. Hide the notice for [the plain desktop version](A07-working.png).

The notice and the node-03 status marker share a layer. Both follow the curve of the 280 px display and face the character, so the viewer sees mirrored text.

## Sources

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-c/) contains the face inpaints and crop coordinates. The [OpenAI image edits](../../../prompts/openai-image/archive/normal-c/) and [prompts](../../../prompts/openai-image/archive/normal-c/gestures.json) use the same full-length standing reference. The gesture sources were resized to the original canvas, masked and aligned locally. The cap tint was softened during compositing.
