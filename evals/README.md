# DeskFleet-chan Reproducibility Evals (`evals/`)

Generator-agnostic character reproducibility benchmark built on [`vieval`](https://github.com/vieval-dev/vieval) (`MIT` licensed; see [`LICENSE`](LICENSE)). Evaluates generated images against [`../spec/character.yaml`](../spec/character.yaml).

## Prerequisites

- **Node.js** `>= 22.22` / `24+` / `26+` and **pnpm**
- **[uv](https://docs.astral.sh/uv/)** (automatically provisions an isolated Python 3.12 runtime for the ~530 MB ONNX `CCIP` + `WD-ViT-v3` worker on first run; no manual virtualenv setup required)

Run everything from the **repository root** with [`../eval`](../eval) (`./eval` auto-installs `evals/node_modules` on first run and reads optional tokens from a root `.env` copied from [`../.env.example`](../.env.example)).

## Quick Commands (from repo root)

```bash
# 1. Zero-API sanity check (calibrated reference vs archived unretouched NovelAI v1 output)
./eval check
./eval check --open       # also opens the vieval web viewer

# 2. Evaluate any third-party model from a local folder (<dir>/<scenario>/seed-1001.png ...)
./eval run -d /path/to/images -s normal-standing

# 3. Evaluate NovelAI V5 recipe (put NAI_API_TOKEN=... once in root .env)
./eval run -s normal-standing -n v1
# edit prompts/novelai-v5/character.json, then run again:
./eval run -s normal-standing -n v2
./eval diff v1 v2         # or just `./eval diff` to compare the latest two runs

# 4. Human 10%-weight jury scoring (auto-loads images & auto-saves on every 1/2/3 keystroke)
./eval human

# 5. Open historical report dashboard
./eval view
```

Pass `--full` to `./eval run` for the full 16-seed benchmark (default is the 4-seed `smoke` set). To enable the optional VLM atomic Yes/No `VQAScore` (`char.vqa`, e.g. local `mlx_vlm.server`), uncomment `EVAL_VLM_MODEL` and `EVAL_VLM_BASE_URL` in root `.env`.
