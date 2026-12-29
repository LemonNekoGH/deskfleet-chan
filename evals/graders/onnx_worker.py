#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11,<3.13"
# dependencies = [
#   "dghs-imgutils>=0.13.0",
#   "onnxruntime>=1.19.0",
#   "pillow>=10.0.0",
#   "numpy>=1.26.0",
# ]
# ///
"""
Long-lived JSONL stdio worker for fast anime character evaluation using ONNX:
- DeepGHS CCIP (ccip-caformer-24-randaug-pruned, ~150 MB) for character identity consistency
- SmilingWolf WD-ViT-Tagger-v3 (~379 MB) for Danbooru tag recall & forbidden-tag checks
"""

from __future__ import annotations

import argparse
import json
import sys
import traceback
from pathlib import Path

from imgutils.metrics import anime_dbaesthetic, ccip_difference, ccip_extract_feature
from imgutils.tagging import get_wd14_tags


def evaluate_one(image_path: str, ref_feat) -> dict:
    feat = ccip_extract_feature(image_path)
    diff = float(ccip_difference(feat, ref_feat))
    aes_label, aes_percentile = anime_dbaesthetic(image_path)
    _rating, general_tags, _char_tags = get_wd14_tags(
        image_path,
        model_name="ViT_v3",
        general_threshold=0.03,
    )
    return {
        "ok": True,
        "ccip_diff": round(diff, 5),
        "aesthetic_label": str(aes_label),
        "aesthetic_percentile": round(float(aes_percentile), 4),
        "tags": {k: round(float(v), 4) for k, v in general_tags.items()},
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--ref", required=True, help="Canonical standing reference image path")
    parser.add_argument("--stdio", action="store_true", help="Run as line-delimited JSON stdio worker")
    parser.add_argument("images", nargs="*", help="Image paths for one-shot batch mode")
    args = parser.parse_args()

    ref_path = str(Path(args.ref).resolve())
    ref_feat = ccip_extract_feature(ref_path)

    if args.stdio:
        sys.stdout.write(json.dumps({"ready": True}) + "\n")
        sys.stdout.flush()
        for line in sys.stdin:
            line = line.strip()
            if not line:
                continue
            try:
                req = json.loads(line)
                if req.get("cmd") == "quit":
                    break
                res = evaluate_one(req["image"], ref_feat)
                res["id"] = req.get("id")
            except Exception as exc:  # noqa: BLE001
                res = {
                    "ok": False,
                    "id": req.get("id") if isinstance(req, dict) else None,
                    "error": f"{type(exc).__name__}: {exc}",
                    "trace": traceback.format_exc(limit=3),
                }
            sys.stdout.write(json.dumps(res) + "\n")
            sys.stdout.flush()
        return 0

    results = {}
    for img in args.images:
        results[img] = evaluate_one(img, ref_feat)
    sys.stdout.write(json.dumps(results) + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
