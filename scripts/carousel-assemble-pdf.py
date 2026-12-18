#!/usr/bin/env python3
"""
Assemble rendered carousel slide PNGs into a single multi-page PDF —
LinkedIn's native "document post" format is what actually renders as a
swipeable carousel in the feed (a multi-image post just shows a tiled
photo set, not a swipe deck).

Usage: python3 assemble-pdf.py <out.pdf> <slide1.png> <slide2.png> ...
Slides are ordered exactly as given on the command line.
"""
import sys
from PIL import Image

Image.init()  # ensure all format plugins (JPEG encoder included) are registered


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    out_path = sys.argv[1]
    slide_paths = sys.argv[2:]

    pages = [Image.open(p).convert("RGB") for p in slide_paths]
    pages[0].save(out_path, save_all=True, append_images=pages[1:])
    print(f"saved {out_path} ({len(pages)} pages)")


if __name__ == "__main__":
    main()
