# A14 · Palms together

The [pose guide](input.png) uses [A14 with crimson eyes](../../../../../art/concept-ai/normal-e/A14-crimson.png) cropped to 832 × 1216 at (0, 16). A sketch places the hands together in front of the chest with the fingertips tilted slightly to the side.

Set `parameters.image` to the base64-encoded guide PNG in either request. Both results are unretouched, full-frame NovelAI V5 image-to-image outputs.

For the [A14 comparison](../../../../../art/concept-ai/normal-e/nai/A14-palms.png), place each output at (0, 16) on the 832 × 1248 canvas. Keep the hands and both sleeved arms together at native size. The alpha channels of the [84105](../../../../../art/concept-ai/normal-e/nai/layers/P15-arms-84105.png) and [84106](../../../../../art/concept-ai/normal-e/nai/layers/P15-arms-84106.png) cutouts store the masks. Composite each over the [shared backing](../../../../../art/concept-ai/normal-e/nai/layers/P15-palms-backing.png) to make the gesture layer. The preview crops the finished sprites at (179, 16) to 451 × 494.

| Position | Request | Full figure |
| --- | --- | --- |
| Left | [84105](A14-84105.json) | [Wide smile](A14-84105.png) |
| Right | [84106](A14-84106.json) | [Smaller smile](A14-84106.png) |
