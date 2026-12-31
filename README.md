# deskfleet-chan

> **Unofficial fan concept**  
> `deskfleet-chan` is a personal, open character project inspired by [DeskFleet](https://github.com/yet-another-ai/deskfleet). It is not an official DeskFleet brand asset and is not endorsed by `yet-another-ai`. Read [NOTICE.md](NOTICE.md) before redistributing or creating derivative works.

<p align="center">
  <img src="art/concept-ai/normal-standing.jpg" alt="DeskFleet-chan v1 standing concept" width="420" />
</p>

**DeskFleet-chan** is an Arctic fox developer and SRE who half-jokingly calls herself "the Captain" ("自称舰长"). Calm, dependable, and fond of her tailored sky ice-blue coat and the translucent mini captain's cap projected from her desk back home, she keeps a fleet of AI agents running across workstations and servers.

## Where to Start

| Who you are | Start here |
| --- | --- |
| **Just browsing** | Meet her backstory, DeskFleet Easter eggs, and state variants in [spec/character-spec.md](spec/character-spec.md) ([中文设定](spec/character-spec.zh-CN.md)). |
| **Hand-drawn / commissioned artist** | Prompt-free character sheets ([EN](spec/character-spec.md) · [中文](spec/character-spec.zh-CN.md)), lossless eyedropper swatch card ([spec/palette.svg](spec/palette.svg)), 7.0-head proportion guide ([spec/mannequin-7head.jpg](spec/mannequin-7head.jpg)), and human-drawn assets ([art/official/](art/official/)). |
| **Derivative / fan creator** *(fanart, stickers, Live2D, VRM, stories)* | Character states & personality notes in [spec/character-spec.md](spec/character-spec.md), plus plain-language reuse, attribution, and trademark boundaries in [NOTICE.md](NOTICE.md). |
| **Expression and pose artists** | [Production references and proposed variant workflow](spec/variant-workflow.md) for reusable face and body layers. |
| **AI-assisted creator / model contributor** | Per-model prompts and manual paintover notes in [prompts/](prompts/), plus generator-agnostic multi-seed reproducibility benchmarks in [evals/](evals/). |
| **AI agent** | Repository rules in [AGENTS.md](AGENTS.md), machine-readable invariants & atomic rubric in [spec/character.yaml](spec/character.yaml), and automated verification via `./eval check`. |

## Repository Layout

- [`spec/`](spec/) — Canonical character truth: human sheets ([EN](spec/character-spec.md), [中文](spec/character-spec.zh-CN.md)), machine-readable contract ([character.yaml](spec/character.yaml)), lossless swatches ([palette.svg](spec/palette.svg)), and 7.0-head mannequin ([mannequin-7head.jpg](spec/mannequin-7head.jpg))
- [`art/official/`](art/official/) — Human-drawn or commissioned illustrations, turnarounds, expression sheets, and chibis
- [`art/concept-ai/`](art/concept-ai/) — Color-calibrated AI-assisted concept reference ([normal-standing.jpg](art/concept-ai/normal-standing.jpg)); unretouched raw outputs live under [`prompts/`](prompts/) so artists do not eyedropper uncalibrated colors
- [`prompts/`](prompts/) — Per-model generation recipes (starting with [`prompts/novelai-v5/`](prompts/novelai-v5/)) decoupled into locked character traits, scenario framing, and raw-vs-polished archives
- [`evals/`](evals/) — [`vieval`](https://github.com/vieval-dev/vieval)-based reproducibility benchmark (`CIEDE2000` palette match, ONNX `CCIP` + `WD-ViT-v3`, optional local MLX VLM `VQAScore`, and a single-file HTML human scorecard)

## Upstream References & Licensing

Her hairpin motif and palette draw from DeskFleet's Arctic Fox logo in [`yet-another-ai/deskfleet`](https://github.com/yet-another-ai/deskfleet) ([`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg), [`icon.png`](https://github.com/yet-another-ai/deskfleet/blob/main/apps/desktop/build/icon.png)). Those upstream brand files belong to DeskFleet—they are not copied here and are excluded from this repository's licenses.

- **Character specs & original art assets**: [Creative Commons Attribution 4.0 International (`CC BY 4.0`)](LICENSE). Credit `LemonNekoGH/deskfleet-chan`, indicate changes, and never imply official DeskFleet endorsement.
- **Evaluation & tooling code (`evals/`)**: [MIT License](evals/LICENSE).
- **AI-assisted concept note**: [`art/concept-ai/normal-standing.jpg`](art/concept-ai/normal-standing.jpg) was generated with NovelAI Diffusion V5 Full and retouched by hand; purely AI-generated pixels may not be copyrightable in all jurisdictions (see [NOTICE.md](NOTICE.md)).
