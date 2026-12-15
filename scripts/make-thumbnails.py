#!/usr/bin/env python3
"""Make small copies of the schedule photos for the trip pages.

For every photo a trip's schedule lists (a `src:` under `photos:` in
_editions/*.md), writes a copy at most 800 px on its longest side next to it,
in a thumbs/ folder: assets/images/bintan/photos/day1-x.jpg gets
assets/images/bintan/photos/thumbs/day1-x.jpg. The schedule grid shows the
thumbnail; clicking a photo opens the original. Up-to-date copies are skipped.
Run after adding photos:

    python3 scripts/make-thumbnails.py
"""
import re
from pathlib import Path

from PIL import Image, ImageOps

SIZE = 800
site = Path(__file__).resolve().parent.parent

srcs = set()
for edition in (site / "_editions").glob("*.md"):
    srcs.update(re.findall(r'^\s*-?\s*src:\s*"(/assets/[^"]+\.jpe?g)"', edition.read_text(), re.M))

for src_url in sorted(srcs):
    src = site / src_url.lstrip("/")
    dst = src.parent / "thumbs" / src.name
    if not src.exists():
        print(f"missing: {src_url}")
        continue
    if dst.exists() and dst.stat().st_mtime >= src.stat().st_mtime:
        continue
    dst.parent.mkdir(exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im.thumbnail((SIZE, SIZE))
    im.save(dst, quality=80, optimize=True, progressive=True)
    print(dst.relative_to(site))
