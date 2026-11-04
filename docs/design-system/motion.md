# Motion

Paper is calm (decided 2026-11-02). Motion only confirms what the visitor does: hover, press and focus. There is **no intro loader, no animated hero background, no decoder text, no stacks marquee, no scroll reveal and no hide-on-scroll header**. These were part of the previous direction and are dropped, not postponed.

Room is left for **one authored moment**, designed later on the canvas (for example on the 404 mark or the contact card). It must start from an already visible state and has to be approved before it is built.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--duration-fast` | 150ms | Every color, background and border change; the arrow nudge |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | All transitions (exponential ease-out) |
| `--transition-colors` | `color var(--duration-fast) var(--ease-out), background-color var(--duration-fast) var(--ease-out), border-color var(--duration-fast) var(--ease-out)` | Default for links and buttons |

List exact properties; never `transition: all`.

## What moves

| Element | Hover | Pressed | Focus-visible |
| --- | --- | --- | --- |
| Nav link | `surface-hover` fill, `text-strong` | `surface-active` | Ring only |
| Primary button | `accent-hover` | `accent-active` | Ring outside the pill |
| Secondary button, icon button | Border `border-strong` | `surface-hover` fill | Ring |
| Text link | `accent-hover`, underline 1 → 2px | `accent-active` | Ring, 4px radius |
| Tag chip | `warm-hover` | `warm-active` | Ring |
| List row (post, writing, prev/next) | Title turns `accent` and underlines; arrow turns `accent` and moves 4px right | Same as hover | Ring around the whole row (stretched link) |
| Archive row | Row turns `surface` | — | `:focus-within` lights the row |
| Latest-post card | Border `border-strong` | — | Ring around the card |
| Contact card pill | `accent` fill, white text | `warm-text` fill | Ring (accent on cream, 5.4:1) |
| Copy button | `bg` fill (code block: `code-text`, no fill) | `surface-hover` (code block: `code-text`) | Ring (code block: `code-text` ring); then "Copied" state for 2s |

Full matrix with values: the interaction-states sheet on the [canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD) (page "Round 5"), and [components.md](components.md).

**Focus ring everywhere:** `outline: 2px solid var(--color-accent); outline-offset: 3px`, on `:focus-visible` only.

## Mobile menu

Opens and closes instantly, without a slide. The menu button swaps the bars icon for a close icon and turns `inverse`. A short fade (`--duration-fast`) is allowed if it feels abrupt in the browser.

## Reduced motion

Under `@media (prefers-reduced-motion: reduce)`:
- Transitions are removed (states change instantly).
- The list-row arrow keeps its color change but doesn't move.
- Smooth scrolling is disabled.

Hover never carries meaning on its own, so touch users lose nothing.
