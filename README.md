# marcelramos.com

[![CI](https://github.com/marcelairlen93/marcelramos.com/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/marcelairlen93/marcelramos.com/actions/workflows/ci.yml?query=branch%3Amain)

Personal portfolio and blog of **Marcel Ramos**, Senior Frontend Engineer.

- **Portfolio:** [marcelramos.com](https://marcelramos.com): impact, experience, stack, project archive, contact
- **Blog:** blog.marcelramos.com, from its first post: writing, tags, RSS

## Status

**Launched on 2026-12-05.** The portfolio (`apps/site`) is live on `marcelramos.com`, with real content from the Obsidian vault pipeline. The blog is built on the `development` branch and goes live with its first post. Progress: [build plan](docs/README.md#build-plan). The [docs](docs/README.md) describe how both sites are built. The mockups are on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD): page "Round 5 · Critique fixes" is the current design (home desktop and mobile, blog post, archive, blog index, 404, mobile menu, interaction states). The original [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb) still holds the WIP page design and the logo concepts.

### Roadmap

1. ✅ Deploy the WIP page to test hosting, DNS and HTTPS.
2. ✅ CI/CD, `development` branch with a stable preview, shared packages.
3. ✅ Phase 1: content schemas, vault sync rules, then the portfolio and the blog structure ([build plan](docs/README.md#build-plan)).
4. ✅ Phase 2: real content written in the vault and synced.
5. ✅ Polish (OG images, Lighthouse and accessibility), then launch (2026-12-05).
6. The blog, with its first post.

## Development

Needs Node 24 (`nvm use 24`) and pnpm via Corepack (`corepack enable pnpm`).

| Command | What it does |
| --- | --- |
| `pnpm install` | Install dependencies and the Lefthook pre-commit hook |
| `pnpm dev` | Run every app's dev server (`wip` on port 4320, `site` on 4321, `blog` on 4322) |
| `pnpm build` | Build every app to its `dist/` |
| `pnpm build:fixtures` | Build `site` and `blog` again from the fake posts in `tests/fixtures/posts/` into `dist-fixtures/`, for the `site-posts` and `blog-posts` tests (never deployed) |
| `pnpm check` / `pnpm lint` / `pnpm format:check` | Type check, lint, check formatting |
| `pnpm test` | Playwright + axe against every built app, and against `dist-fixtures/` when built |
| `pnpm test:unit` | Node unit tests: content files against the schemas, helpers, vault sync against fixture vaults |
| `LHCI_APP=site pnpm exec lhci autorun` | Lighthouse CI on one built app (`LHCI_DIST=dist-fixtures` for the fixture build) |
| `pnpm content:sync` | Copy published notes from the Obsidian vault (`../knowledge-base`) into `content/` |
| `pnpm --filter wip icons` | Regenerate the favicon.ico and PNG icons from the logo (copy them to `apps/site/public/` and `apps/blog/public/` too) |

Every change (features, docs, CI, tooling) branches from `development` and opens a PR into it, with its docs updated in the same PR; every PR gets CI and a preview (except Renovate PRs, which get CI only), every push to `development` updates the stable `development` preview, and `development` reaches `main` (production) only when Marcel decides. History stays linear (squash merges; branches are rebased only when they conflict). See [docs/infrastructure.md](docs/infrastructure.md#git-workflow).

## Design

- **Style:** "Paper": light gray ground, white surfaces, one burnt-amber accent, a warm cream contact card, hairline rules and mono labels. Light only.
- **Type:** Bricolage Grotesque (display), Hanken Grotesk (text), JetBrains Mono (data and code).
- **Structure:** one shared top bar on both sites, ruled impact cells, an experience timeline, a stack × employer table, the "Write to me. I answer." card on every page.

Details: [docs/design-system](docs/design-system/README.md).

## Stack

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
| [docs/technology.md](docs/technology.md) | Stack, monorepo, tooling |
| [docs/infrastructure.md](docs/infrastructure.md) | Hosting, CI/CD, previews, repo settings, Renovate, license |
| [docs/design-system/](docs/design-system/README.md) | Colors, typography, layout, motion, components, logo |
| [docs/references/](docs/references/portfolio-references.md) | Teardowns of reference sites |
| [docs/open-questions.md](docs/open-questions.md) | Decisions still pending |

## Contributing and security

This is a personal site, so it isn't looking for feature contributions, but bug reports are welcome: broken links, typos, accessibility problems. See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues privately, as [SECURITY.md](SECURITY.md) describes.

## License

Code is [MIT](LICENSE). Content (posts, bio, photos, résumé) is © Marcel Ramos, all rights reserved.

## Credits

The current design ("Paper", 2026-11-02) is our own. An earlier direction was inspired by [Hamish Williams](https://hamishw.com) and [Brittany Chiang](https://brittanychiang.com); their teardowns stay in [docs/references](docs/references/). The site is built from scratch, not forked.
