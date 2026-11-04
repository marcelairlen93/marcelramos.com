# marcelramos.com

Portfolio (`apps/site`) and blog (`apps/blog`) of Marcel Ramos: Astro, static output, plain CSS with tokens, vanilla TypeScript. Shared code in `packages/` (`config`, `content`, `ui`). Build plan and decisions: [docs/README.md](docs/README.md).

## Before writing UI

Read [docs/frontend-guidelines.md](docs/frontend-guidelines.md) and the spec in [docs/design-system/components.md](docs/design-system/components.md). Before coding any new page, component or feature, write the [preparation assessment](docs/frontend-guidelines.md#before-coding-preparation-assessment) (semantic HTML, accessibility, componentization, SEO) in the plan and the PR. In short:

- Semantic HTML; `div`/`span` only when no element fits.
- WCAG 2.2 AA: keyboard, focus, accessible names, reduced motion, works without JS.
- Reuse `packages/ui` and `packages/config` first; on the second copy of anything, extract a component with variants.
- Simplest code that works: tokens only, no speculative props, no dead code.
- SEO: title, description, canonical or `noindex`, links in canonical form (trailing slash), OG image alt, JSON-LD.

Product facts (audiences, positioning, public wording such as "6+ years" and the location line, evidence that exists) are in [PRODUCT.md](PRODUCT.md); never invent claims beyond it. The design system in `docs/design-system/` (indexed by [DESIGN.md](DESIGN.md)) wins over any design skill. It describes the "Paper" direction (specced 2026-11-02); the code is restyled to it in build step 4b, so follow the spec, not the old styles in `packages/ui`. Check with Marcel before adding visual patterns the spec doesn't cover. Use `/new-component` for components, Impeccable (`/impeccable critique`, `audit`, `polish`) to review and refine, and Taste or frontend-design only for new visual directions that the specs don't cover yet. Before a UI PR, run the `design-system-reviewer` agent.

## Claude Code setup

Shared in the repo ([details](docs/infrastructure.md#claude-code)): `.mcp.json` (Astro docs MCP), `.claude/settings.json` hooks (ask before editing `content/` or `pnpm-lock.yaml`; Prettier after each edit), skills `/content-pr` and `/new-component`, agent `design-system-reviewer`.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm check` | Type check (`astro check`) |
| `pnpm lint` | ESLint, including `jsx-a11y` |
| `pnpm format:check` | Prettier |
| `pnpm build` | Build every app |
| `pnpm build:fixtures` | Build `site` and `blog` from the fake test posts, for `pnpm test` |
| `pnpm test` | Playwright + axe against the built apps |
| `pnpm test:unit` | Node unit tests |

## Workflow

- Branch from `development` and open the PR into `development`; never merge without Marcel's yes ([git workflow](docs/infrastructure.md#git-workflow)).
- Update every doc the change makes outdated in the same PR, and fill in the PR template checklist.
