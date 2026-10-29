# Motion

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ease-standard` | `cubic-bezier(0.645, 0.045, 0.355, 1)` | All UI transitions (same curve as v4) |
| `--ease-out` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Things entering |
| `--ease-in` | `cubic-bezier(0.55, 0.055, 0.675, 0.19)` | Things leaving |
| `--duration-fast` | 150ms | Color changes |
| `--duration-base` | 250ms | Hover, tabs, nav |
| `--duration-slow` | 500ms | Reveals |
| `--transition-base` | `all var(--duration-base) var(--ease-standard)` | Default |

Prefer listing exact properties (`transform, box-shadow, color`) over `all` once components are stable.

## Named animations

### Intro loader
- **When:** first home-page visit per browser session (`sessionStorage` flag). Never on other pages, never with reduced motion.
- **Sequence (≈ 1.8 s total, v4 is ≈ 3.5 s):**
  1. 0–1000ms: logo path draws in (`stroke-dashoffset` → 0, `--ease-standard`).
  2. 1000–1300ms: optional fill/detail fades in.
  3. 1500–1700ms: logo scales to 0.9 and fades out.
  4. 1600–1800ms: overlay fades out, then is removed from the DOM.
- **No-JS fallback:** the overlay is added by script, so without JS no loader ever blocks content.
- Body scroll is locked while visible; the skip link still works.
- Implementation: CSS keyframes or the Web Animations API. No anime.js.

### Hero entrance
Five items fade up 20px, 100ms stagger, starting when the loader ends (or immediately if it didn't run).

### Hero background
Reference: [Hamish Williams](../references/hamish-williams.md). Weight level (L0–L3) still to choose: [options](../references/hero-and-header-inspiration.md#background-weight-options). Tech in [../technology.md](../technology.md#hero-background). The rules below apply at every level:
- **Form:** a **flowing gradient field** (decided 2026-10-28): amber, burnt orange and background colors blending like slow liquid, no defined shape, strongest behind the right side of the hero and fading under the text column.
- **Idle:** the field slowly flows (a full cycle ≈ 20 s). Never fast, never looping visibly.
- **Pointer:** the field bends/brightens toward the pointer (L1: blobs translate ≤ 40px; L2: noise field is displaced around the pointer) through a spring (stiffness ~ 30, damping ~ 20: slow and heavy, never twitchy). Returns to center when the pointer leaves the window.
- **Entrance:** fades in over `--duration-slow` once the shader is ready, after the hero text has started its stagger. Text never waits for it.
- **Theme change:** colors cross-fade to the new theme over 400ms (uniform interpolation).
- **Off-screen / hidden tab:** loop paused.

### Featured project reveal
From [Hamish Williams](../references/hamish-williams.md). When a project block is 25% in view, in order:
1. Divider line draws from 0 to full width (600ms `--ease-standard`), the notch drops in at the end.
2. Index number `01` fades in (300ms).
3. Title, description and button fade up 20px, 100ms stagger.
4. Device preview fades in and settles from a 4° tilt to flat (800ms).
Runs once. Reduced motion: everything visible immediately.

### Decoder text
On load the name resolves from random Latin glyphs into "Marcel Ramos" over ≈ 800ms, left to right, then replays every ≈ 4 s (changed from once per session on 2026-10-29). The real text is in the DOM from the start (the effect is a decorative overlay with `aria-hidden`). Skipped with reduced motion; the loop pauses while the tab is hidden and while the name is hovered or focused (WCAG 2.2.2: moving content longer than 5 s must be pausable).

### Stacks marquee
Two rows, opposite directions, ≈ 30 s per loop, linear. Pauses on hover and `:focus-within`. Edges fade with a `mask-image` gradient. Reduced motion: no animation, wrapped grid.

### Nav entrance
Logo fades in; links fade down 20px with 100ms stagger, then the Resume button and theme toggle.

### Scroll reveal
- Elements with `data-reveal` start `opacity: 0; transform: translateY(20px)`.
- An `IntersectionObserver` (threshold 0.25) adds `is-revealed`; transition `--duration-slow` with a per-element delay (`--reveal-delay`, default 200ms; project cards stagger 100ms each).
- Runs once per element.
- The hidden start state only applies when `<html>` has a `js` class, so content is visible without JS.

### Nav on scroll
- After 50px scroll: height 100 → 70px, shadow appears.
- Scrolling down hides the header (`translateY(-100%)`); scrolling up shows it.

### Hover and focus
| Element | Effect |
| --- | --- |
| Button | `translate(-4px,-4px)` + `--shadow-button-hover` |
| Card | `translateY(-7px)` + `--shadow-card-hover` |
| Photo / featured image | Tint removed, lift `-4px`, border moves `+8px` |
| Logo | Letter and outline shift in opposite directions (4px) |
| Inline link | Underline grows 0 → 100% |

### Theme toggle
Icon morph (sun ↔ moon) 250ms. Colors switch **without** transition, to avoid every element animating at once. Optionally use the View Transitions API for a circular reveal from the toggle; progressive enhancement only.

### Experience tabs
Indicator slides 250ms with a 100ms delay; panel content fades 250ms.

### Mobile menu
Drawer slides from the right 250ms; hamburger bars morph to X with the v4 timing (`0.12s` delay on open); page content gets `blur(5px) brightness(0.7)`.

## Reduced motion

Under `@media (prefers-reduced-motion: reduce)`:
- Loader never shows.
- Hero background draws a single static frame; decoder and marquee don't move.
- Entrance and reveal animations are skipped: content renders in its final state.
- Hover lifts become color/shadow changes only (no `transform`).
- Header doesn't hide on scroll.
- Smooth scrolling disabled.
