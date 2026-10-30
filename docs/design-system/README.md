# Design system

Status: **v0.1, proposal.** Values are starting points to validate once the first page is built in the browser.

Two main references:
- **[Hamish Williams](../references/hamish-williams.md): visual style.** Neutral surfaces, one accent, large light display type, generous space, numbered project blocks, sequential reveals.
- **[Brittany Chiang v4](../references/brittany-chiang-v4.md): structure.** Side contact rails, numbered sections, section order, motion and accessibility patterns.

Palette, typefaces and logo are our own.

All tokens and components are drawn on the *Design System* page of the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb).

## Files

| File | Contents |
| --- | --- |
| [colors.md](colors.md) | Semantic color tokens, dark + light themes, contrast table |
| [typography.md](typography.md) | Fonts, scale, heading patterns |
| [layout-and-spacing.md](layout-and-spacing.md) | Breakpoints, containers, spacing scale, z-index |
| [motion.md](motion.md) | Easing, durations, named animations, reduced motion |
| [components.md](components.md) | Component specs |
| [logo-and-identity.md](logo-and-identity.md) | Logo, favicon, OG image, voice |

## Principles

1. **One accent, used sparingly.** The accent color marks interactive things, numbers and labels, never large surfaces.
2. **Sans for reading, mono for signalling.** Mono is reserved for small labels: section numbers, overlines, dates, tags, buttons.
3. **Hierarchy through tinted neutrals**, not opacity. Each text level is its own token.
4. **Motion confirms, never blocks.** Content appears within 2 s on first visit and immediately afterwards; everything respects `prefers-reduced-motion`.
5. **Accessible by default.** WCAG 2.2 AA minimum; body text targets AAA (7:1). Rules in [frontend-guidelines.md](../frontend-guidelines.md#2-accessibility).
6. **Tokens first.** Components use semantic tokens (`--color-accent`), never raw hex values, so both themes work without per-component overrides.
7. **Semantic and reusable.** Meaningful elements over `div`/`span`; repeated UI becomes one component with variants. See [frontend-guidelines.md](../frontend-guidelines.md).

## Token naming

```
--{category}-{role}[-{variant}]
--color-text-muted
--space-8
--font-size-heading
--radius-sm
--duration-base
```

Tokens are plain CSS custom properties on `:root`, overridden per theme with `[data-theme="light"]` / `[data-theme="dark"]`. See [../technology.md](../technology.md#styling).
