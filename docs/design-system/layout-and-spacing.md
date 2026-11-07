# Layout and spacing

## Breakpoints

Layouts are mostly intrinsic (flex-wrap with minimum widths, `auto-fit` grids), so few media queries are needed. CSS media queries can't read custom properties, so the values are repeated in the source as `@media (max-width: …)`.

| Name | Query | Main changes |
| --- | --- | --- |
| `md` | `≤ 768px` | Header shows the logo, a compact "Résumé" button and the menu button; nav links move to the mobile menu (with scripting on). Header padding 12px vertical, side padding 20px |
| `sm` | `≤ 640px` | Archive table folds "Made at" under the title and hides "Built with"; impact grid is 2 × 2; stacked hero buttons |
| `xs` | `≤ 480px` | Body 16px, tighter section spacing |

## Container

| Token | Value | Use |
| --- | --- | --- |
| `--container-page` | 1200px | Every page: header, sections, footer |
| `--container-prose` | 720px | Blog post article column (≈ 68ch at 19px) |
| `--container-text` | 580px | Hero bio and lead paragraphs |
| `--page-gutter` | 40px (20px ≤ 768) | Side padding inside the container |

The stack band on home is full-bleed (`surface` background with hairlines top and bottom), with its content in the page container.

## Section rhythm

| Token | Value | Use |
| --- | --- | --- |
| `--section-gap` | 112px (64px ≤ 768) | Between home sections |
| `--band-padding` | 96px (64px ≤ 768) | Inside the full-bleed stack band |
| `--page-top` | 72px (48px for posts, 80px for home and 404; 28px ≤ 768) | Space under the header |
| `--footer-gap` | 72px | Above the contact card |

More space above a heading than below it; tight groups inside a block (gap 12–28px).

## Spacing scale

4px base, named by multiples of 4.

| Token | px | Token | px |
| --- | --- | --- | --- |
| `--space-1` | 4 | `--space-10` | 40 |
| `--space-2` | 8 | `--space-12` | 48 |
| `--space-3` | 12 | `--space-16` | 64 |
| `--space-4` | 16 | `--space-18` | 72 |
| `--space-5` | 20 | `--space-20` | 80 |
| `--space-6` | 24 | `--space-24` | 96 |
| `--space-7` | 28 | `--space-28` | 112 |
| `--space-8` | 32 | | |

## Radii and borders

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | 4px | Focus outline on text links, TOC |
| `--radius-sm` | 6px | Inline code |
| `--radius-md` | 16px | Code blocks |
| `--radius-lg` | 24px | Author box, mobile stack table box, mobile contact card |
| `--radius-xl` | 28px | Contact card (inner pages), latest-post card |
| `--radius-2xl` | 32px | Contact card on home |
| `--radius-full` | 999px | Buttons, nav pills, chips, email field |
| `--radius-signature` | `32px 32px 32px 112px` | Hero portrait: the logo's cut corner turned into a radius ([identity](logo-and-identity.md#signature-cut-corner)) |
| `--radius-signature-md` | `20px 20px 20px 46px` | Hero portrait at ≤ 768px |
| `--radius-signature-avatar` | `16px 16px 16px 32px` | Author-box avatar |
| `--radius-signature-sm` | `12px 12px 12px 22px` | Post byline avatar |
| `--radius-mark` | `4px 4px 4px 8px` | "Used" mark in the stack table |
| `--border-width` | 1px | Every rule and border |

No shadows ([colors.md](colors.md#usage-rules)).

## Targets

Every interactive element is at least **44 × 44px** (`--target-min`; WCAG 2.2 AA asks for 24px, this project commits to 44). Primary hero buttons are 52px tall. Table-of-contents links are 44px tall too, with 2px gaps.

## Z-index

| Token | Value | Layer |
| --- | --- | --- |
| `--z-menu` | 10 | Mobile menu panel |
| `--z-skip-link` | 20 | Skip link when focused |

The header is static (not sticky) at launch. The résumé stays reachable from the header at the top and the contact card at the bottom of every page.

## Grids

- **Hero:** a grid with named areas: text column `minmax(0, 1fr)` beside the portrait `minmax(280px, 340px)` (identity, tagline, bio and actions stacked on the left). At ≤ 768px the portrait becomes a 96px column beside the name, and the tagline, bio and actions span the full width below.
- **Impact:** `repeat(auto-fit, minmax(min(100%, 250px), 1fr))`, ruled cells (top/left border on the list, right/bottom on each cell). 2 × 2 on mobile.
- **Two-column sections** (About, Experience, Stack; `SplitSection` in `apps/site`): intro `flex: 1 1 300px`, content `flex: 999 1 560px`, gap 40px × 64px. About caps its content at 680px, so the intro column takes the rest. The stack band paints its full-bleed `surface` fill and hairlines with a `border-image` outset, so it never causes horizontal scroll.
- **Timeline row:** date column 150px + role `flex: 1 1 420px`, wrapping.
- **Archive table:** Year 96px · Project · Made at 250px · Built with 320px; `min-width: 820px` inside a scroll box on mid widths, folded layout ≤ 640px.
- **Post:** article `flex: 999 1 640px` (max 720px) + TOC `flex: 1 1 240px` (max 280px); the TOC wraps below on narrow screens.
- **Blog list row:** date 160px + body `flex: 1 1 560px` + arrow.
