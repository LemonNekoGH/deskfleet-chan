# Normal A · face inpainting sources

All edits use [Normal Standing](../../../../art/concept-ai/normal-standing.jpg) at revision `4943de9`. Extract a 224 × 256 crop starting at (284, 24) in the original JPEG, then resize it to 896 × 1024 with Sharp's default Lanczos3 kernel and encode as PNG. Each JSON file contains the request to the [configured endpoint](../../character.json) with the two image fields omitted. Set `parameters.image` to the base64 crop and `parameters.mask` to the base64 112 × 128 mask PNG.

| Source | Settings and prompts | Mask | Parts used |
| --- | --- | --- | --- |
| [A03-46003](A03-46003.png) | [JSON](A03-46003.json) | [PNG](A03-45003-mask.png) | Revised smiling eyes and mouth |
| [A03-45003](A03-45003.png) | [JSON](A03-45003.json) | [PNG](A03-45003-mask.png) | Eyes |
| [A03-44003](A03-44003.png) | [JSON](A03-44003.json) | [PNG](A03-44003-mask.png) | Mouth |
| [A04-43004](A04-43004.png) | [JSON](A04-43004.json) | [PNG](A04-43004-mask.png) | Eyes and mouth |
| [A08-45008](A08-45008.png) | [JSON](A08-45008.json) | [PNG](A08-45008-mask.png) | Eyes, mouth and blush |

## Registration notes

The raw files retain the gray-green boundary produced during inpainting. Extract the interior features and align each independently to keep the original glasses and head outline. Rectangles below use `x, y, width, height` relative to (230, 570) in the enlarged crop. Left and right refer to the viewer.

| Feature | Source rectangle | Destination rectangle |
| --- | --- | --- |
| Revised A03 left eye | 49, 133, 135, 81 | 41, 128, 136, 81 |
| Revised A03 right eye | 266, 107, 139, 84 | 249, 99, 156, 92 |
| Revised A03 mouth | 195, 254, 99, 58 | 180, 269, 110, 66 |
| Original A03 left eye | 34, 148, 138, 61 | 41, 128, 136, 81 |
| Original A03 right eye | 251, 106, 164, 89 | 249, 99, 156, 92 |
| Original A03 mouth | 184, 256, 108, 84 | 180, 263, 110, 83 |
| A04 left eye | 45, 145, 137, 91 | 41, 128, 136, 81 |
| A04 right eye | 257, 121, 149, 100 | 249, 99, 156, 92 |
| A04 mouth | 185, 298, 100, 41 | 180, 275, 110, 57 |
| A08 left eye | 37, 153, 134, 75 | 41, 128, 136, 81 |
| A08 right eye | 256, 130, 166, 80 | 249, 102, 156, 92 |
| A08 mouth | 187, 296, 97, 50 | 180, 275, 110, 57 |
| A08 left blush | 83, 229, 75, 24 | 65, 190, 135, 98 |
| A08 right blush | 278, 202, 91, 22 | 242, 152, 151, 120 |

The [finished layers](../../../../art/concept-ai/normal-a/nai/layers/) include feathered masks, coral-crimson iris adjustments and skin blending. Use these patches for exact [composites](../../../../art/concept-ai/normal-a/nai/README.md).
