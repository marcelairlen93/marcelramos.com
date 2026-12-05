# Technology

## Summary

| Concern | Choice | Notes |
| --- | --- | --- |
| Framework | **Astro** (latest stable at setup time) | `output: 'static'`; no SSR adapter needed |
| Language | TypeScript (`strict`) | |
| Content | Astro Content Collections (Content Layer, `glob` loader) + Zod | See [content-structure.md](content-structure.md) |
| Long-form | `@astrojs/mdx` | Blog posts. The portfolio loads it too, so `.mdx` posts appear in its posts collection (the glob loader skips them otherwise) |
| Markdown processor | Sätteri (Astro 7's default), configured in the blog through `@astrojs/markdown-satteri` | Plugins are Sätteri mdast/hast plugins, not remark/rehype: the blog's reading time is one (`apps/blog/src/utils/reading-time.ts`) |
| Styling | Plain CSS: global tokens + Astro scoped `<style>` | See [Styling](#styling) |
| Client JS | Vanilla TypeScript in Astro `<script>` tags | No UI framework, no islands needed |
| Images | `astro:assets` (`<Image>`, `<Picture>`) | AVIF/WebP, responsive, build-time |
| Fonts | Fontsource (`@fontsource-variable/bricolage-grotesque`, `…/hanken-grotesk`, `…/jetbrains-mono`) | Self-hosted. Served as trimmed copies (weight axes cut to the weights used) from `packages/ui/assets/fonts/`, made by `scripts/trim-fonts.py` ([typography.md](design-system/typography.md#loading), 2026-11-06). Paper fonts since 2026-11-02, loaded by `packages/ui/styles/global.css` since step 4b.1 (Bricolage with its `opsz` axis). Since step 4.2 through `packages/ui/styles/fonts.css`: the packages' Latin and Latin Extended `@font-face` rules only, which keeps the inlined CSS (and the home HTML) inside the first network round trip |
| Syntax highlighting | Shiki (built into Astro) with one dark theme built from the code tokens | Code blocks stay dark on the light page. The theme (`apps/blog/src/utils/code-block.ts`) colors tokens with the `--color-code-*` custom properties, so no hex values are copied; a transformer wraps each block in a `<figure>` with the caption row |
| SEO | `@astrojs/sitemap`, the shared `BaseHead` (meta, canonical or `noindex`, Open Graph, Twitter card), JSON-LD from `packages/content/json-ld.ts` | What each page sends (canonical or `noindex`, Open Graph, the JSON-LD `@graph` with one shared `Person` `@id`) is in [features.md](features.md#seo-and-sharing--p0) |
| RSS | `@astrojs/rss` | |
| OG images | Satori (layout to SVG, text as paths) + sharp (SVG to PNG) in build-time endpoints, through `packages/ui/og/og-image.ts` | Since step 5.4. sharp instead of resvg: resvg's native binary doesn't bundle through Vite, and sharp is already in every app. Satori reads WOFF, not WOFF2 or variable fonts, so the image uses the static `@fontsource/bricolage-grotesque` (700) and `@fontsource/jetbrains-mono` (400) files; colors are read from `tokens.css` |
| Package manager | pnpm, pinned via `packageManager` | No task runner: plain `pnpm -r` / `--filter` |
| Node | **24 (Active LTS)**, pinned in `.nvmrc`, `engines` and CI | |
| Lint/format | ESLint (`eslint-plugin-astro`, `jsx-a11y`), Prettier (`prettier-plugin-astro`) | |
| Type check | `astro check` | |
| Tests | Playwright (smoke + keyboard flows) with `@axe-core/playwright` | |
| Performance budget | Lighthouse CI | See targets below |
| Repo layout | **pnpm workspace monorepo**: two Astro apps + shared packages | See [Two sites, one repo](#two-sites-one-repo) |
| Project previews | None for now: the home has no Projects section, and the `cover` fields were dropped (2026-11-04). If a highlight comes back, static screenshots (AVIF/WebP via `astro:assets`), no 3D | |
| Hosting | **Cloudflare Workers** (static assets), one Worker per app, deployed with Wrangler | See [infrastructure.md](infrastructure.md) |
| CI/CD | GitHub Actions: format → lint → check → build → test → Lighthouse, then PR previews / production deploy | See [infrastructure.md](infrastructure.md#cicd-github-actions) |
| Analytics | Cloudflare Web Analytics | Cookieless |

Exact package versions are chosen when the project is scaffolded and checked against current Astro docs.

## Why these choices

- **Astro static output**: the whole site is content; shipping zero JS by default fits a portfolio, and content collections give typed Markdown.
- **No React/Vue**: the interactive parts (mobile menu, email copy, TOC highlight, copy-code) are small; vanilla scripts keep the JS budget well under 10 KB.
- **Plain CSS over Tailwind**: the design is token-driven, with ruled grids, stretched-link rows and state styles that are clearer in CSS. Scoped styles in `.astro` files give component isolation. (Tailwind v4 is a valid alternative if preferred; see open questions.)
- **No animation libraries**: Paper only animates color, background and border on hover and focus ([motion.md](design-system/motion.md)).

## Two sites, one repo

The blog lives at `blog.marcelramos.com` (decided 2026-10-28). Both sites are separate Astro builds in one pnpm workspace, so they share tokens, components and content but deploy independently.

| Concern | Approach |
| --- | --- |
| Shared UI | `packages/ui`: tokens, reset, global and prose CSS, SiteHeader, Brand, NameRole, Button, EmailCopy, ContactCard, Footer, NotFound, PostListItem, MobileMenu, Icon, Logo, SkipLink and the SEO head (BaseHead). TagChip comes with step 5 ([components.md](design-system/components.md#inventory)). Imported as Astro components by both apps and the WIP page |
| Shared content | Repo-level `content/`, filled from the Obsidian vault by `pnpm content:sync`. Schemas live once in `packages/content`; each app's `content.config.ts` points a `glob` loader at the folders it needs (`../../content/jobs`, …; posts through `postsDir`, which the tests point at `tests/fixtures/posts/`) |
| Cross-site links | Built from `site.url` / `site.blogUrl` in `packages/config`, never hard-coded |
| Theme | Light only since 2026-11-02, so there is no preference to share. The current theme cookie and toggle are removed when `packages/ui` moves to Paper |
| Deploys | Two Cloudflare Workers (`marcelramos-site`, `marcelramos-blog`) deployed from the same repo by GitHub Actions; a path filter picks the affected apps. A change in `content/`, `packages/` or root config rebuilds both. See [infrastructure.md](infrastructure.md#hosting) |
| Redirect | `marcelramos.com/blog/*` → `blog.marcelramos.com/:splat` (301), set in the host's redirects file, from the blog launch (L.8); removed until then ([L.5c](README.md#launch-breakdown)) |
| Local dev | `pnpm dev` runs both apps (site on 4321, blog on 4322, WIP on 4320); `siteUrls(import.meta.env.DEV)` from `packages/config` returns the localhost URLs in dev |
| SEO trade-off | Search engines treat a subdomain partly as a separate site, so blog posts give less authority to the main domain than `/blog` would. Accepted; mitigated with cross-links, shared `author` JSON-LD and both sitemaps in Search Console |

## Third-party UI effects (Aceternity UI)

[Aceternity UI](https://ui.aceternity.com/) was marked as a possible source of effects (spotlight, beams, text reveal, cards…), depending on the final design. Its components are copy-paste **React + Tailwind CSS + Motion (Framer Motion)** code, so they don't drop straight into our plain-CSS, no-framework setup.

**Decided 2026-10-30: rebuild in vanilla CSS/JS.** Aceternity is a visual reference only; no React islands and no Tailwind.

| Option | Cost | Status |
| --- | --- | --- |
| **Rebuild the chosen effect in vanilla CSS/JS** (using the Aceternity source as a reference) | Our time; ~0–3 KB per effect | **Chosen.** Most effects are gradients, masks and transforms |
| Astro **React island** (`@astrojs/react`, `client:visible`) for that one component | ~45–60 KB gzipped (React + Motion) on the pages that use it; adds Tailwind to the build | Rejected |
| Switch the project to React + Tailwind | Breaks the < 10 KB JS budget; changes the styling decision | Rejected |

Check each component's license (Aceternity has free and paid "Pro" components) before porting its logic.

## Project structure (planned)

```
.
├── docs/                          # this documentation
├── content/                       # shared Markdown content, synced from the vault
│   ├── jobs/
│   ├── projects/                  # + images/ (embedded images)
│   ├── posts/
│   └── site/                      # hero.md, contact.md, and about.md, experience.md, stack.md, writing.md (home sections), blog.md (blog index note)
├── packages/
│   ├── config/                    # site.ts: names, URLs, socials, nav, stack (erasable TS, also imported by scripts/); headers.ts: the shared `_headers` integration
│   ├── content/                   # schemas.ts, helpers.ts, required.ts: shared by both apps' content.config.ts and scripts/; json-ld.ts (schema.org data)
│   └── ui/
│       ├── assets/                # me.webp: the portrait (hero, post byline), 800×800 from the vault's portrait; fonts/: the trimmed web fonts
│       ├── components/            # PageShell (page frame of both sites), BaseHead, SiteHeader, Brand, NameRole, SkipLink, Footer, ContactCard, Button, EmailCopy, NotFound, MobileMenu, Icon, Logo, PostListItem, PostList, TagChip, TextLink
│       ├── logo.ts                # the logo's path data, shared by Logo, NotFound, the OG image and the icon script
│       ├── og/                    # og-image.ts: the Open Graph image renderer (Satori + sharp); size.ts: its 1200×630 size
│       └── styles/                # tokens.css, reset.css, global.css, prose.css
├── apps/
│   ├── wip/                       # temporary "new site in progress" page, built from packages/ui + config (removed at launch)
│   ├── site/                      # marcelramos.com
│   │   ├── public/                # favicon.svg, resume.pdf (_redirects from L.8)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── sections/      # Hero, Impact, About, Experience, Stack, Writing
│   │   │   │   └── ui/            # SplitSection (two-column home section; ArchiveTable later)
│   │   │   ├── content.config.ts
│   │   │   ├── layouts/BaseLayout.astro  # PageShell + the contact copy
│   │   │   ├── pages/             # index, archive, 404, og/default.png.ts
│   │   │   ├── scripts/           # planned; EmailCopy's script lives in its component
│   │   │   ├── utils/             # links.ts: blog post URLs; section-copy.ts: a home section's copy from content/site/
│   │   ├── astro.config.mjs
│   │   └── wrangler.jsonc         # Worker name, assets dir, custom domain
│   └── blog/                      # blog.marcelramos.com (since step 5.1)
│       ├── public/                # favicons, robots.txt
│       ├── src/
│       │   ├── components/        # FeaturedPost, TagFilter, RssLine, Avatar, AuthorBox, PostNav, PostToc, CodeCopy
│       │   ├── content.config.ts  # posts, site (contact card copy)
│       │   ├── layouts/           # BaseLayout (PageShell), PostLayout
│       │   ├── pages/             # index, [slug], tags/[tag], 404, rss.xml.ts, og/[slug].png.ts
│       │   └── utils/             # posts.ts (published posts, reading time, tags), reading-time.ts and heading-anchors.ts (Sätteri plugins), code-block.ts (Shiki theme and transformer)
│       ├── astro.config.mjs
│       └── wrangler.jsonc
├── .claude/                       # Claude Code: hooks, skills, agents (see infrastructure.md#claude-code)
├── .github/workflows/             # ci.yml, pr-title.yml
├── scripts/                       # sync-vault.mjs (pnpm content:sync), build-fixtures.mjs (pnpm build:fixtures), trim-fonts.py (the trimmed web fonts; Python 3 + fontTools, setup in its docstring)
├── tests/                         # Playwright per app (<app>/), budgets.ts (JS budget), <app>-posts/ against the fake posts, Node unit tests (unit/), fixture vaults and posts (fixtures/)
├── pnpm-workspace.yaml
├── package.json
├── lefthook.yml, renovate.json, lighthouserc.cjs
├── CLAUDE.md, DESIGN.md, PRODUCT.md, .mcp.json
├── .nvmrc, .editorconfig, .gitattributes
└── LICENSE                        # MIT (code only; content reserved)
```

## Styling

- `tokens.css` defines every token from [design-system/](design-system/README.md) on `:root`. Paper has one (light) theme, so there are no theme overrides.
- Components use only tokens.
- Markup, accessibility and reuse rules for components: [frontend-guidelines.md](frontend-guidelines.md).
- Global styles: reset, body, `::selection`, scrollbar, `color-scheme: light`, `accent-color`, focus-visible ring, skip link, `.visually-hidden` and `.visually-hidden-sm`.
- No CSS-in-JS.

## Client scripts

| Script | Size target | Responsibility |
| --- | --- | --- |
| `menu` | < 1.5 KB | Mobile menu: open/close, focus trap, `inert`, Esc |
| `email-copy` | < 0.5 KB | Copy the address, "Copied" state, status announcement; hides the button without clipboard access |
| `toc` (blog) | < 0.5 KB | Mark the current section in the post TOC |
| `copy-code` (blog) | < 0.5 KB | Copy a code block |

Paper has no theme script, loader, reveal, tabs, show-more or hero background (dropped 2026-11-02). The client scripts today are EmailCopy, the NotFound path line, since step 4.4 the mobile menu (~0.6 KB gzipped) and, since step 5.3, the blog's `toc` and `copy-code` (in `PostToc.astro` and `CodeCopy.astro`).

## Quality targets

| Metric | Target |
| --- | --- |
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 95 / 100 / 100 / 100 (mobile). The 404s skip the SEO budget: they are `noindex` on purpose, which Lighthouse scores as a failure (`lighthouserc.cjs`) |
| LCP (4G, mid-range phone) | ≤ 2.0 s (raised from 1.8 s on 2026-11-02 to keep Bricolage's optical sizes; the CSS is inlined to start the font downloads early) |
| CLS | < 0.05 |
| Total JS on home | < 5 KB gzipped, first-party only: the Cloudflare Web Analytics beacon, injected at the edge, is not counted ([infrastructure.md](infrastructure.md#analytics)). Checked on both homes by `tests/<app>/budgets.spec.ts`: every script, inline or external, gzipped together (Lighthouse doesn't count the inline scripts Astro writes into the HTML) |
| Total home page weight | < 500 KB first load. Lighthouse `total-byte-weight` in `lighthouserc.cjs`, on every page, not just the home |
| axe violations | 0 |
| Works without JS | All content readable and navigable |

## Browser support

Last 2 versions of evergreen browsers and Safari ≥ 16. Progressive enhancement for `backdrop-filter`, View Transitions, `inert`.
