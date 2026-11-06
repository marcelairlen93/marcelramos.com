"""Trim the Fontsource variable fonts to the weights the sites use.

Writes packages/ui/assets/fonts/*.woff2 from the @fontsource-variable packages,
with each wght axis limited to the range in docs/design-system/typography.md
(Bricolage's opsz axis is kept whole). Text looks the same as with the full
files (layout is identical; only glyph edge smoothing shifts slightly), and
they are about 20% smaller, which matters for LCP: Lighthouse counts the fonts
loaded before first paint.

Run after a Fontsource update, from the repo root:

    python3 -m venv .venv-fonts
    .venv-fonts/bin/pip install fonttools==4.60.1 brotli==1.1.0
    .venv-fonts/bin/python scripts/trim-fonts.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
PACKAGES = ROOT / "packages/ui/node_modules/@fontsource-variable"
OUT = ROOT / "packages/ui/assets/fonts"

# Package, file prefix, wght range. Hanken and JetBrains Mono keep 700 for
# bold in posts: strong, b, th and headings use the browser default or 700,
# and inline code inherits it.
FONTS = [
    ("bricolage-grotesque", "bricolage-grotesque-{subset}-opsz-normal", (600, 800)),
    ("hanken-grotesk", "hanken-grotesk-{subset}-wght-normal", (400, 700)),
    ("jetbrains-mono", "jetbrains-mono-{subset}-wght-normal", (400, 700)),
]

OUT.mkdir(parents=True, exist_ok=True)
for package, name, wght in FONTS:
    for subset in ("latin", "latin-ext"):
        file = name.format(subset=subset) + ".woff2"
        # Keep the source timestamp so reruns give byte-identical files
        font = TTFont(PACKAGES / package / "files" / file, recalcTimestamp=False)
        instantiateVariableFont(font, {"wght": wght}, inplace=True)
        font.flavor = "woff2"
        font.save(OUT / file)
        print(f"{file}: wght {wght[0]}-{wght[1]}, {(OUT / file).stat().st_size} bytes")
