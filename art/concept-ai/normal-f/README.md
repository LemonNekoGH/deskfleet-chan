# Normal F · four expressions and a covered yawn

![Four dialogue portraits with their layer combinations](selected.png)

Start with [Normal Standing](../normal-standing.jpg) at 832 × 1248. Composite the eyes and mouth first, then flatten the face. Apply the pose layers in the order shown at the original canvas origin. For A18, add the [optional sweat drop](layers/sweat.png) last.

| Full sprite | Eyes | Mouth | Pose layers |
| --- | --- | --- | --- |
| [A16 · Unimpressed](A16.png) | [A04](../normal-a/nai/layers/A04-eyes.png) | [A13](../normal-e/layers/A13-mouth.png) | [Open palm](../normal-d/layers/P11.png) |
| [A18 · Caught out](A18.png) | [A07](../normal-c/layers/A07-eyes.png) | [A03](../normal-a/nai/layers/A03-mouth.png) | [Fidgeting with a cuff](../normal-a/layers/P03.png), [sideways ears](../normal-d/layers/ears-sideways.png) |
| [A20 · Yawning](A20.png) | [A12](../normal-d/layers/A12-eyes.png) | [A07](../normal-c/layers/A07-mouth.png) | [Hand at collar](../normal-d/layers/P13.png), [lowered tail](../normal-d/layers/tail-low.png), [sideways ears](../normal-d/layers/ears-sideways.png) |
| [A21 · Ready to go home](A21.png) | [A04](../normal-a/nai/layers/A04-eyes.png) | [A11](../normal-d/layers/A11-mouth.png) | [Fidgeting with a cuff](../normal-a/layers/P03.png), [sideways ears](../normal-d/layers/ears-sideways.png) |

## A18 · Sweat drop

The [NovelAI V5 archive](../../../prompts/novelai-v5/archive/normal-f/) contains the [request](../../../prompts/novelai-v5/archive/normal-f/A18-91018.json), [mask](../../../prompts/novelai-v5/archive/normal-f/A18-mask.png) and [raw result](../../../prompts/novelai-v5/archive/normal-f/A18-91018.png). Crop the assembled A18 without the drop at (340, 146), width 112 and height 128. Enlarge the crop to 896 × 1024 for the input. The drop comes from a 48 × 80 region at (616, 664) in the result. After removing the green background, place the 6 × 10 drop at (417, 229) on the original canvas.

## A20 · Covered yawn

![Hand at collar on the left and hand over mouth on the right](A20-comparison.png)

For the [covered yawn](A20-covered.png), replace P13 with [P17](layers/P17.png) in the A20 recipe. Keep the lowered tail and sideways ears above the gesture. The fingers, glove, cuff and sleeve come from a single [NovelAI render](../../../prompts/novelai-v5/archive/normal-f/cover/P17-92004.png). The arm was masked at native size, placed at (0, 16) and given a soft contact shadow. P13 supplies the surrounding hair and coat.

The [request](../../../prompts/novelai-v5/archive/normal-f/cover/P17-92004.json) uses the [pose guide](../../../prompts/novelai-v5/archive/normal-f/cover/input.png) as the base64-encoded image in `parameters.image`.
