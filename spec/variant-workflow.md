# Expression and pose variants

Start with the [approved standing illustration](../art/concept-ai/normal-standing.jpg) and the [character sheet](character-spec.md). The workflow below is a proposal for DeskFleet-chan. The sources document individual techniques and production decisions.

## Production references

| Source | What it documents | How we can use it |
| --- | --- | --- |
| [Ren'Py — Layered Images](https://www.renpy.org/doc/html/layeredimage.html) | Attribute groups can select mutually exclusive layers and supply defaults. | Give each pose a default face. Store named expressions so a writer can request a reaction without choosing every feature. |
| [Live2D — BanG Dream! Girls Band Party! creator interview](https://www.live2d.com/business/interview/bangdream/) (Japanese) | The team designs gestures around individual characters and animates hair movement by hand. | Give the captain a recognizable reaction, such as one ear dipping while her face stays composed. |
| [Famitsu — Persona 3 Reload developer interview](https://www.famitsu.com/news/202310/05319339.html) (Japanese) | Dialogue bust illustrations change color slightly with scene lighting. | Review expressions at dialogue size. Keep scene lighting separate from the canonical colors. |
| [NovelAI — Inpainting](https://docs.novelai.net/en/image/inpaint/) | A mask selects an area to regenerate within an existing image. | Generate candidates in context, then composite only the accepted pixels onto the base. |

### Fox ear posture references

| Source | Observed context | Drawing cue |
| --- | --- | --- |
| Laura Kiiroja (2014), [The Zoosemiotics of Socialization](https://dspace.ut.ee/server/api/core/bitstreams/0190abae-12ff-4f2b-98a9-97ff93192105/content#page=63), University of Tartu master's thesis, footnote 17 | The red fox greeting description includes “airplane ears” held roughly horizontal, a lowered body and a wagging tail. | For a warm welcome, try sideways ears with a soft smile and a tail wag. |
| Cecilia Kullberg and Anders Angerbjörn (1992), [Social Behaviour and Cooperative Breeding in Arctic Foxes](https://doi.org/10.1111/j.1439-0310.1992.tb00843.x), *Ethology* 90, [Methods, p. 324](https://www.researchgate.net/publication/230187915_Social_Behaviour_and_Cooperative_Breeding_in_Arctic_Foxes_Alopex_lagopus_L_in_a_Semi-natural_Environment) | The researchers describe flattened ears together with a crouch, lowered head and low tail in submissive Arctic foxes. | Read the ears alongside the head, shoulders and tail. |

In [A11](../art/concept-ai/normal-d/alternates.png), the captain stays upright, plants both hands on her hips and pouts. We use the sideways ears to exaggerate her mild exasperation. That emotion is a character choice.

## Proposed workflow

1. Decode the 832 × 1248 JPEG once and use a lossless working copy. Record the source revision, canvas size and crop origin in pixels from the top left. Keep the original untouched.
2. For a face edit, include the whole head in the context crop. Mask only the features that change. Protect the glasses, bangs and hairpin. If an eyelid meets the frame, restore the frame above the replacement and inspect the overlap.
3. Keep raw generations in [the NovelAI archive](../prompts/novelai-v5/archive/). Record the model, seed, prompt, settings, mask and crop transform for each selected result. Map the patch back to its original coordinates and save it with transparency.
4. Start with paired eyes and a separate mouth. Split eyebrows or individual eyes when a reaction needs them. For crossed arms, include the affected sleeves, shadows and coat folds in a pose-specific layer. Reconstruct hidden fabric where moving an arm exposes it.
5. Compare the lossless composite against the decoded base. Require zero changed pixels outside the approved mask, including its feathered edge in the mask. Toggle between expressions at full size and in a fixed bust crop. Check for jumping frames, drifting pupils, seams and lost coral-crimson accents.

### Arm gestures

Generate each complete arm from shoulder to fingertips in NovelAI. When the hands touch, generate both arms together in one pass. Keep the source at standing-art scale, restore the crop offset and use a mask to extract the gesture. Preserve the original face, accessories and surrounding art. If a wrist or sleeve does not fit, reroll the gesture. Avoid stretching, compressing or joining individual limb segments.

For [A14 with palms together](../art/concept-ai/normal-e/README.md), the isolated arms preserve the source RGB values. The gesture layer also restores the clothing and hair exposed by the pose change.

## First audition

[View the three finished studies, gesture alternatives and replacement layers](../art/concept-ai/normal-a/README.md).

Keep the pose, ears, cap and tail fixed for the face test. Use the original smile (A00) as the control. Try the following readings of her [personality](character-spec.md#personality-and-relationships).

| Expression | Scene | Face test | Optional gesture for a later pass |
| --- | --- | --- | --- |
| A03 — Playful pride | She wants the person who praised her to share her delight. | Raise one brow and lift one corner of her smile, keeping warm eye contact. | Fold her arms with a flourish while her tail lifts on its own. |
| A04 — Deadpan | She realizes she took the long way around a simple task. | Try half-lidded eyes and a flat mouth. Check that she looks rueful rather than scornful. | Let one ear droop as she touches her forehead. |
| A08 — Rare embarrassment | Someone catches her asking for a little affection. | Glance aside with a small smile and a faint blush. | Lightly pinch a cuff as her tail curls forward. |

Try sharing the half-lidded eyes between A04 and A03. If A03 loses its warmth at dialogue size, give it a separate eye pair.
