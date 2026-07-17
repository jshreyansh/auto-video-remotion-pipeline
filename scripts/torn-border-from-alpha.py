#!/usr/bin/env python3
"""
torn-border-from-alpha.py — same torn-paper white sticker border as
cutout-sticker.py, but for images that are ALREADY background-removed
(real alpha channel present). Skips rembg entirely and uses the
existing alpha as the silhouette mask, instead of re-running background
removal on a photo that doesn't have a background to remove (rembg
expects a normal photo and can degrade an already-clean cutout).

Usage:
  python3 scripts/torn-border-from-alpha.py <input.png> <output.png> [border_px=22] [roughness=6]
"""
import sys
import numpy as np
from PIL import Image, ImageFilter


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    src, dst = sys.argv[1], sys.argv[2]
    border = int(sys.argv[3]) if len(sys.argv) > 3 else 22
    roughness = int(sys.argv[4]) if len(sys.argv) > 4 else 6

    subject = Image.open(src).convert("RGBA")

    alpha = np.array(subject.split()[-1], dtype=np.uint8)
    mask = Image.fromarray((alpha > 40).astype(np.uint8) * 255)

    grown = mask.filter(ImageFilter.MaxFilter(border * 2 + 1))

    g = np.array(grown, dtype=np.int16)
    rng = np.random.default_rng(7)
    noise = rng.integers(-90, 90, size=g.shape, dtype=np.int16)
    edge_zone = np.array(grown.filter(ImageFilter.FIND_EDGES), dtype=np.uint8)
    wide_edge = np.array(
        Image.fromarray(edge_zone).filter(ImageFilter.MaxFilter(roughness * 2 + 1)), dtype=np.uint8
    )
    g = np.where(wide_edge > 0, np.clip(g + noise, 0, 255), g)
    torn = Image.fromarray(g.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))
    torn = torn.point(lambda v: 255 if v > 128 else 0)

    pad = border + roughness + 8
    w, h = subject.size
    canvas = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    paper = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    torn_padded = Image.new("L", canvas.size, 0)
    torn_padded.paste(torn, (pad, pad))
    paper.paste((253, 251, 246, 255), mask=torn_padded)
    canvas = Image.alpha_composite(canvas, paper)
    subj_padded = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    subj_padded.paste(subject, (pad, pad), subject)
    canvas = Image.alpha_composite(canvas, subj_padded)

    bbox = canvas.getbbox()
    if bbox:
        canvas = canvas.crop(bbox)
    canvas.save(dst)
    print(f"saved {dst} ({canvas.size[0]}x{canvas.size[1]})")


if __name__ == "__main__":
    main()
