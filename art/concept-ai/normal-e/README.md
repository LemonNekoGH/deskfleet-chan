# Normal E · review, realization and reassurance

## A14 · Oh! I've got it!

![Two variations with perked ears and palms together at chest height](nai/A14-palms.png)

The selected gesture is **84105** on the left. Both versions use the same crimson eyes, smile and perked ears. Each pair of arms comes from one [NovelAI output](../../../prompts/novelai-v5/archive/normal-e/palms/), masked at native resolution.

| Candidate | Full sprite | Ready-to-use gesture | Isolated arms |
| --- | --- | --- | --- |
| Selected · 84105 | [Standing](nai/A14-palms-84105.png) | [P15 palms](nai/layers/P15-palms-84105.png) | [Arms](nai/layers/P15-arms-84105.png) |
| Alternate · 84106 | [Standing](nai/A14-palms-84106.png) | [P15 palms](nai/layers/P15-palms-84106.png) | [Arms](nai/layers/P15-arms-84106.png) |

Apply one ready-to-use gesture over the assembled A14 face at (0, 0), then add [perked ears](layers/ears-perked.png). Each gesture includes the [shared backing](nai/layers/P15-palms-backing.png), which restores hair and clothing behind the original arms using the outer regions of the [earlier fist gesture](layers/P15-fist.png).

## Layered previews

![The captain questions a design, spots a solution and offers to take over](dialogue.png)

| Expression | Face | Full pose | Layers above the face |
| --- | --- | --- | --- |
| A13 · Are you sure you haven't overengineered this? | [Skeptical glance](A13.png) | [Adjusting her glasses](A13-pose.png) | [P14](layers/P14.png) |
| A14 · Oh! I've got it! | [Crimson eyes](layers/A14-eyes-crimson.png) | [Palms together](A14-pose.png) | [P15](layers/P15.png), [perked ears](layers/ears-perked.png) |
| A15 · Thanks for your hard work. I'll take it from here. | [Closed-eye smile](A15.png) | [Offering a hand](A15-pose.png) | [P16](layers/P16.png) |

[Faces](preview.png) · [Upper bodies](lineup.png) · [Full sprites](selected.png) · [Compare A14's eyes](A14-comparison.png)

The pose previews use crimson eyes. The [starry face](A14.png) remains available. The earlier fist gesture is archived with [starry eyes](A14-fist-star.png) and [crimson eyes](A14-crimson.png).

The [selected P02 forehead pose](nai/README.md#selected-forehead-pose) uses the full NovelAI render from seed 82706. The [P14 glasses adjustment](nai/A04-P14.png) remains available separately.

## Layer order

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Composite the matching `Axx-eyes.png` and `Axx-mouth.png` from [layers](layers/) at the top-left origin using source-over blending. For the crimson version of A14, substitute [these eyes](layers/A14-eyes-crimson.png). Flatten the face, then composite the layers listed above in order at full size.

P14 places the fingertip at the outer rim after the eyes are in place. Hide the perked ears to keep A14's relaxed ear position. P16 retains the original stance and reaches toward the viewer. It uses part of the A14 edit to restore hair and fabric behind the original sleeve.

## Sources

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-e/) records the facial feature crops and settings. The [OpenAI image edits](../../../prompts/openai-image/archive/normal-e/) use [one prompt per gesture](../../../prompts/openai-image/archive/normal-e/gestures.json). Each edit was resized from 1024 × 1536 and aligned locally. The crimson eyes come from the A14 gesture edit.
