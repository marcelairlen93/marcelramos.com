# marcelramos.com

Personal portfolio and blog of **Marcel Ramos**, frontend engineer.

- **Portfolio:** [marcelramos.com](https://marcelramos.com): about, experience, selected work, project archive, contact
- **Blog:** [blog.marcelramos.com](https://blog.marcelramos.com): writing, tags, RSS

## Status

**Base infrastructure in place.** The workspace, CI/CD and the "new site in progress" page (`apps/wip`, built from the canvas WIP design) exist; the real pages are next. The [docs](docs/README.md) describe what will be built, and the mockups are on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb):

| Canvas page | Contents |
| --- | --- |
| Portfolio Mockup | Home (desktop + mobile), archive, blog home, blog post, 404, logo concepts, Open Graph image |
| Design System | Colors, typography, spacing/layout/motion, components |
| WIP | "New site in progress" page for the first test deploy |

### Roadmap

1. Deploy the WIP page to test hosting, DNS and HTTPS.
2. Scaffold the monorepo and shared design system.
3. Build the portfolio home, then the archive and 404.
4. Build the blog on its subdomain.
5. Polish: intro loader, hero background, OG images, Lighthouse and accessibility checks.

## Development

Needs Node 24 (`nvm use 24`) and pnpm via Corepack (`corepack enable pnpm`).

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies and the Lefthook pre-commit hook |
| `pnpm dev` | Run every app's dev server (`wip` on port 4320) |
| `pnpm build` | Build every app to its `dist/` |
| `pnpm check` / `pnpm lint` / `pnpm format:check` | Type check, lint, check formatting |
| `pnpm test` | Playwright + axe against every built app |
| `LHCI_APP=wip pnpm exec lhci autorun` | Lighthouse CI on one built app |
| `pnpm content:sync` | Copy published notes from the Obsidian vault (`../knowledge-base`) into `content/` |
| `pnpm --filter wip icons` | Regenerate the favicon.ico and PNG icons from the logo |

Pushing a branch and opening a PR runs CI and deploys a preview; merging to `main` deploys production. See [docs/infrastructure.md](docs/infrastructure.md#cicd-github-actions).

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
| Repo | pnpm workspace: two Astro apps (`apps/site`, `apps/blog`) + shared `packages/` and `content/` |
| Quality | ESLint, Prettier, `astro check`, Playwright + axe, Lighthouse CI |
| Hosting | Cloudflare Workers (static assets), deployed by GitHub Actions with Wrangler |
| Runtime / tooling | Node 24 LTS, pnpm (no task runner), Lefthook, Renovate |

Details: [docs/technology.md](docs/technology.md) and [docs/infrastructure.md](docs/infrastructure.md).

## Documentation

| Document | What it covers |
| --- | --- |
| [docs/README.md](docs/README.md) | Index and decisions made so far |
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
