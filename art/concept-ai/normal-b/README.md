# Normal B · reassurance, focus and curiosity

![A02, A05 and A06 in the revised lineup](selected.png)

## Current lineup

| Expression | Full illustration | Layer selection |
| --- | --- | --- |
| A02 · Reassuring smile | [Original stance](A02.png) | None |
| A05 · Working | [Thinking at the AR display](A05-thinking.png) | [Lowered gaze](layers/A05-downcast.png), [mouth](layers/A05-mouth.png), [hand under chin](layers/P07.png) and [compact remote desktop](layers/ar-desktop-compact.png) |
| A06 · Curiosity | [Head tilt with natural ears and tail](A06-tilt.png) | [P06](layers/P06.png) |

[Compare the upper-body crops](lineup.png). A05 uses a single translucent display facing the character. The interface appears horizontally reversed from the viewer’s side. The [source screen](../../../prompts/openai-image/archive/normal-b/ar-screen.png) and [prompt](../../../prompts/openai-image/archive/normal-b/ar-screen.json) are archived separately. Keep the screen off in the Normal state.

### A05 · remote desktop

Start from [Normal Standing](../normal-standing.jpg). Apply the lowered gaze and mouth, then flatten the face. Add P07 and flatten again for the [thinking pose without the display](A05-thinking-plain.png). P07 includes the hair, coat and tail previously hidden by the hanging arm. Add the [compact desktop](layers/ar-desktop-compact.png) last. The [detail view](A05-thinking-detail.png) shows how the fingers meet the jaw above the screen while her eyes point toward the file manager.

[Compare the previous screen above with the compact screen below](A05-size-comparison.png). The [width comparison](A05-width-comparison.png) shows the 250 px study on the left and the current 280 px screen on the right. The extra 30 px go to the remote desktop. The right corner sits about six pixels higher than the left. The narrower terminal and node list leave the center open for the sky wallpaper and file manager. The lower edge follows the same curve as the upper edge, offset 137 px down. The sides taper inward by about 7 px each, so the lower edge is about 5% shorter.

[Earlier perspective study](A05-perspective-comparison.png). To reproduce the [larger tilted display](layers/ar-desktop-perspective.png), use pixel coordinates from the [wide desktop](layers/ar-desktop.png) before downsampling. Set `u = x - 397`, `v = y - 282` and `d = 1 + 0.00064v`. Map each point to `(380 + (0.84u + 0.045v)/d, 291 + (0.89v - 0.05u)/d)`. The [previous stance](A05-working.png) uses the wide desktop without P07.

The archive includes the [raw gesture edit](../../../prompts/openai-image/archive/normal-b/A05-thinking.png), [prompt and mask settings](../../../prompts/openai-image/archive/normal-b/A05-thinking.json), [desktop artwork](../../../prompts/openai-image/archive/normal-b/desktop.png) and [desktop prompt](../../../prompts/openai-image/archive/normal-b/desktop.json).

[Compare the two screens in the previous stance](A05-comparison.png). Rebuild the [earlier code view](A05-code.png) by combining [the forward gaze](A05.png) with the [original panel](layers/ar-screen.png).

## Earlier gesture studies

![A02, A05 and A06 with their original gestures](full.png)

| Expression | Original stance | Gesture | Additional layers, bottom to top |
| --- | --- | --- | --- |
| A02 · Reassuring smile | [Closed eyes](A02.png) | [Hands behind her back](A02-pose.png) | P04, tail-lifted, lean, A02-ears-tilted |
| A05 · Concentration | [Focused gaze](A05.png) | [Adjusting her glasses](A05-pose.png) | P05 |
| A06 · Curiosity | [Puzzled glance](A06.png) | [Head tilt and curled tail](A06-pose.png) | tail-curled, P06, A06-ears-tilted |

![Dialogue crops before gestures](preview.png)

## Using the layers

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Composite [the PNG patches](layers/) at the top-left origin with normal source-over blending and no scaling. Apply the matching eyes and mouth first, then the additional layers listed above. For exact recomposition, flatten the face before adding gestures and flatten the arm and tail patches before applying the lean or head tilt.

For the upright head, use `ears-relaxed.png` or `ears-curious.png`. For the tilted head, use the matching tilted ears last. Hide that layer to see upright ears on the tilted head. The lean and P06 patches include the registered face at the new angle. To change a facial feature at that angle, transform it with the head. The tail patches include adjacent hair and coat edges for this stance.

## Production notes

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-b/) holds the face edits, masks and settings. The [gesture prompts](../../../prompts/openai-image/archive/normal-b/gestures.json) describe the OpenAI image edits for arms, ears and tails. The earlier A05 glasses adjustment reuses [P02](../normal-a/layers/P02.png) beneath the new sleeve to restore hair and coat details. A02 leans forward slightly with a 3° tilt. A06 tilts 11° toward the lowered ear. Both tilts taper into the original shoulders.
