# marcelramos.com

Portfolio (`apps/site`) and blog (`apps/blog`) of Marcel Ramos: Astro, static output, plain CSS with tokens, vanilla TypeScript. Shared code in `packages/` (`config`, `content`, `ui`). Build plan and decisions: [docs/README.md](docs/README.md).

## Before writing UI

Read [docs/frontend-guidelines.md](docs/frontend-guidelines.md) and the spec in [docs/design-system/components.md](docs/design-system/components.md). In short:

- Semantic HTML; `div`/`span` only when no element fits.
- WCAG 2.2 AA: keyboard, focus, accessible names, reduced motion, works without JS.
- Reuse `packages/ui` and `packages/config` first; on the second copy of anything, extract a component with variants.
- Simplest code that works: tokens only, no speculative props, no dead code.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm check` | Type check (`astro check`) |
| `pnpm lint` | ESLint, including `jsx-a11y` |
| `pnpm format:check` | Prettier |
| `pnpm build` | Build every app |
| `pnpm test` | Playwright + axe against the built apps |
| `pnpm test:unit` | Node unit tests |

## Workflow

- Branch from `development` and open the PR into `development`; never merge without Marcel's yes ([git workflow](docs/infrastructure.md#git-workflow)).
- Update every doc the change makes outdated in the same PR, and fill in the PR template checklist.
