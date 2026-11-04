---
name: new-component
description: Create or extend an Astro UI component in this repo following the frontend guidelines and the design-system spec (semantic HTML, WCAG 2.2 AA, tokens only, variants instead of copies). Use when adding a component to packages/ui or apps/*/src/components, or when extracting repeated markup into one.
argument-hint: <ComponentName> [where it is used]
---

# New component

Builds one component the way [docs/frontend-guidelines.md](../../../docs/frontend-guidelines.md) requires. The design system wins over any generic design skill.

## 1. Look before writing

- Write the [preparation assessment](../../../docs/frontend-guidelines.md#before-coding-preparation-assessment) first: semantic HTML, accessibility, componentization and SEO, each with what the component will do or "n/a". Show it to Marcel with the plan.

- Read the component's spec in [docs/design-system/components.md](../../../docs/design-system/components.md). If it has none, write the spec there first (layout, states, variants, JS or not) and show it to Marcel before building.
- Search `packages/ui/components`, `packages/ui/styles` and `packages/config` for something that already does this. If one exists, **add a variant** (a typed prop) and update its spec instead of creating a near-copy.
- Read the tokens in `packages/ui/styles/tokens.css` and the relevant design-system pages (colors, typography, layout-and-spacing, motion).

## 2. Place it

| Used by | Goes in |
| --- | --- |
| Both apps | `packages/ui/components/<Name>.astro` |
| One app | `apps/<app>/src/components/{layout,sections,ui}/<Name>.astro` |

## 3. Write it

Start from [template.astro](template.astro). Rules:

- The header comment says what the component is and links its spec.
- Typed `Props` with only the props in use today; no speculative options.
- Semantic elements from the table in the guidelines; `div`/`span` only as layout hooks or inline fragments.
- Scoped `<style>`; tokens only (no raw hex, no ad-hoc sizes), logical properties and `gap`.
- Every animation or transition has a `prefers-reduced-motion` fallback.
- Accessible names for icon-only controls, 24px+ targets (40px+ for icon buttons), visible `:focus-visible`.
- No client script unless CSS and native elements can't do it; it must work without JS and stay within the JS budget ([technology.md](../../../docs/technology.md#client-scripts)).
- Data (name, email, links) comes from `packages/config`, never retyped.

## 4. Test and verify

- Cover it in the app's Playwright spec in `tests/<app>/` (it renders, keyboard path, axe has 0 violations).
- Run `pnpm lint`, `pnpm check`, `pnpm build` and `pnpm test`.
- Do a manual keyboard pass and note that a screen-reader spot check is still needed.
- Update `components.md` (inventory row and spec) in the same change.
