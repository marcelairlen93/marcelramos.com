# Reference analysis: Hamish Williams

- **Live site:** https://hamishw.com/
- **Source:** https://github.com/HamishMW/portfolio (MIT; the author asks for credit if the design is used largely unmodified, and forbids presenting his projects as your own)
- **Stack:** Remix (React), Three.js, Framer Motion, CSS Modules
- **Analysed:** 2026-10-28, from the source and page text

## What Marcel liked

| Liked | Take? |
| --- | --- |
| **The overall style of the site** | **Yes: main visual reference** (decided 2026-10-28) |
| Animated hero and background | **Yes**, but not necessarily heavy 3D (see [the background options](hero-and-header-inspiration.md#background-weight-options)) |
| Clean typography | **Yes**: the feel, not the font (Gotham is commercial) |
| Numbered project layout (`01`, `02`, `03`) | **Yes**: replaces v4's overlapping featured-project cards |
| Header | **Yes, but on top**: his nav is a vertical bar on the left; ours stays a top bar |

## Visual style (from `app/components/theme-provider/theme.js`)

| Token | Dark | Light | Notes |
| --- | --- | --- | --- |
| Background | `oklch(17.76% 0 0)` ≈ `#111111` | `oklch(96.12% 0 0)` ≈ `#F2F2F2` | **Pure neutral**, no tint |
| Background light (cards) | `oklch(21.78% 0 0)` ≈ `#1A1A1A` | `#FFFFFF` | |
| Accent | `oklch(84.42% 0.19 202)` (bright cyan) | same cyan as accent; **primary = black** | One accent; in light mode buttons go black |
| Text hierarchy | white at 100 / 80 / 60% | black at 90 / 75 / 55% | Done with `color-mix` transparency |

| Type / space | Value |
| --- | --- |
| Display sizes | H0 140 → 120 → 100 → 80 → 56 → 42px across breakpoints; H1 100 → 38px |
| Body | 16–22px, **line-height 1.6** |
| Titles | line-height 1.1, weights 400/500/700 only |
| Max widths | 540 / 720 / 1096 / 1680px |
| Outer page padding | 64 → 48 → 24 → 16px |
| Spacing scale | 4, 8, 16, 24, 32, 48, 64, 96, 128px |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` (Material "fast-out-slow-in") |
| Durations | 200 / 300 / 400 / 600 / 800ms |

What makes it feel like his site: **very large, light-weight display type, lots of empty space, neutral surfaces, one bright accent, and every block fading/sliding in as it enters the viewport.** It's quieter than v4, with fewer borders and almost no cards.

## Hero, as built

| Part | How it works (`app/routes/home/`) |
| --- | --- |
| Background | `displacement-sphere.jsx`: a Three.js sphere whose surface is deformed by a noise **vertex shader** animated over time. It slowly spins on Z and **tilts toward the mouse** (X/Y rotation through Framer Motion springs, throttled `mousemove`). Colors follow the theme. |
| Performance guards | Render loop and mouse listener run only while the hero **is in the viewport**; with **reduced motion** it renders one static frame; renderer and scene are disposed on unmount. |
| Name | `decoder-text`: the name "decodes" from random characters (katakana) into the real text on load. |
| Role line | "Designer + Prototyper, Animator, Illustrator…": the last word **rotates** through a list of disciplines on a timer, with a transition. |
| Scroll hint | "Scroll to projects" link with an animated indicator. |

## Rest of the home page

1. Hero
2. Three featured projects, each a large numbered block (`01`–`03`), alternating sides (`project-summary.jsx`):
   - **Index:** a thin divider line with a small **notch** that draws in from the left, then the number `01` fades in next to it.
   - **Title** (H2), one-line **description**, **button** ("View project").
   - **Preview:** a **3D laptop or phone model** (Three.js GLB, lazy-loaded) with the project screenshot as its screen texture. A spinner shows while it loads.
   - Everything is revealed in sequence when the block enters the viewport.
3. "Details" / about: short bio, current job, link to `/uses`, contact CTA, profile photo.
4. Footer.

Other routes: `/articles` (blog), `/contact` (form), case study pages per project.

## Typography

- Gotham (Book / Medium / Bold), a commercial geometric sans. Large, tight-leading display sizes; generous spacing; few weights.
- Open-licensed fonts with a similar geometric, clean feel: **Montserrat**, **Figtree**, **Outfit**, **Plus Jakarta Sans**. Our current choice, **Geist**, is close in spirit and already chosen; compare side by side before changing ([../design-system/typography.md](../design-system/typography.md)).

## What we take

| Element | Decision | Notes |
| --- | --- | --- |
| Overall style: neutral surfaces, one accent, big light display type, generous space | **Take** | Applied in [../design-system/](../design-system/README.md); our accent stays our own (amber, not cyan) |
| Numbered project blocks with drawing divider + notch | **Take** | Spec in [../design-system/components.md](../design-system/components.md#featuredproject) |
| 3D device models for project previews | **Replace** | Static device-frame images (AVIF) with a light CSS perspective tilt on hover. Same look, no Three.js |
| Animated, mouse-reactive background in the hero | **Take, weight to decide** | Not a copy of the sphere. Marcel is unsure about heavy 3D, so we prototype lighter versions first ([options](hero-and-header-inspiration.md#background-weight-options)) |
| Pause when off-screen, static frame for reduced motion | **Take** | Required |
| Decoder (scramble) text on the name | **Consider** | Latin glyphs instead of katakana; must keep the real text in the DOM for screen readers |
| Rotating role word | **Take** | e.g. "Frontend engineer + accessibility / performance / design systems" |
| Side vertical nav | **Drop** | Top bar instead; our side space is used by the v4 contact rails |
| Three.js (~150 KB+ gzipped) | **Replace** | Too heavy for our budget. Use a raw WebGL fragment shader or OGL (~10–25 KB), lazy-loaded; see [../technology.md](../technology.md#hero-background) |
