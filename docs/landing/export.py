# Packs engine.field() into the two PNGs the landing loads (public/landing).
# Surface: R = darkness, G and B = surface normal x and y, -1..1 mapped to 0..255.
# Flags: 0 sky, 128 rock, 255 snow. One pixel per line cell, 601 by 511.
import numpy as np
from PIL import Image
import engine

f = engine.field()
to8 = lambda a: np.clip(np.round(a * 255), 0, 255).astype(np.uint8)
surface = np.dstack([to8(f['pdk']), to8((f['nx'] + 1) / 2), to8((f['ny'] + 1) / 2)])
Image.fromarray(surface).save('tre-cime-surface.png')
flags = np.where(f['L'], np.where(f['snow'], 255, 128), 0).astype(np.uint8)
Image.fromarray(flags).save('tre-cime-flags.png')
