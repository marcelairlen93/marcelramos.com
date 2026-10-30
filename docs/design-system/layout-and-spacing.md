# Layout and spacing

## Breakpoints

Same values as v4 (they work well with this layout), written as tokens for reference. CSS media queries can't read custom properties, so the values are repeated in a shared `breakpoints.css` comment block and in the source as `@media (max-width: …)`.

| Name | Query | Main changes |
| --- | --- | --- |
| `xl` | `> 1080px` | Full layout, side rails 40px from edges |
| `lg` | `≤ 1080px` | Less horizontal padding, side rails 20px from edges, project grid min 250px |
| `md` | `≤ 768px` | Hamburger menu, side rails hidden (socials move to footer), single-column about, featured projects stacked |
| `sm` | `≤ 600px` | Experience tabs become horizontal scroll |
| `xs` | `≤ 480px` | Body 18px, tighter section padding |
| short | `max-height: 700px and min-width: 700px` | Hero stops being 100vh |

## Containers

| Token | Value | Use |
| --- | --- | --- |
| `--container-page` | 1600px | `<main>` max width |
| `--container-section` | 1000px | Default section |
| `--container-about` | 900px | About |
| `--container-jobs` | 700px | Experience |
| `--container-contact` | 600px | Contact (centered text) |
| `--container-prose` | 68ch | Blog post body |

### Page padding (`<main>`)

| Viewport | Padding |
| --- | --- |
| > 1080 | `0 150px` |
| ≤ 1080 | `0 100px` |
| ≤ 768 | `0 50px` |
| ≤ 480 | `0 25px` |

### Section padding

`100px 0` → `80px 0` (≤768) → `60px 0` (≤480), as the `--section-padding` token. The `.section` utility in `global.css` applies it with `--container-section` as the max width; sections narrow it with their own container token.

## Spacing scale

4px base. Named by multiples of 4.

| Token | px | Token | px |
| --- | --- | --- | --- |
| `--space-1` | 4 | `--space-10` | 40 |
| `--space-2` | 8 | `--space-12` | 48 |
| `--space-3` | 12 | `--space-16` | 64 |
| `--space-4` | 16 | `--space-20` | 80 |
| `--space-5` | 20 | `--space-25` | 100 |
| `--space-6` | 24 | `--space-30` | 120 |
| `--space-8` | 32 | `--space-50` | 200 |

## Radii, borders, shadows

| Token | Value |
| --- | --- |
| `--radius-sm` | 4px (buttons, cards, images; same as v4) |
| `--radius-full` | 9999px (theme toggle track, tag pills if used) |
| `--border-width` | 1px |
| `--shadow-card` | `0 10px 30px -15px var(--color-shadow)` |
| `--shadow-card-hover` | `0 20px 30px -15px var(--color-shadow)` |
| `--shadow-nav` | `0 10px 30px -10px var(--color-shadow)` |
| `--shadow-button-hover` | `4px 4px 0 0 var(--color-accent)` |

## Fixed chrome

| Token | Value |
| --- | --- |
| `--nav-height` | 100px |
| `--nav-height-scrolled` | 70px |
| `--side-rail-width` | 40px |
| `--side-rail-offset` | 40px (20px ≤1080) |
| `--tab-height` | 42px |
| `--tab-width` | 120px (mobile) |
| `--hamburger-width` | 30px |

## Z-index

| Token | Value | Layer |
| --- | --- | --- |
| `--z-content` | 1 | Featured text over image |
| `--z-side` | 10 | Side rails |
| `--z-nav` | 11 | Header |
| `--z-drawer` | 12 | Mobile drawer |
| `--z-skip-link` | 20 | Skip link when focused |
| `--z-loader` | 99 | Intro loader |

## Grids

- **About:** `grid-template-columns: 3fr 2fr; gap: 50px` → block ≤768.
- **Skills list:** `repeat(2, minmax(140px, 200px))`, gap `0 10px`.
- **Featured project:** 12 columns, gap 10px; content `1 / 7`, image `6 / -1`; mirrored on alternate items.
- **Project cards:** `repeat(auto-fill, minmax(300px, 1fr))`, gap 15px (min 250px ≤1080).
- **Blog list:** single column of rows (date · title · tags), max-width 1000px.
