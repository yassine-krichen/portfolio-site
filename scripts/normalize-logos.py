"""Cut logos out of their backgrounds so they sit on the dark UI.

Each source logo becomes a 160px square PNG with a transparent background.
The site shows it as a monochrome silhouette and restores color on hover.
Usage: python scripts/normalize-logos.py  (paths are relative to the repo)
"""
from PIL import Image

SRC = 'assets/logo-sources'
OUT = 'public/brand'

# (source file, output name, background mode[, crop box applied first])
#   white: drop near-white pixels   black: drop near-black pixels
#   bright-ink: keep only bright pixels (white text on a busy background)
LOGOS = [
    ('st2i.png', 'st2i', 'white'),
    ('sofrecom.png', 'sofrecom', 'white'),
    ('insat black and white.png', 'insat', 'black'),
    ('iset.jpg', 'iset', 'white'),
    ('logoAheadit.png', 'aheadit', 'white'),
    ('TouchDown Apps by Cappsule.jpg', 'touchdown', 'black'),
    ('ieeecs.jpg', 'ieeecs', 'bright-ink', (60, 140, 430, 310)),
]


def alpha_for(pixel: tuple[int, int, int, int], mode: str) -> int:
    r, g, b, a = pixel
    if a == 0:
        return 0
    if mode == 'white':
        distance = 255 * 3 - (r + g + b)
        return min(a, max(0, min(255, int(distance * 1.6))))
    if mode == 'black':
        return min(a, max(0, min(255, int((r + g + b) * 1.2))))
    luminance = 0.299 * r + 0.587 * g + 0.114 * b
    return 255 if luminance > 205 else 0


def normalize(src: str, name: str, mode: str, crop: tuple[int, int, int, int] | None = None) -> None:
    im = Image.open(f'{SRC}/{src}').convert('RGBA')
    if crop:
        im = im.crop(crop)
    pixels = [(*p[:3], alpha_for(p, mode)) for p in im.getdata()]
    im.putdata(pixels)
    box = im.getbbox()
    if box:
        im = im.crop(box)
    w, h = im.size
    side = int(max(w, h) * 1.08)
    canvas = Image.new('RGBA', (side, side), (0, 0, 0, 0))
    canvas.paste(im, ((side - w) // 2, (side - h) // 2), im)
    canvas.resize((160, 160), Image.LANCZOS).save(f'{OUT}/{name}.png', optimize=True)
    print(name, box)


if __name__ == '__main__':
    import os

    os.makedirs(OUT, exist_ok=True)
    for args in LOGOS:
        normalize(*args)
