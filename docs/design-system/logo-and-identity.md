# Logo and identity

References: [../references/visual-identity-inspiration.md](../references/visual-identity-inspiration.md)

## Requirements

1. **Monoline SVG**: one stroke weight, ideally **one continuous path**, so the loader can draw it with `stroke-dashoffset`.
2. **Legible at 16×16** (favicon) and good at 42×42 (nav).
3. **Works in one color** (`currentColor`), on both themes.
4. **Not a hexagon** and not a letter in a hexagon (v4's mark).
5. A hover state made from two separable layers (mark + container), like v4's logo, so the hover "split" effect still works.

## Concepts

| # | Concept | Sketch | Pros | Cons |
| --- | --- | --- | --- | --- |
| A | **M in a rounded square with one cut corner** | `┌──╲` square, top-right corner chamfered; M drawn as one zig-zag stroke inside | Clear, single path for M, the cut corner is the distinctive detail, favicon-friendly | Square containers are common |
| B | **Bracketed M** `‹M›` | M flanked by two angle brackets, all one stroke weight | Says "frontend" (markup) without being a cliché `</>` | Wide aspect ratio; weak as a favicon |
| C | **M as a cursor / caret** | M whose last stroke ends in a blinking text caret `▏` | Animatable, playful, ties to "builds interfaces" | Blink must be disabled for reduced motion; less timeless |
| D | **MR ligature** | M's right leg doubles as R's stem | Uses both initials | Busy below 32px |

**Status:** all four concepts are drawn on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb) (Portfolio Mockup page, 2026-10-28) for Marcel to choose. **A chosen** (2026-10-30); it is drawn in `packages/ui/components/Logo.astro`. Concept C's caret stays as an optional loader-only flourish (the caret blinks once at the end of the draw animation, then the loader exits).

### Construction for A (to refine in Figma)
- Artboard 48×48, stroke 3px, `stroke-linecap: round`, `stroke-linejoin: round`.
- Container: square 40×40 at (4,4), radius 4, top-right corner cut with a 10px chamfer.
- M: one polyline from bottom-left → top-left → center-low → top-right → bottom-right, inset 12px from the container.
- Two `<g>` layers: `#container` and `#mark`, for the hover offset (mark `translate(-3px,-3px)`, container `translate(3px,3px)`).

## Favicon set
- `favicon.svg` (with an internal `prefers-color-scheme` media query to swap stroke color)
- `favicon.ico` 32×32 fallback
- `apple-touch-icon.png` 180×180 (accent mark on `--color-bg`, with padding)
- `site.webmanifest` with 192/512 icons, `theme_color` = dark `--color-bg`

## Open Graph images
- 1200×630, generated at build time.
- Default (home, archive): `--color-bg` background, logo top-left, name in display type, tagline in muted, `marcelramos.com` in mono accent bottom-left.
- Blog posts: same frame, post title instead of tagline, date + reading time in mono.
- Dark theme only (OG images are seen out of context; dark is the brand default).

## Voice and tone

| Do | Don't |
| --- | --- |
| First person, plain English, short sentences | Buzzwords ("passionate", "ninja", "rockstar") |
| Concrete outcomes ("cut bundle size by 40%") | Long tech-stack lists in prose |
| Light warmth in the hero and contact sections | Jokes in experience bullets |

Section headings are our own short labels (decided 2026-10-28): About, Experience, Selected work, More projects, Writing, Contact. v4's phrases ("Where I've Worked", "Get In Touch"…) are not used.
