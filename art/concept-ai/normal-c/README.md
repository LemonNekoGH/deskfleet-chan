# Normal C · teasing, alarm and confidence

![Wink, startled reaction and a reassuring promise](selected.png)

| Expression | Face only | Gesture | Layers above the face, bottom to top |
| --- | --- | --- | --- |
| A01 · Teasing | [Wink](A01.png) | [Hand on hip](A01-pose.png) | [P08](layers/P08.png) |
| A07 · Alarm | [Surprise](A07.png) | [Raised hands](A07-pose-crown.png) | [P09](layers/P09.png), [bristled tail](layers/tail-bristled.png), [alert ears](layers/ears-alert.png), [amber crown](layers/cap-amber-crown.png) |
| A09 · Confidence | [Direct gaze](A09.png) | [Hand over heart](A09-pose.png) | [P10](layers/P10.png) |

[Compare the faces](preview.png) or [view the upper-body gestures](lineup.png).

## Layer order

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Place the matching `Axx-eyes.png` and `Axx-mouth.png` from [layers](layers/) at the top-left origin, using normal source-over blending at full size. Flatten the face, then composite the layers in the table in a second pass.

Only the pale crown turns amber. The band and visor stay dark navy and the helm stays white. The [earlier full-cap warning study](A07-warning.png) shows the cap first, then the raised hands, then the alert ears and bristled tail. P09 uses hair and coat details from [P07](../normal-b/layers/P07.png) behind the lifted arm. The bristled tail includes adjacent hair and is fitted to P09.

## A07 · Alarm at work

![Working, noticing the black remote desktop and raising her hands](A07-machine-reaction.png)

The remote desktop goes black and displays **MACHINE OFFLINE**. The node list highlights `node-03` in amber while the terminal stays visible. The screen faces her, so the viewer sees mirrored lettering. [See the display from her side](A07-machine-display.png).

1. Start with [A05 working](../normal-b/A05-thinking.png).
2. For [the moment she notices](A07-machine-noticed.png), add [P07](../normal-b/layers/P07.png) and the [amber crown](layers/cap-amber-crown.png) to [A07's surprised face](A07.png). Flatten the pose, then add the [offline display](layers/ar-machine-offline.png).
3. For [the startled reaction](A07-machine-offline.png), add the same offline display to [the raised-hands pose with the amber crown](A07-pose-crown.png).

The offline display replaces the entire compact AR layer. It uses the same 280 px curved frame and side panels. The [black screen texture](../../../prompts/openai-image/archive/normal-c/machine-offline.png) fills the central 196 × 136 area before projection. The black background matches the sky wallpaper at 149/255 opacity. The amber icon and white lettering reach 244/255 opacity for legibility. The [generation prompt](../../../prompts/openai-image/archive/normal-c/machine-offline.json) describes the icon and lettering.

### Earlier desktop popup

![Working, noticing an offline node and reacting](A07-reaction.png)

1. Start with [A05 working](../normal-b/A05-thinking.png).
2. For [the first sign of trouble](A07-noticed.png), use [A07's surprised face](A07.png) with [P07](../normal-b/layers/P07.png) and the [amber cap](layers/cap-amber.png). Flatten the pose, then add the [compact AR desktop](../normal-b/layers/ar-desktop-compact.png) and the [offline notice](layers/ar-node-offline.png) in separate passes.
3. For [the full reaction](A07-offline.png), start with [A07's raised hands and bristled tail](A07-pose.png). Use the same screen and notice. Hide the notice for [the plain desktop version](A07-working.png).

The notice and the node-03 status marker share a layer. Both follow the curve of the 280 px display and face the character, so the viewer sees mirrored text.

### A07 · Cap comparison

![Normal cap, full amber tint and amber crown, from left to right](A07-cap-comparison.png)

Use the [amber crown](layers/cap-amber-crown.png) in place of the [full amber tint](layers/cap-amber.png) in either pose. Only the pale fabric changes color. The dark front panel, band and visor keep their usual shading, and the helm stays white.

[Compare both warnings at work](A07-cap-ar-comparison.png) or view the full sprites with [raised hands](A07-pose-crown.png), [the first alert](A07-noticed-crown.png), [the desktop](A07-working-crown.png) or [the offline notice](A07-offline-crown.png).

The [crown edit](../../../prompts/openai-image/archive/normal-c/cap-amber-crown.png) uses a crop of the surprised face. The [edit prompt](../../../prompts/openai-image/archive/normal-c/cap-amber-crown.json) records the crop and input size. Only the crown was masked back onto the original canvas.

## Sources

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-c/) contains the face inpaints and crop coordinates. The [OpenAI image edits](../../../prompts/openai-image/archive/normal-c/) and [prompts](../../../prompts/openai-image/archive/normal-c/gestures.json) use the same full-length standing reference. The gesture sources were resized to the original canvas, masked and aligned locally. The cap tint was softened during compositing.
