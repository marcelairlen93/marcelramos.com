## Summary

<!-- What changed and why. -->

## Docs

<!-- Which docs this PR updates, or "None needed" and why. -->

## Frontend checklist

<!-- From docs/frontend-guidelines.md#review-checklist. Delete this section for PRs with no UI code. -->

- [ ] Semantic elements; every `div`/`span` is a layout hook or inline fragment with no better element
- [ ] One `h1`, no skipped heading levels, labelled landmarks
- [ ] Keyboard reachable, visible focus, accessible names, 24px+ targets
- [ ] Reduced-motion fallback; content works without JS
- [ ] Nothing duplicated: existing components and config reused, or repetition extracted with variants
- [ ] Tokens only; no dead code
- [ ] `pnpm lint`, `pnpm check` and `pnpm test` pass (axe: 0 violations)
