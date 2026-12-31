# Normal D · NovelAI V5 face edits

Use [Normal Standing](../../../../art/concept-ai/normal-standing.jpg) at revision `3804d7c`. Crop 224 × 256 pixels at (284, 24) and resize to 896 × 1024 with Sharp's Lanczos3 kernel. In each request, set `parameters.image` to the base64 PNG crop and `parameters.mask` to the base64 [mask](mask.png).

| Output | Request | Left eye | Right eye | Mouth |
| --- | --- | --- | --- | --- |
| [A10](A10-71010.png) | [71010](A10-71010.json) | 51,118,128,88 | 244,92,162,94 | 179,263,100,72 |
| [A11](A11-71011.png) | [71011](A11-71011.json) | 46,133,132,105 | 251,112,157,96 | 179,276,86,58 |
| [A12](A12-71012.png) | [71012](A12-71012.json) | 64,155,110,76 | 248,139,138,65 | 209,280,47,48 |
| Destination | All three | 41,128,136,81 | 249,99,156,92 | 180,269,110,66 |

Each rectangle gives x, y, width and height relative to (230, 570) in the enlarged crop. Left and right follow the viewer. Raw outputs retain mask-edge artifacts. The [transparent layers](../../../../art/concept-ai/normal-d/layers/) use the interior features with local color correction and feathered edges. A10's mouth tilts slightly upward toward the viewer's right to follow the head angle.
