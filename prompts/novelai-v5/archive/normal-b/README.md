# Normal B · NovelAI V5 inpainting

Use [Normal Standing](../../../../art/concept-ai/normal-standing.jpg) from revision `2c51958`. Crop 224 × 256 pixels at (284, 24) and enlarge to 896 × 1024 with Sharp's default Lanczos3 kernel. Each JSON file contains the request without the binary inputs. Supply the base64 PNG crop as `parameters.image` and the base64 [mask](mask.png) as `parameters.mask`.

| Raw image | Request | Left eye | Right eye | Mouth |
| --- | --- | --- | --- | --- |
| [A02](A02-51002.png) | [51002](A02-51002.json) | 50,157,122,86 | 264,123,121,91 | 182,269,107,71 |
| [A05](A05-51005.png) | [51005](A05-51005.json) | 44,123,133,98 | 246,102,149,112 | 184,269,95,74 |
| [A05 working](A05-54015.png) | [54015](A05-54015.json) | 44,145,136,73 | 255,131,146,76 | Reuse 51005 |
| [A06](A06-52006.png) | [52006](A06-52006.json) | 43,111,135,109 | 242,85,156,109 | 195,271,52,43 |
| Destination | All three | 41,128,136,81 | 249,99,156,92 | 180,269,110,66 |

Each rectangle gives x, y, width and height relative to (230, 570) in the enlarged crop. Left and right follow the viewer. The raw edits retain boundary artifacts. Only interior features were used in the [registered patches](../../../../art/concept-ai/normal-b/layers/), with local color correction and feathering to preserve the frame of the glasses.

The working A05 eye patches shift the lower irises toward the viewer’s left to align with the file manager. The forward gaze remains available for the glasses gesture.
