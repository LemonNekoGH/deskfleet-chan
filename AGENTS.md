# Repository Guidelines

`deskfleet-chan` is an open character project (human & machine-readable character specs, art assets, multi-model prompt recipes, and a generator-agnostic reproducibility benchmark) for an unofficial mascot concept inspired by DeskFleet.

## Rules

- Keep repository documentation in English by default (`spec/character-spec.zh-CN.md` is maintained alongside `spec/character-spec.md` as the Chinese companion; keep `spec/character.yaml` and `spec/palette.svg` in sync whenever design traits or colors change).
- Use repository-relative paths only. Never commit machine-specific absolute paths or API credentials/tokens.
- Separate human-drawn or commissioned artwork (`art/official/`), color-calibrated AI-assisted concept references (`art/concept-ai/`), and unretouched raw generator outputs (`prompts/<generator>/archive/`).
- Preserve the unofficial/non-endorsed notice in `README.md` and `NOTICE.md` unless a maintainer explicitly updates project status. Character/art assets are `CC BY 4.0` (`LICENSE`); evaluation code in `evals/` is `MIT` (`evals/LICENSE`).
- Do not copy upstream DeskFleet trademark/logo files into this repository; link to `yet-another-ai/deskfleet` instead.
- Use Conventional Commits with an English, lowercase imperative subject (`docs: ...`, `feat: ...`, `chore: ...`).
- When modifying `prompts/` or `evals/`, verify `pnpm -C evals typecheck` and `./eval check`.

## Character Constraints

Before generating variants, chibis, art briefs, or prompt configs, read [spec/character-spec.md](spec/character-spec.md) and [spec/character.yaml](spec/character.yaml). Key invariants:

- **7.0 heads tall** for full-body standing art (chibi variants use shorter ratios).
- Composed, reliable older-sister vibe ("self-proclaimed captain"), clean straight H-line knee-length sky ice-blue trench coat (`#9AD9FF`), pure white lapels/cuffs (cuffs accented with thin coral-crimson piping), midnight-navy lining (`#060C25`), silver-white hardware (`#E6EDF5`), sky ice-blue pleated skirt with thin coral-crimson pinstripe above white stripe and black hem border.
- **Coral-crimson contrast accent (`#FF3258` / `#E83654`, ~7–8%)**: coral-crimson eyes, twin V-chevron stripes at the bottom tip of her slim midnight-navy necktie (pure-white helm tie clip), white coat cuff piping, skirt pinstripe, USB security key lanyard & hip pouch tab, over-knee sock cuff stripe, and subtle boot sole welt, echoing her softened coral-pink (`#FF6B86`) inner Arctic fox ear fur.
- Bare snow-white Arctic fox ears with soft coral-pink inner fur; non-glowing ~60% semi-transparent cel-shaded mini captain's cap projected from her real physical cap at home and seated between her ears (pure white ship's-helm emblem); large fluffy white-to-sky-blue tail.
- Hands-free interaction via thin AR glasses and lapel mic: skip smartphones, headsets/earpieces, neon glow on the cap, floating windows on Normal standing art, and "poking a floating screen with one finger" poses.
