# The landing's mountain

The landing draws three rock towers in vertical lines: width is shade, snow is where a line stops, the sky is left empty. The site only ever loads two small PNGs. Python is needed only to make them again, never to build or run the site.

## What is here

- `tre-cime-surface.png` (601 by 511): one pixel per line cell. R is the rock's darkness from the photo; G and B are the surface normal's x and y, -1..1 mapped to 0..255. A copy is served from `public/landing/`.
- `tre-cime-flags.png` (601 by 511): 0 sky, 128 rock, 255 snow. A copy is served from `public/landing/`.
- Cells sit on a 1920 by 1020 canvas: column pitch 3.2, row step 2.
- `tre-cime-proto.html`: the prototype Rui approved on 29 Nov 2026, with both PNGs inline. Its script is the behaviour the landing matches (`src/components/landing/mountain-field.tsx`).
- `prep.py`: cuts the towers out of the photo and writes `tone.npy` (grey tone) and `land.npy` (rock, not sky).
- `render3.py`: widens the cut to the canvas's shape (mirrored rock either side) and evens out the tone. `engine.py` imports it.
- `engine.py`: `field()` builds every cell: darkness, surface normals (photo shade plus a little noise relief), snow and the rock mask. Run on its own it also renders still previews.
- `export.py`: packs `engine.field()` into the two PNGs. Checked on 30 Nov 2026: it rebuilds both files byte for byte.
- `mountains-prototype.html`, `shots/`: the earlier noise range the landing used before.

## How to make the PNGs again

You need Python 3 with numpy, scipy and Pillow, and the photo.

1. Put the photo next to the scripts and point the path at the top of `prep.py` at it (it still names the folder it was first run in).
2. In this folder, run `python3 prep.py`. It writes `tone.npy` and `land.npy`.
3. Run `python3 export.py`. It writes `tre-cime-surface.png` and `tre-cime-flags.png`.
4. Copy both into `public/landing/`.

## The photo

Unsplash photo XECAQbYFb5I, under the Unsplash licence: free for commercial use, no credit required. It is recorded here only; nothing on the site names it.
