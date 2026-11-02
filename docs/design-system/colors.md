# Colors

Concept: **"Paper"**, a light take on Graphite & Amber (chosen 2026-11-02). Neutral gray ground, white surfaces, one burnt-amber accent and one warm cream for the contact card, tag chips and text selection.

**Light only at launch** (decided 2026-11-02). There is no dark theme and no theme toggle. A dark Paper theme is a later idea ([features.md](../features.md#later-p2-not-in-initial-scope)); it would be designed on the canvas first, not derived from these values.

## Semantic tokens

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | `#F2F2F2` | Page background |
| `--color-surface` | `#FFFFFF` | Stack band, cards, secondary buttons, email field, inline code, current nav item, archive row hover |
| `--color-surface-hover` | `#E6E6E6` | Nav link hover, secondary button and copy button pressed |
| `--color-surface-active` | `#DADADA` | Nav link pressed |
| `--color-border` | `#E0E0E0` | Hairline rules, table lines, card and field borders |
| `--color-border-strong` | `#171717` | Secondary button and icon button hover border |
| `--color-text-subtle` | `#A3A3A3` | Decorative only: TOC rule hover, scrollbar thumb. **Never text or meaningful glyphs** (2.3:1) |
| `--color-mark-off` | `#CFCFCF` | "Not used" dot in the stack table (decorative, the cell is empty for screen readers) |
| `--color-text-muted` | `#666666` | Secondary text, dates, tech lists, labels, captions |
| `--color-text` | `#404040` | Body copy |
| `--color-text-strong` | `#171717` | Headings, names, titles, numerals |
| `--color-accent` | `#9A4507` | Primary buttons, text links, accent numerals and marks, current dates, focus ring, the one emphasized phrase |
| `--color-accent-hover` | `#7A3605` | Primary button and text link hover |
| `--color-accent-active` | `#5E2A04` | Primary button pressed |
| `--color-on-accent` | `#FFFFFF` | Text on accent |
| `--color-warm` | `#FDE7C2` | Contact card, tag chips, `::selection` background |
| `--color-warm-hover` | `#FBD49A` | Tag chip hover |
| `--color-warm-active` | `#F7C57A` | Tag chip pressed |
| `--color-warm-text` | `#6B3005` | Tag chip text; dark pill pressed background |
| `--color-on-warm` | `#2B1503` | Text on the contact card, dark pill background, `::selection` text |
| `--color-on-warm-muted` | `#5C3A1A` | Secondary text on the contact card |
| `--color-inverse` | `#171717` | Skip link, selected tag chip, open menu button |
| `--color-on-inverse` | `#FFFFFF` | Text on inverse |

### Code blocks

Code blocks stay dark on the light page, as drawn on the post mockup. They get their own small set so syntax colors don't leak into the UI palette. The blog's Shiki theme is built from these values.

| Token | Value | Use |
| --- | --- | --- |
| `--color-code-bg` | `#171717` | Code block background |
| `--color-code-border` | `#2A2A2A` | Caption divider |
| `--color-code-text` | `#EDEDED` | Code |
| `--color-code-muted` | `#9E9E9E` | File name, language, comments |
| `--color-code-keyword` | `#FFB547` | Keywords |
| `--color-code-string` | `#C7E3A6` | Strings |

## Contrast (WCAG 2.x relative luminance, computed 2026-11-02)

| Pair | Ratio | Target |
| --- | --- | --- |
| `text` on `bg` | 9.3:1 | AAA body (7:1) ✔ |
| `text` on `surface` | 10.4:1 | AAA ✔ |
| `text-muted` on `bg` | 5.1:1 | AA (4.5:1) ✔ |
| `text-muted` on `surface` | 5.7:1 | AA ✔ |
| `text-muted` on `warm` | 4.8:1 | AA ✔ (tight; avoid below 14px) |
| `text-strong` on `bg` | 16.0:1 | ✔ |
| `accent` on `bg` | 5.8:1 | AA ✔ |
| `accent` on `surface` | 6.5:1 | AA ✔ |
| `accent` on `warm` (focus ring on the card) | 5.4:1 | Non-text 3:1 ✔ |
| `accent-hover` on `bg` | 8.0:1 | ✔ |
| `on-accent` on `accent` / `accent-hover` / `accent-active` | 6.5 / 8.9 / 11.6:1 | ✔ |
| `warm-text` on `warm` | 8.5:1 | ✔ |
| `on-warm` on `warm` | 14.4:1 | ✔ |
| `on-warm-muted` on `warm` | 8.4:1 | ✔ |
| `on-inverse` on `inverse` | 18.1:1 | ✔ |
| `code-text` / `code-muted` / `code-keyword` / `code-string` on `code-bg` | 15.3 / 6.7 / 10.2 / 12.8:1 | ✔ |
| `text-subtle` on `bg` | 2.3:1 | Decorative only |

## Usage rules

- **The accent never fills large areas.** It fills only buttons and the small "used" marks. Large tinted areas use `--color-warm`.
- **One accent phrase per page.** The home tagline ("lifting the people around me.") is the only headline with an accent-colored part. Other headings are `text-strong` throughout.
- **Hierarchy through the text tokens**, never opacity, so contrast stays predictable.
- **Placeholders** (`[DATE]`, `[INSOLE product — name to confirm]`) render in `text-muted` until real content replaces them.
- **No shadows.** Paper is flat. Depth comes from the white surface on the gray ground and from hairlines.
- **Browser surfaces are themed:** `::selection` uses `warm` / `on-warm`, the focus ring uses `accent`, `color-scheme: light` is set so form controls and scrollbars match, and `accent-color` is `--color-accent`.
- The portrait shows in full color. No duotone.

## Rejected options (kept for reference)

| Option | Why not |
| --- | --- |
| Dark Graphite & Amber (`#111111` ground, `#FFB547` accent), the v0.1 default | Paper (light) chosen 2026-11-02; a dark theme may come back later as its own design |
| Blue palettes (Night Atlantic, Ink & Signal, Dusk Letter) | Round 1 of the redesign canvas; not chosen |
| "Ink & Amber": cool ink dark (`#0B0D12`) + warm paper light (`#FAF8F5`) | Replaced by neutral surfaces |
| Violet accent (`#A78BFA` / `#6D28D9`) | Amber chosen |
