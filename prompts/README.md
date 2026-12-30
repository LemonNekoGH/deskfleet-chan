# Generation Recipes (`prompts/`)

This directory holds per-model generation configs separated from the canonical character sheet in [`spec/character-spec.md`](../spec/character-spec.md).

## Layout

Each generator gets its own subdirectory (`prompts/<generator>/`) split into:

- `character.json` — Locked character traits, negative tags, and default sampler settings.
- `scenarios.json` — Framing, pose, and state-specific tokens (`normal-standing`, `upper-portrait`, `working-screen`, `flustered-warning`) matching [`spec/character.yaml`](../spec/character.yaml). Keeping character traits out of `scenarios.json` prevents overfitting weights per pose during reproducibility benchmarks.
- `archive/` — Historical snapshots and raw unretouched outputs showing what the generator produced before manual paintover.

## Manual Retouching Notes (AI-Assisted Workflow)

Comparing [`novelai-v5/archive/v1-seed-3966549390-raw.png`](novelai-v5/archive/v1-seed-3966549390-raw.png) against [`art/concept-ai/normal-standing.jpg`](../art/concept-ai/normal-standing.jpg) shows the three spots diffusion models most commonly miss and how to fix them by hand:

1. **Sky ice-blue (`#9AD9FF`) & coral-crimson (`#FF3258` / `#E83654`) calibration**: Tags like `pastel ice-blue` often drift toward mint-cyan (`~#B0DCE2`), while accent trims can bleed into muted pink or orange. Calibrate the coat, skirt, hip pouch, inner hair, and lower tail to `#9AD9FF` / `#4DB5FF`, and lock the contrasting accents (eyes, twin V-chevron stripes at the bottom tip of the midnight-navy necktie, white cuff piping, skirt pinstripe above the white stripe, USB key lanyard & pouch tab, over-knee sock stripe, and subtle boot sole welt) to crisp `#FF3258` / `#E83654`.
2. **Fox ear proportions**: Watch for overly tall, narrow ears; reshape to medium plush triangular Arctic fox ears with soft coral-pink (`#FF3258` softened) inner fur.
3. **Small insignia**: Tiny items (`fox` hairpin on bangs, white eight-spoke ship's wheel tie clip) often blur or cross-bleed tags (`fox` bleeding onto the tie clip). Paint in the enamel fox hairpin and miniature white helm tie clip cleanly at final resolution.

## Contributing Another Model

To add a recipe for another model (for example `illustrious-xl`, `noobai-xl`, `flux`, or `nb3`):

1. Add `prompts/<your-model>/` with your prompt/workflow files.
2. Generate the fixed seed set (or place output images in a local directory) and run [`evals/`](../evals/) against [`spec/character.yaml`](../spec/character.yaml) to attach a reproducibility report to your PR.
