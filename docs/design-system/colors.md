# Colors

Concept: **"Graphite & Amber"** (decided 2026-10-28). Pure neutral gray surfaces in both themes, as on [Hamish Williams'](../references/hamish-williams.md#visual-style-from-appcomponentstheme-providerthemejs) site, with one warm amber accent. Deliberately far from v4's navy + mint and from Hamish's cyan.

## Semantic tokens

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--color-bg-deep` | `#0A0A0A` | `#E9E9E9` | Loader overlay, footer |
| `--color-bg` | `#111111` | `#F2F2F2` | Page background |
| `--color-surface` | `#1A1A1A` | `#FFFFFF` | Cards, drawer, raised blocks |
| `--color-surface-hover` | `#222222` | `#F7F7F7` | Tab hover, card hover |
| `--color-border` | `#2A2A2A` | `#E0E0E0` | Rules, dividers, table lines |
| `--color-shadow` | `rgba(0,0,0,0.6)` | `rgba(0,0,0,0.08)` | Card and nav shadows (light: layered `0 1px 2px` + `0 8px 24px -12px`) |
| `--color-text-subtle` | `#5C5C5C` | `#A3A3A3` | Scrollbar thumb, disabled, decorative only (not for text) |
| `--color-text-muted` | `#9E9E9E` | `#666666` | Secondary text, dates, tech tags |
| `--color-text` | `#C7C7C7` | `#404040` | Body copy |
| `--color-text-strong` | `#EDEDED` | `#171717` | Headings |
| `--color-text-max` | `#FAFAFA` | `#0A0A0A` | `strong`, hero name, emphasis |
| `--color-accent` | `#FFB547` | `#9A4507` | Links, buttons, numbers, overlines, focus ring, divider notch |
| `--color-accent-tint` | `rgba(255,181,71,0.10)` | `rgba(154,69,7,0.07)` | Hover fills, selected tab background |
| `--color-selection-bg` | `#3A2E1A` | `#FDE7C2` | `::selection` |
| `--color-nav-bg` | `rgba(17,17,17,0.8)` | `rgba(242,242,242,0.8)` | Header behind `backdrop-filter` |

Hero gradient field colors (see [motion.md](motion.md#hero-background)) are derived from the accent: amber, a deeper burnt orange (`#C2410C` dark / `#FDBA74` light) and the background, so the field always matches the theme.

Code-block syntax colors are defined separately when the blog is built, as a Shiki theme pair (one per mode), so they don't pollute the UI palette.

## Contrast (WCAG 2.x relative luminance, computed 2026-10-28)

| Pair | Dark | Light | Target |
| --- | --- | --- | --- |
| `text` on `bg` | 11.2:1 | 9.3:1 | AAA body (7:1) ✔ |
| `text` on `surface` | 10.3:1 | 10.4:1 | AAA ✔ |
| `text-muted` on `bg` | 7.0:1 | 5.1:1 | AA (4.5:1) ✔ |
| `text-muted` on `surface` | 6.5:1 | 5.7:1 | AA ✔ |
| `text-strong` on `bg` | 16.1:1 | 16.0:1 | ✔ |
| `accent` on `bg` | 10.7:1 | 5.8:1 | AA ✔ |
| `accent` on `surface` | 9.9:1 | 6.5:1 | AA ✔ |
| `text-subtle` on `bg` | 2.8:1 | 2.3:1 | Decorative only |

Hero text over the animated gradient must be checked against the brightest frame; the field is kept low-opacity behind the text column.

## Usage rules

- The accent never fills large areas. Exceptions: the hero gradient field (soft, low opacity), the divider notch and the active tab indicator.
- Buttons are **outline only** (accent border + accent text).
- In light mode, the button hover offset-shadow uses `--color-accent`; fall back to `--color-text-strong` if it looks heavy.
- The About photo uses the duotone treatment: `--color-accent` background, grayscale image with `multiply`, `--color-bg` overlay with `screen`. Project previews show in full color.
- Never use opacity on text to create hierarchy; use the text tokens. (Hamish uses `color-mix` transparency; we keep solid tokens so contrast is predictable.)

## Theme switching

- Default: follow `prefers-color-scheme`.
- Toggle stores an explicit choice (`light` | `dark`) in a cookie on `.marcelramos.com`, so it's shared with the blog subdomain (with `localStorage` as a fallback), and sets `data-theme` on `<html>`.
- An inline script in `<head>` applies the stored theme before first paint (no flash).
- `color-scheme: dark` / `light` is set per theme so form controls and scrollbars match.

## Rejected options (kept for reference)

| Option | Why not |
| --- | --- |
| "Ink & Amber": cool ink dark (`#0B0D12`) + warm paper light (`#FAF8F5`) | Replaced by neutral surfaces to match the Hamish style |
| Violet accent (`#A78BFA` / `#6D28D9`) | Amber chosen |
| Cyan accent (Hamish's) | Would read as a copy of his site |
