# marcelramos.com

Personal portfolio and blog of **Marcel Ramos**, frontend engineer.

- **Portfolio:** [marcelramos.com](https://marcelramos.com): about, experience, selected work, project archive, contact
- **Blog:** [blog.marcelramos.com](https://blog.marcelramos.com): writing, tags, RSS

## Status

**Building the structure (phase 1).** The "new site in progress" page (`apps/wip`) is live on `marcelramos.com`. The site and blog are being built on the `development` branch with placeholder content, fed by the Obsidian vault pipeline; real content is phase 2. Progress: [build plan](docs/README.md#build-plan). The [docs](docs/README.md) describe what will be built, and the mockups are on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb):

| Canvas page | Contents |
| --- | --- |
| Portfolio Mockup | Home (desktop + mobile), archive, blog home, blog post, 404, logo concepts, Open Graph image |
| Design System | Colors, typography, spacing/layout/motion, components |
| WIP | "New site in progress" page for the first test deploy |

### Roadmap

1. ✅ Deploy the WIP page to test hosting, DNS and HTTPS.
2. ✅ CI/CD, `development` branch with a stable preview, shared packages.
3. Phase 1: content schemas, vault sync rules, then the portfolio and the blog structure ([build plan](docs/README.md#build-plan)).
4. Phase 2: real content written in the vault and synced.
5. Polish (intro loader, hero background, OG images, Lighthouse and accessibility), then launch.

## Development

Needs Node 24 (`nvm use 24`) and pnpm via Corepack (`corepack enable pnpm`).

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies and the Lefthook pre-commit hook |
| `pnpm dev` | Run every app's dev server (`wip` on port 4320, `site` on 4321) |
| `pnpm build` | Build every app to its `dist/` |
| `pnpm check` / `pnpm lint` / `pnpm format:check` | Type check, lint, check formatting |
| `pnpm test` | Playwright + axe against every built app |
| `pnpm test:unit` | Node unit tests: content files against the schemas, helpers, vault sync against fixture vaults |
| `LHCI_APP=site pnpm exec lhci autorun` | Lighthouse CI on one built app |
| `pnpm content:sync` | Copy published notes from the Obsidian vault (`../knowledge-base`) into `content/` |
| `pnpm --filter wip icons` | Regenerate the favicon.ico and PNG icons from the logo |

Every change (features, docs, CI, tooling) branches from `development` and opens a PR into it, with its docs updated in the same PR; every PR gets CI and a preview, every push to `development` updates the stable `development` preview, and `development` reaches `main` (production) only when Marcel decides. History stays linear (rebase, then squash). See [docs/infrastructure.md](docs/infrastructure.md#git-workflow).

## Design

- **Style:** neutral gray surfaces, one amber accent, large light type ("Graphite & Amber"), dark and light themes.
- **Type:** Geist Sans + Geist Mono.
- **Structure:** top bar nav, side contact rails, numbered sections, numbered featured-project blocks.

Details: [docs/design-system](docs/design-system/README.md).

## Planned stack

| Concern | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build), fully static output |
| Language | TypeScript (strict) |
| Content | Markdown/MDX in content collections, validated with Zod |
| Styling | Plain CSS with design tokens, scoped component styles |
| Client JS | Small vanilla TypeScript scripts, no UI framework |
| Repo | pnpm workspace: two Astro apps (`apps/site`, `apps/blog`) + shared `packages/` (`config`, `ui`, `content`) and `content/` (synced from the Obsidian vault) |
| Quality | ESLint, Prettier, `astro check`, Playwright + axe, Lighthouse CI |
| Hosting | Cloudflare Workers (static assets), deployed by GitHub Actions with Wrangler |
| Runtime / tooling | Node 24 LTS, pnpm (no task runner), Lefthook, Renovate |

Details: [docs/technology.md](docs/technology.md) and [docs/infrastructure.md](docs/infrastructure.md).

## Documentation

| Document | What it covers |
| --- | --- |
| [docs/README.md](docs/README.md) | Index and decisions made so far |
| [docs/frontend-guidelines.md](docs/frontend-guidelines.md) | Rules for UI code: semantic HTML, accessibility, reuse, simplicity |
| [docs/content-structure.md](docs/content-structure.md) | Sitemap, home sections, content schemas |
| [docs/features.md](docs/features.md) | Features with acceptance criteria |
| [docs/technology.md](docs/technology.md) | Stack, monorepo, hero background, tooling |
| [docs/infrastructure.md](docs/infrastructure.md) | Hosting, CI/CD, previews, repo settings, Renovate, license |
| [docs/design-system/](docs/design-system/README.md) | Colors, typography, layout, motion, components, logo |
| [docs/references/](docs/references/portfolio-references.md) | Teardowns of reference sites |
| [docs/open-questions.md](docs/open-questions.md) | Decisions still pending |

## License

Code is [MIT](LICENSE). Content (posts, bio, photos, résumé) is © Marcel Ramos, all rights reserved.

## Credits

Design inspired by [Hamish Williams](https://hamishw.com) (visual style) and [Brittany Chiang](https://brittanychiang.com) (structure and motion). The site is built from scratch, not forked, and credits both in the footer.
