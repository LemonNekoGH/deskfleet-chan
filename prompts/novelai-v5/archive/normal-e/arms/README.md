# NovelAI V5 · Lower elbows

## Direct forehead pose studies

These are unretouched image-to-image outputs. The model redrew the entire frame, including the shoulder, elbow, cuff, wrist and hand. The expression and accessories vary with the seed. Each request uses its input PNG as base64 in `parameters.image`.

| Framing | Input from [A04-P02-lean](../../../../../art/concept-ai/normal-e/nai/A04-P02-lean.png) | Request | Raw output |
| --- | --- | --- | --- |
| Full figure | [832 × 1216 at (0, 16)](P02-82706-input.png) | [82706](P02-82706.json) | [PNG](P02-82706.png) |
| Upper body | [512 × 512 at (160, 32), resized to 1024 × 1024](P02-82703-input.png) | [82703](P02-82703.json) | [PNG](P02-82703.png) |

## Forehead gesture with a continuous arm

[Request 82607](P02-82607.json) · [Input](P02-82607-input.png) · [Raw output](P02-82607.png)

Supply the input PNG as base64 in `parameters.image`. The guide uses a 512 × 512 crop of [the earlier foreground gesture](../../../../../art/concept-ai/normal-e/nai/A04-P02-forehead.png) from (160, 32) enlarged to 1024 × 1024.

For [P02-lean](../../../../../art/concept-ai/normal-e/nai/layers/P02-lean.png), isolate the arm from the fingertips through the elbow. Rotate the masked square 5 degrees counterclockwise around its center, center-crop to 1024 × 1024, resize uniformly to 560 × 560 and place at (155, 29). Match the sleeve and piping colors to the coat, add a soft contact shadow on the bangs and restore the shoulder and hair behind the raised arm with [P02](../../../../../art/concept-ai/normal-a/layers/P02.png).

## Hand across the forehead

[Request 82512](P02-82512.json) · [Input](P02-82512-input.png) · [Raw output](P02-82512.png)

Supply the guide PNG as base64 in `parameters.image`. It uses a 320 × 320 crop of [A04](../../../../../art/concept-ai/normal-a/nai/A04.png) from (256, 64), scaled to 1024 × 1024 with a pose sketch over the forehead. The [finished overlay](../../../../../art/concept-ai/normal-e/nai/layers/P02-forehead.png) uses the masked hand and wrist from this output, aligned to the cuff from seed 82412. The glove was darkened and a soft contact shadow added across the bangs.

## Hand resting at the temple

[Request 82412](P02-82412.json) · [Input](P02-82412-input.png) · [Raw output](P02-82412.png)

Use the input PNG as base64 in `parameters.image`. The guide starts from [A04 with P02-low](../../../../../art/concept-ai/normal-e/nai/A04-P02.png), cropped to 512 × 512 at (160, 32) and scaled to 1024 × 1024. The elbow moves outward and slightly upward in the guide.

Resize the output to 512 × 512 at the original crop origin. The [gesture layer](../../../../../art/concept-ai/normal-e/nai/layers/P02-temple.png) isolates the fingers, glove, wrist and sleeve. The fingertips shift 13 pixels to the right to clear the glasses, tapering to zero at the cuff. Skin, sleeve and cuff colors match the standing art. The earlier [P02 layer](../../../../../art/concept-ai/normal-a/layers/P02.png) restores the coat and hair behind the arm.

## Earlier sleeve studies

Each request uses the matching `-input.png` as a base64 PNG in `parameters.image`. The input is a pose guide on a 2× crop of the original A04 face and existing gesture layers, covering 512 × 512 pixels from (160, 32). The guide fixes the fingertips and indicates the lower elbow and cuff with flat shapes.

| Part | Request | Guide | Raw output |
| --- | --- | --- | --- |
| Hand to temple, sleeve and wrist | [82202](P02-82202.json) | [Input](P02-82202-input.png) | [Output](P02-82202.png) |
| Glasses, wrist and cuff | [82114](P14-82114.json) | [Input](P14-82114-input.png) | [Output](P14-82114.png) |
| Glasses, bent sleeve | [82214](P14-82214.json) | [Input](P14-82214-input.png) | [Output](P14-82214.png) |

Resize the outputs to 512 × 512 and register at (160, 32). Only the masked sleeve and wrist areas were used, with local color matching and edge corrections. The [assembled layers](../../../../../art/concept-ai/normal-e/nai/layers/) retain the previous fingertip positions and the restored hair and coat from the earlier gestures.
