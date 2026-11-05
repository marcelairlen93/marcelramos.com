# Motion

Paper is calm (decided 2026-11-02). Motion only confirms what the visitor does: hover, press and focus, plus the two [authored moments](#authored-moments). There is **no intro loader, no animated hero background, no decoder text, no stacks marquee, no scroll reveal and no hide-on-scroll header**. These were part of the previous direction and are dropped, not postponed.

Beyond that there are **two authored moments**, chosen by Marcel on the [canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD) (page "Round 6", 2026-11-05): see [Authored moments](#authored-moments). Both start from an already visible state. Any other moment needs a new design on the canvas and Marcel's approval before it is built.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--duration-fast` | 150ms | Every color, background and border change; the arrow nudge |
| `--duration-medium` | 300ms | Authored moments: the copy check, the 404 fold's delay |
| `--duration-slow` | 700ms | Authored moments: the 404 fold |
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

## Authored moments

Both are CSS only and need no JS beyond what the component already has.

| Moment | Where | What happens | Reduced motion |
| --- | --- | --- | --- |
| **Page corner folds** | NotFound mark (404 on every app) | The mark starts as a whole square with the fold line creased. After `--duration-medium` its top-right corner folds over across the cut-corner diagonal (`--duration-slow`, `--ease-out`) and shows its `warm` back, leaving the logo's cut corner: the missing page. Plays on each load; without JS too | The mark shows folded, with no animation |
| **Copy confirms** | EmailCopy (hero, contact card, mobile menu) | On a successful copy the icon's back sheet slides onto the front one and fades (`--duration-fast`), then a check draws inside the front sheet (`--duration-medium`), in `accent` with the "Copied" label, for 2s | The check and label appear at once |

## Mobile menu

Opens and closes instantly, without a slide. The menu button swaps the bars icon for a close icon and turns `inverse`. A short fade (`--duration-fast`) is allowed if it feels abrupt in the browser.

## Reduced motion

Under `@media (prefers-reduced-motion: reduce)`:
- Transitions are removed (states change instantly).
- The list-row arrow keeps its color change but doesn't move.
- Smooth scrolling is disabled.

Hover never carries meaning on its own, so touch users lose nothing.
