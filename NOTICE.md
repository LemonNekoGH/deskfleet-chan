# Notice

## 1. Unofficial Project

`deskfleet-chan` is a personal fan/concept project by `LemonNekoGH`, inspired by [DeskFleet](https://github.com/yet-another-ai/deskfleet). It is not an official DeskFleet mascot or brand asset, and it is not endorsed by DeskFleet or `yet-another-ai`.

## 2. Quick Guide for Derivative Creators

| Action | Allowed? | Notes |
| --- | --- | --- |
| Draw fanart, comics, stickers, chibis, or build Live2D / VRM models | **Yes** | Credit `LemonNekoGH/deskfleet-chan` under `CC BY 4.0` and note if you adapted the design. |
| Contribute prompt recipes or evaluation benchmarks for other models | **Yes** | Evaluation code under `evals/` is `MIT` licensed; attach an `evals/` report when tuning prompts. |
| Commercial derivative works of the original character design | **Yes, with caution** | Allowed by `CC BY 4.0` for original material authored here, **provided** you do not use upstream DeskFleet trademarks/logos or imply official DeskFleet endorsement. |
| Present this character (or your work) as official DeskFleet branding | **No** | Always keep unofficial status clear; never imply sponsorship or affiliation with DeskFleet or `yet-another-ai`. |

## 3. Upstream Trademarks and Logos

The [CC BY 4.0](LICENSE) license covers only original copyrightable material authored for `deskfleet-chan`. Under Section 2(b)(2) of `CC BY 4.0`, trademark and brand rights are not licensed.

- The **DeskFleet** name and official Arctic Fox logo ([`logo.svg`](https://github.com/yet-another-ai/deskfleet/blob/main/docs/content/public/logo.svg), [`icon.png`](https://github.com/yet-another-ai/deskfleet/blob/main/apps/desktop/build/icon.png)) belong to [`yet-another-ai/deskfleet`](https://github.com/yet-another-ai/deskfleet).
- Upstream brand files are linked for color and motif reference only; they are not redistributed here and are excluded from this repository's license grants.

## 4. Asset Folders, Code License & Provenance

Files are separated by provenance and license so expectations stay clear for artists, derivative creators, and developers:

- `spec/` and `prompts/` (`*.md`, `*.yaml`, `*.svg`, `*.json`) — Human-authored character sheets, lossless swatch card, machine-readable rubric, and generation parameters (`CC BY 4.0`).
- `art/official/` — Human-drawn or commissioned artwork, turnarounds, expression sheets, and chibis (`CC BY 4.0`).
- `art/concept-ai/` — Calibrated AI-assisted concept reference (`normal-standing.jpg`: NovelAI Diffusion V5 Full base `seed: 3966549390` with manual color matching to `#9AD9FF`, ear reshaping, and painted enamel hairpin). Unretouched raw generator output is archived separately under `prompts/novelai-v5/archive/` so artists do not eyedropper uncalibrated colors. Purely AI-generated pixels may not qualify for copyright protection in some jurisdictions.
- `evals/` — Reproducibility benchmark suite and annotation tooling, licensed under the [MIT License](evals/LICENSE).

## 5. Attribution Template

When sharing or adapting character material under `CC BY 4.0`, include attribution along these lines:

> Based on "deskfleet-chan" by LemonNekoGH (https://github.com/LemonNekoGH/deskfleet-chan), licensed under CC BY 4.0. Unofficial character concept inspired by DeskFleet.
