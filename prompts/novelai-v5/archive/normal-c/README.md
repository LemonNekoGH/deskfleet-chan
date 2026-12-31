# Normal C · NovelAI V5 face edits

Start with [Normal Standing](../../../../art/concept-ai/normal-standing.jpg) at revision `ce4bfcf`. Extract a 224 × 256 crop at (284, 24) and resize it to 896 × 1024 with Sharp's Lanczos3 kernel. Supply the base64 PNG as `parameters.image` and the base64 [mask](mask.png) as `parameters.mask` in each archived request.

| Output | Request | Left eye | Right eye | Mouth |
| --- | --- | --- | --- | --- |
| [A01](A01-61001.png) | [61001](A01-61001.json) | 57,153,123,80 | 243,97,156,102 | 194,264,109,65 |
| [A07](A07-61007.png) | [61007](A07-61007.json) | 46,119,137,112 | 247,89,153,112 | 181,274,110,78 |
| [A09](A09-61009.png) | [61009](A09-61009.json) | 49,126,131,96 | 248,113,147,92 | 177,271,121,67 |
| Destination | All three | 41,128,136,81 | 249,99,156,92 | 180,269,110,66 |

Rectangles give x, y, width and height from (230, 570) in the enlarged crop. Left and right follow the viewer. The raw outputs retain mask-edge artifacts. Only the interior features were registered, color corrected and feathered into the [transparent layers](../../../../art/concept-ai/normal-c/layers/).
