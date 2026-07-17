#!/usr/bin/env python3
"""
cutout-sticker.py — turn any photo into a Vox-style silhouette cutout:
background removed along the subject's outline, then a ragged torn-paper
white border following the silhouette (NOT a rectangular frame).

This is the signature collage move the PAPER_THEME references use for
people — a photo in a rectangular box reads as "pasted screenshot"; a
silhouette cutout with a torn white edge reads as hand-scissored.

Usage:
  python3 scripts/cutout-sticker.py <input.jpg> <output.png> [border_px=22] [roughness=6]

First run downloads rembg's u2net model (~170MB) to ~/.u2net/.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    src, dst = sys.argv[1], sys.argv[2]
    border = int(sys.argv[3]) if len(sys.argv) > 3 else 22
    roughness = int(sys.argv[4]) if len(sys.argv) > 4 else 6

    subject = remove(Image.open(src)).convert("RGBA")

    alpha = np.array(subject.split()[-1], dtype=np.uint8)
    mask = Image.fromarray((alpha > 40).astype(np.uint8) * 255)

    # dilate silhouette outward -> white sticker border
    grown = mask.filter(ImageFilter.MaxFilter(border * 2 + 1))

    # roughen the edge so it reads torn, not machine-smooth: perturb with
    # seeded noise, blur, re-threshold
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

    # pad canvas so the border isn't clipped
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

    # trim to content
    bbox = canvas.getbbox()
    if bbox:
        canvas = canvas.crop(bbox)
    canvas.save(dst)
    print(f"saved {dst} ({canvas.size[0]}x{canvas.size[1]})")


if __name__ == "__main__":
    main()
