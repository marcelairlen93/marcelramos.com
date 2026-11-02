# Technology

## Summary

| Concern | Choice | Notes |
| --- | --- | --- |
| Framework | **Astro** (latest stable at setup time) | `output: 'static'`; no SSR adapter needed |
| Language | TypeScript (`strict`) | |
| Content | Astro Content Collections (Content Layer, `glob` loader) + Zod | See [content-structure.md](content-structure.md) |
| Long-form | `@astrojs/mdx` | Blog posts. The portfolio loads it too, so `.mdx` posts appear in its posts collection (the glob loader skips them otherwise) |
| Styling | Plain CSS: global tokens + Astro scoped `<style>` | See [Styling](#styling) |
| Client JS | Vanilla TypeScript in Astro `<script>` tags | No UI framework, no islands needed |
| Images | `astro:assets` (`<Image>`, `<Picture>`) | AVIF/WebP, responsive, build-time |
| Fonts | Fontsource (`@fontsource-variable/geist`, `…/geist-mono`) | Self-hosted |
| Syntax highlighting | Shiki (built into Astro) with dual light/dark themes | |
| SEO | `@astrojs/sitemap`, custom `<SEO>` head component, JSON-LD `Person` | |
| RSS | `@astrojs/rss` | |
| OG images | Build-time generation with Satori + resvg (e.g. `astro-og-canvas` or a custom endpoint) | Pick at setup |
| Package manager | pnpm, pinned via `packageManager` | No task runner: plain `pnpm -r` / `--filter` |
| Node | **24 (Active LTS)**, pinned in `.nvmrc`, `engines` and CI | |
| Lint/format | ESLint (`eslint-plugin-astro`, `jsx-a11y`), Prettier (`prettier-plugin-astro`) | |
| Type check | `astro check` | |
| Tests | Playwright (smoke + keyboard flows) with `@axe-core/playwright` | |
| Performance budget | Lighthouse CI | See targets below |
| Repo layout | **pnpm workspace monorepo**: two Astro apps + shared packages | See [Two sites, one repo](#two-sites-one-repo) |
| Hero background | Level to choose by prototype: CSS (L1) or raw WebGL shader (L2); OGL only if needed | See [Hero background](#hero-background) |
| Project previews | Static device-frame images (AVIF/WebP via `astro:assets`) + CSS 3D tilt; no 3D models | |
| Hosting | **Cloudflare Workers** (static assets), one Worker per app, deployed with Wrangler | See [infrastructure.md](infrastructure.md) |
| CI/CD | GitHub Actions: format → lint → check → build → test → Lighthouse, then PR previews / production deploy | See [infrastructure.md](infrastructure.md#cicd-github-actions) |
| Analytics | Cloudflare Web Analytics | Cookieless |

Exact package versions are chosen when the project is scaffolded and checked against current Astro docs.

## Why these choices

- **Astro static output**: the whole site is content; shipping zero JS by default fits a portfolio, and content collections give typed Markdown.
- **No React/Vue**: the interactive parts (tabs, menu, toggle, loader, reveal, show-more) are small; vanilla scripts keep the JS budget under 10 KB.
- **Plain CSS over Tailwind**: the design is token-driven with many pseudo-element effects (counters, duotone overlays, offset borders) that are clearer in CSS. Scoped styles in `.astro` files give component isolation. (Tailwind v4 is a valid alternative if preferred; see open questions.)
- **No animation libraries**: CSS transitions, `IntersectionObserver` and the Web Animations API replace ScrollReveal and anime.js.

## Two sites, one repo

The blog lives at `blog.marcelramos.com` (decided 2026-10-28). Both sites are separate Astro builds in one pnpm workspace, so they share tokens, components and content but deploy independently.

| Concern | Approach |
| --- | --- |
| Shared UI | `packages/ui`: tokens, reset, global CSS, Header, Footer, Button, Icon, SocialLinks, ThemeToggle, Logo, HeroText, PostListItem, Tag, SEO head. Imported as Astro components by both apps and the WIP page |
| Shared content | Repo-level `content/`, filled from the Obsidian vault by `pnpm content:sync`. Schemas live once in `packages/content`; each app's `content.config.ts` points a `glob` loader at the folders it needs (`../../content/posts`, …) |
| Cross-site links | Built from `site.url` / `site.blogUrl` in `packages/config`, never hard-coded |
| Theme preference | Stored in a cookie with `Domain=.marcelramos.com` (plus `localStorage` as a fallback) so the choice carries across subdomains; read by the inline head script on both sites |
| Deploys | Two Cloudflare Workers (`marcelramos-site`, `marcelramos-blog`) deployed from the same repo by GitHub Actions; a path filter picks the affected apps. A change in `content/`, `packages/` or root config rebuilds both. See [infrastructure.md](infrastructure.md#hosting) |
| Redirect | `marcelramos.com/blog/*` → `blog.marcelramos.com/:splat` (301), set in the host's redirects file |
| Local dev | `pnpm dev` runs both apps (site on 4321, blog on 4322, WIP on 4320); `siteUrls(import.meta.env.DEV)` from `packages/config` returns the localhost URLs in dev |
| SEO trade-off | Search engines treat a subdomain partly as a separate site, so blog posts give less authority to the main domain than `/blog` would. Accepted; mitigated with cross-links, shared `author` JSON-LD and both sitemaps in Search Console |

## Hero background

Inspired by [Hamish Williams](references/hamish-williams.md), who uses Three.js (~150 KB+ gzipped). Marcel isn't sure about heavy 3D, so the weight is chosen by prototype ([levels L0–L3](references/hero-and-header-inspiration.md#background-weight-options)):

- **L0** (always present as fallback): CSS gradients + inline SVG noise.
- **L1**: CSS keyframes on blurred blobs + a tiny pointer spring script (~1 KB).
- **L2**: a single full-screen **fragment shader** on a `<canvas>` with raw WebGL (~4–6 KB). The pointer position is passed as a uniform and eased with a small spring in JS.
- **L3** (only if needed): [OGL](https://github.com/oframe/ogl) (~20 KB) for a real 3D mesh with lighting. Three.js is not planned.
- Low-power heuristics for L2/L3: fall back to L1 when `navigator.hardwareConcurrency <= 4`, `deviceMemory <= 4`, `saveData` is on, or the first second renders under ~45 fps.
- Loaded as a separate module after first paint; never blocks LCP.
- `IntersectionObserver` stops the render loop when the hero is out of view; `visibilitychange` stops it when the tab is hidden.
- Reduced motion: draw one frame, no loop, no pointer tracking. No WebGL: keep the static CSS fallback.
- Device pixel ratio capped at 2; lower resolution on small screens.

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
├── content/                       # shared Markdown content (placeholders until phase 2)
│   ├── jobs/
│   ├── projects/                  # + images/ (covers)
│   ├── posts/
│   └── site/                      # hero.md, about.md, contact.md
├── packages/
│   ├── config/                    # site.ts: names, URLs, socials, nav, stack (erasable TS, also imported by scripts/)
│   ├── content/                   # schemas.ts, helpers.ts, required.ts: shared by both apps' content.config.ts and scripts/
│   └── ui/
│       ├── components/            # BaseHead, Header, Footer, Button, Icon, SocialLinks, Logo, ThemeToggle, SkipLink, HeroField, HeroText, PostListItem, Tag
│       └── styles/                # tokens.css, reset.css, global.css, prose.css
├── apps/
│   ├── wip/                       # temporary "new site in progress" page, built from packages/ui + config (removed at launch)
│   ├── site/                      # marcelramos.com
│   │   ├── public/                # favicon.svg, resume.pdf, _redirects, _headers
│   │   ├── src/
│   │   │   ├── assets/            # me.webp (placeholder photo until phase 2)
│   │   │   ├── components/
│   │   │   │   ├── layout/        # SideRail, Loader, SkipLink, MobileMenu
│   │   │   │   ├── sections/      # Hero, About, Experience, Work, Projects, Writing, Contact
│   │   │   │   └── ui/            # SectionHeading, FeaturedProject, ProjectCard, ProjectLinks, TechList, StacksMarquee
│   │   │   ├── hero/              # shader.frag, hero-background.ts
│   │   │   ├── content.config.ts
│   │   │   ├── layouts/BaseLayout.astro
│   │   │   ├── pages/             # index, archive, 404, og/[...route].ts
│   │   │   ├── scripts/           # nav.ts, tabs.ts, reveal.ts, loader.ts, show-more.ts
│   │   │   ├── utils/             # links.ts: blog post and project URLs
│   │   ├── astro.config.mjs
│   │   └── wrangler.jsonc         # Worker name, assets dir, custom domain
│   └── blog/                      # blog.marcelramos.com
│       ├── src/
│       │   ├── content.config.ts
│       │   ├── layouts/PostLayout.astro
│       │   ├── pages/             # index, [...slug], tags/[tag], rss.xml.ts, 404, og/[...route].ts
│       │   └── utils/             # reading time
│       ├── astro.config.mjs
│       └── wrangler.jsonc
├── .claude/                       # Claude Code: hooks, skills, agents (see infrastructure.md#claude-code)
├── .github/workflows/             # ci.yml, pr-title.yml
├── scripts/                       # sync-vault.mjs (pnpm content:sync)
├── tests/                         # Playwright per app (<app>/), Node unit tests (unit/), fixture vaults (fixtures/)
├── pnpm-workspace.yaml
├── package.json
├── lefthook.yml, renovate.json, lighthouserc.cjs
├── CLAUDE.md, DESIGN.md, PRODUCT.md, .mcp.json
├── .nvmrc, .editorconfig, .gitattributes
└── LICENSE                        # MIT (code only; content reserved)
```

## Styling

- `tokens.css` defines every token from [design-system/](design-system/README.md) on `:root` (dark defaults) and overrides under `[data-theme="light"]`, plus `@media (prefers-color-scheme: light) { :root:not([data-theme]) { … } }` for the system default.
- Components use only tokens.
- Markup, accessibility and reuse rules for components: [frontend-guidelines.md](frontend-guidelines.md).
- Global styles: reset, body, selection, scrollbar, focus-visible ring, section counters, `.visually-hidden`.
- No CSS-in-JS.

## Client scripts

| Script | Size target | Responsibility |
| --- | --- | --- |
| `theme` (inline in `<head>`) | < 0.5 KB | Apply stored theme before paint; add `js` class |
| `theme-toggle` | < 1 KB | Toggle, persist, update labels |
| `nav` | < 1.5 KB | Scroll shrink/hide, active section |
| `menu` | < 1.5 KB | Drawer, focus trap, `inert` |
| `tabs` | < 1.5 KB | ARIA tabs |
| `reveal` | < 1 KB | IntersectionObserver reveals |
| `loader` | < 1.5 KB | Once-per-session intro |
| `show-more` | < 0.5 KB | Project grid toggle |
| `hero-background` (lazy, separate budget) | ≤ 25 KB | WebGL shader, pointer spring, visibility pause |

The Stacks marquee and the experience stat need no JS.

## Quality targets

| Metric | Target |
| --- | --- |
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 95 / 100 / 100 / 100 (mobile) |
| LCP (4G, mid-range phone) | < 1.8 s (excluding the first-visit loader) |
| CLS | < 0.05 |
| Total JS on home | < 10 KB gzipped core + ≤ 25 KB lazy hero background |
| Total home page weight | < 500 KB first load |
| axe violations | 0 |
| Works without JS | All content readable and navigable |

## Browser support

Last 2 versions of evergreen browsers and Safari ≥ 16. Progressive enhancement for `backdrop-filter`, View Transitions, `inert`.
