#!/usr/bin/env python3
"""Deterministically generate sample prose files for the live word-count benchmark."""
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parent / "data"
OUT_DIR.mkdir(parents=True, exist_ok=True)

PARAGRAPH = (
    "Bir basamak yukari cikmak, her donemde makineye bir isi devredip daha buyuk bir "
    "probleme odaklanmak demekti. Prony tablolarindan Harvard Gozlemevine, NACA Langley "
    "hesaplayicilarindan ENIAC programcilarina, makine kodundan Assembly, Fortran, C ve "
    "Python basamaklarina kadar arac kolaylasti ama problemi tanimlama, dogrulama ve "
    "sorumluluk alma isi insanda kaldi.\n"
).encode("utf-8")

TARGETS = {
    "small": 1 * 1024 * 1024,    # 1 MB
    "medium": 10 * 1024 * 1024,  # 10 MB
    "large": 25 * 1024 * 1024,   # 25 MB
}

for name, target_bytes in TARGETS.items():
    repeats = max(1, target_bytes // len(PARAGRAPH))
    content = PARAGRAPH * repeats
    out_file = OUT_DIR / f"{name}.txt"
    out_file.write_bytes(content)
    words = len(content.split())
    print(f"{out_file.name:12s} {len(content):>10d} B  {words:>9d} words")
