# marcelramos.com — Documentation

All project documentation lives in this `docs/` folder. These documents define what is being built; [Build plan](#build-plan) tracks what exists.

**Phase: launched** (2026-12-05, L.6). The portfolio is live on `marcelramos.com` and the repo is public. The blog is built on `development` with no posts yet and serves previews only. Search Console has the site and its sitemap, and the WIP page is gone (L.7). Next in the [launch breakdown](#launch-breakdown): the blog with its first post (L.8).

| Document | What it covers |
| --- | --- |
| [references/brittany-chiang-v4.md](references/brittany-chiang-v4.md) | Teardown of the main reference site: layout, tokens, components, motion, accessibility |
| [references/hero-and-header-inspiration.md](references/hero-and-header-inspiration.md) | Hero and nav bar options, including the Framer Developer Template |
| [references/portfolio-references.md](references/portfolio-references.md) | Other developer portfolios to review, with columns to note what to take |
| [references/hamish-williams.md](references/hamish-williams.md) | Teardown of hamishw.com: animated hero, typography |
| [references/nelson-lai.md](references/nelson-lai.md) | Teardown of nelsonlai.dev: Coding hours, Stacks, colors |
| [references/robb-owen.md](references/robb-owen.md) | Teardown of robbowen.digital: layered SVG avatar that follows the mouse |
| [references/visual-identity-inspiration.md](references/visual-identity-inspiration.md) | Logo, monogram and visual-identity references (Dribbble, Mobbin, galleries, other developer sites) |
| [design-system/README.md](design-system/README.md) | Design system overview and principles ("Paper") |
| [design-system/colors.md](design-system/colors.md) | Color tokens (light only), contrast checks |
| [design-system/typography.md](design-system/typography.md) | Typefaces, type scale, heading patterns |
| [design-system/layout-and-spacing.md](design-system/layout-and-spacing.md) | Breakpoints, container, spacing scale, radii, grids |
| [design-system/motion.md](design-system/motion.md) | Hover and focus transitions, reduced motion |
| [design-system/components.md](design-system/components.md) | Component inventory and specs, with every state |
| [design-system/logo-and-identity.md](design-system/logo-and-identity.md) | Logo, signature cut corner, favicon, OG image, voice |
| [frontend-guidelines.md](frontend-guidelines.md) | Rules for all UI code: semantic HTML, accessibility, reusable components with variants, simplicity, review checklist |
| [content-structure.md](content-structure.md) | Sitemap, home page sections, content collections and their schemas |
| [technology.md](technology.md) | Astro stack, two-site monorepo, tooling |
| [infrastructure.md](infrastructure.md) | Hosting, DNS, CI/CD, previews, repo settings, dependency updates, license |
| [features.md](features.md) | Feature list with acceptance criteria |
| [open-questions.md](open-questions.md) | Decisions still pending |

**Mockups:** the current design ("Paper") is on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD), page *Round 5 · Critique fixes*: home desktop and mobile, blog post, archive, blog index, 404, mobile menu and the interaction-states sheet. Rounds 1–4 are kept for history. The original [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb) holds the previous direction, the logo concepts and the WIP page design.

## Build plan

Planned 2026-10-30. Phase 1 builds the structure of both sites on `development`, fed by the vault pipeline (vault → `pnpm content:sync` → `content/` → Astro collections) with placeholder content. Phase 2 writes the real content in the vault and replaces the placeholders before launch.

| Step | What | Status |
| --- | --- | --- |
| 0 | `development` branch, stable `development` preview, deploy links on every run, linear history | ✅ Done (#7, #9) |
| 1 | Shared packages: `packages/config` (site settings), `packages/ui` (tokens, styles, BaseHead, Header, Footer, Button, Icon…) | ✅ Done (#8) |
| 2 | Content collections: shared Zod schemas in `packages/content`, placeholder content on `development` | ✅ Done |
| 3 | Vault sync: resolve `[[wikilinks]]` to site URLs, block links to unpublished notes ([rule](content-structure.md#content-source-obsidian-vault)) | ✅ Done |
| 4 | `apps/site` (marcelramos.com): routes, layout and home sections wired to the collections, following the [frontend guidelines](frontend-guidelines.md). PRs: 4.1 skeleton and layout, 4.2 home sections, 4.3 archive, 4.4 mobile menu | ✅ Done (4.1 #18, 4.2 #31, 4.3 #33, 4.4 #35) |
| 4b | Restyle `packages/ui`, `apps/site` and `apps/wip` to Paper ([design system](design-system/README.md)). 4b.1: tokens, fonts, SiteHeader, Button, EmailCopy, ContactCard, Footer, NotFound, PostListItem, hero, WIP page, Paper favicons; theme toggle, hero field, decoder, side rails and the Work/Projects sections removed. The Paper home sections, the archive and the mobile menu follow as steps 4.2–4.4 | ✅ Done (4b.1 #30) |
| 5 | `apps/blog` (blog.marcelramos.com): list, post, tags, RSS, 404, OG images. PRs: 5.1 skeleton, layout, index, post page, RSS and 404; 5.2 tags (TagChip, TagFilter, `/tags/[tag]`); 5.3 the rest of PostLayout (Shiki code block with copy, heading anchors, TOC, author box, prev/next); 5.4 OG images and JSON-LD for both sites | ✅ Done (5.1 #37, 5.2 #38, 5.3 #39, 5.4 #41) |
| 6 | Close the test and budget gaps. Already in place: CI with previews, Playwright + axe and Lighthouse budgets (performance, accessibility, best practices, SEO, LCP, CLS) for `site` since step 4 and `blog` since step 5.1. Then: 6.1 enforce the remaining [quality targets](technology.md#quality-targets), total JS on home < 5 KB gzipped (Playwright, `tests/budgets.ts`) and page weight < 500 KB (`lighthouserc.cjs`); 6.2 blog keyboard and mobile flows that only `site` tested: the skip link, the mobile menu (`tests/blog/menu.spec.ts`) and no sideways scrolling at 320px | ✅ Done (6.1 #53, 6.2 #54) |
| Phase 2 | Real content in the vault, synced; placeholders removed. PRs: 2.1 the seven real jobs on the Timeline (vault notes published with short notes, Critical TechWorks highlighted, placeholder jobs removed); 2.2 placeholder posts move to a test fixture folder, the blog index gets an empty state, `content/` ships with no posts; 2.3 the seven app-idea rows leave the archive and the `placeholder` field goes; 2.4 the real portrait replaces the silhouette in `packages/ui/assets/me.webp` | ✅ Done (2.1 #55, 2.2 #56, 2.3 #57, 2.4 #58) |
| Launch | Analytics, the authored motion moments, a polish pass, open content questions, then the [launch switch](infrastructure.md#launch-switch). PRs and manual steps in the [launch breakdown](#launch-breakdown) | Planned (2026-11-04) |

### Launch breakdown

Planned 2026-11-04. Paper dropped most of the old P1 visual features, so launch is mostly finishing and checking work. Items run in order unless they say otherwise; each PR goes to `development` like any other change.

| Item | What | Depends on | Status |
| --- | --- | --- | --- |
| L.1 | Cloudflare Web Analytics: no code. Cloudflare injects the beacon at the edge on every `marcelramos.com` host, so both sites are covered once they're on their custom domains; there's no snippet in the apps, so there's no double count. The beacon (10 KB gzipped) is a third-party script outside the 5 KB home JS budget ([infrastructure.md](infrastructure.md#analytics)) | — | ✅ Done (2026-11-05) |
| L.2 | The authored motion moments ([motion.md](design-system/motion.md#authored-moments)): designed on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD) (page "Round 6"); Marcel chose two (#60): the 404 corner fold and the copy confirmation, CSS only, with reduced-motion fallbacks | — | ✅ Done (#62) |
| L.3 | Polish pass on the `development` previews of both sites: `/impeccable critique` and `audit`, the `design-system-reviewer` agent, a check against every [quality target](technology.md#quality-targets) on the preview (not only in CI), and a read-through on a real phone. Fixes go in small `fix:` PRs. Done: fixes and cleanups from the reviews (#63–#67); the quality-target check on both previews (2026-11-06: axe 0 violations, no sideways scroll at 320px, works without JS, keyboard and focus, 404 status codes; the only Lighthouse miss is SEO `is-crawlable`, from the previews' `noindex`), which led to a year's cache on hashed assets and one shared `_headers` (#68), and to font weight axes trimmed to the weights used, after the site home's lab LCP sat 47 ms under budget (#70). `/impeccable critique` on both previews (2026-11-06: site 24/32, blog 24/36). It found that Preview URLs never serve the 404 page, which led to a 404 page check after each production deploy (#72). Its other fixes: a hero bio that no longer repeats the role line (#73), Impact labels that read on their own with spoken numbers (#74), and a blog index named "Blog" that says the cadence once, with its own note (#75). `/impeccable audit` on both previews (2026-11-07: 17/20). It found the email address breaking mid-word in the contact card on phones, which led to an icon-only copy button at ≤ 480px with the address breaking only after the `@`, both email halves at the full 44px, TOC links at 44px and a `--target-min` token (#76). The real-phone read-through of both previews found nothing to fix (2026-11-20) | L.1, L.2 | ✅ Done (2026-11-20) |
| L.4 | Content checks before launch: confirm the Nitro stack in the Stack table ([#58b](open-questions.md#answered-on-2026-12-04)); check that `resume.pdf` is current. Nitro: Angular and Kubernetes · AWS, no React; the timeline's Nitro tech and note in #93. Résumé: the vault's master of 2026-12-01 | Marcel | ✅ Done (2026-12-04) |
| L.5 | Manual setup before the switch ([setup checklist](infrastructure.md#setup-checklist-manual-outside-the-repo)): remove the existing apex DNS record, add the `www` → apex Redirect Rule with a proxied `www` record. Already in place since the WIP page went live; checked 2026-12-04: the only apex web record is the read-only one the Worker custom domain manages, a proxied `www` record exists, and the "www to apex" rule answers 301 with the path and query kept (`http://www` takes one more hop through HTTPS) | Marcel | ✅ Done (2026-12-04) |
| L.5b | **Mandatory before L.6.** Keep pull request code off the self-hosted runner ([runners](infrastructure.md#runners)): once the repo is public, anyone can open a pull request from a fork, and the jobs that run its code (`changes` and `checks` in `ci.yml`, `pr-title.yml`) would run it on Marcel's PC. Fix in a `ci:` PR: those jobs pick GitHub-hosted `ubuntu-latest` for fork pull requests and `vars.RUNNER` only for trusted events (flagged by an automated security review, 2026-12-04). Done: those jobs now run fork pull requests on `ubuntu-latest`. That alone isn't enough, because a fork can edit its own workflow files, so the switch (L.6 step 3) must also turn on the Actions setting that requires approval for workflow runs from all outside collaborators | — | ✅ Done (#105) |
| L.5c | **Mandatory before L.6.** Hide the portfolio's links to the blog until the blog launches (L.8), so none of them points at a domain that doesn't resolve: the header and mobile menu "Blog" link, the footer "RSS" link, the RSS `<link rel="alternate">` in the head, and the `/blog` redirects in `apps/site/public/_redirects`. The home Writing section and the archive's case-study links only link to the blog once a post exists, so they need no change. L.8 brings them back. Done: a `blogLinks` switch on PageShell, off in the site's BaseLayout, and `_redirects` removed | — | ✅ Done (#108) |
| L.6 | [Launch switch](infrastructure.md#launch-switch) steps 1–3 for `site` only (the blog follows with its first post, L.8): rebase merge `development` → `main`, move the custom domain from `apps/wip` to `apps/site` and set `PRODUCTION_APPS` to `["site"]`, make the repo public with fork PR approval, the `main` ruleset, auto-merge, the `production` environment (the secrets stay repository secrets, Marcel 2026-12-05) and `environment` on the `preview` and `deploy` jobs | L.1–L.5c, Marcel's yes | ✅ Done (2026-12-05) |
| L.7 | After launch: add the site to Google Search Console and submit its sitemap (the blog gets its own property at L.8) ([features.md](features.md#seo-and-sharing--p0)); delete the `marcelramos-wip` Worker and `apps/wip` (launch switch step 4). Done: the `marcelramos-wip` Worker deleted (2026-12-05); `apps/wip` and its tests removed (#120); the icon script moved to `packages/ui/scripts/` and writes into both apps, and Footer and NotFound lost the optional props only the WIP page used. Search Console: URL-prefix property `https://marcelramos.com/`, verified by the DNS TXT record (kept in the zone; Google rechecks it), and `sitemap-index.xml` submitted with status Success (2026-12-05) | L.6 | ✅ Done (2026-12-05) |
| L.8 | Blog launch with its first post (decided 2026-12-04, [#62](open-questions.md#answered-on-2026-12-04); before that, the plan was to launch it with the site): attach `blog.marcelramos.com` to `marcelramos-blog`, add `blog` to `PRODUCTION_APPS`, bring back the portfolio's blog links hidden in L.5c (steps in [infrastructure.md](infrastructure.md#launch-switch)), and add the blog to Google Search Console with its sitemap. The first post ships in the same release | L.6, the first post | Planned |

### Codebase review follow-ups

A review of the whole codebase on 2026-11-04 (SEO, accessibility, semantic HTML, componentization) planned three PRs (A–C) and three decisions; a fourth followed. Each PR starts with the [preparation assessment](frontend-guidelines.md#before-coding-preparation-assessment).

| Item | What | Status |
| --- | --- | --- |
| PR A | SEO: canonical internal links (trailing slash), `noindex` on 404s and thin tag pages, richer Open Graph, JSON-LD `@graph` with one `Person` `@id`, blog sitemap `lastmod` | ✅ Done (#42) |
| Decision 1 | Drop the unused `cover` / `coverAlt` fields | ✅ Done (#44) |
| Decision 2 | Home section headings and intros live in the vault (`content/site/`) | ✅ Done (#45) |
| Decision 3 | `noindex` on tag pages with fewer than 3 posts | ✅ Done (#42) |
| PR B | Accessibility and semantic HTML, see below | ✅ Done (#47) |
| PR C | Componentization: the TextLink / BackLink component, see below | ✅ Done (#48) |
| Decision 4 | Drop the projects' unused `featured`, `order` and `showOnHome` fields too | ✅ Done (#49) |

**PR B: accessibility and semantic HTML** (`fix(a11y): …`)

1. ~~ArchiveTable (`apps/site/src/components/ui/ArchiveTable.astro`): placeholder rows are muted only by color (WCAG 1.4.1, 1.3.1). Add a visually hidden "(not built yet)" to the title cell.~~ Done in #47, then obsolete: placeholder rows and the field were removed in phase 2.3.
2. StackTable (`apps/site/src/components/sections/Stack.astro`): unused cells are empty, so screen readers announce "blank". Add a visually hidden "No" next to the dot, like the "Yes" in used cells, and update the component's comment and its spec in `components.md#stacktable`.
3. Timeline (`apps/site/src/components/sections/Experience.astro`): put the year range ("2024–2026" or "2026–now") in `<time>` elements, and drop the `<article>` around each one-line role, since the `<li>` is enough. Keep the `h3`.
4. Tag pages (`apps/blog/src/pages/tags/[tag].astro`): the visually hidden `h2` repeats the `h1` word for word. Rename it ("Posts") or drop the wrapping section.
5. Hero (`apps/site/src/components/sections/Hero.astro`): the portrait's `<figure>` has no caption. Use a plain wrapper, or the `Picture` alone, keeping the layout.
6. PostToc (`apps/blog/src/components/PostToc.astro`): the script measures every heading on each scroll event. Switch to `IntersectionObserver` with the same rule: a section is current once its heading passes the top third of the viewport.

**PR C: componentization** (`refactor(ui): …`)

- Build the specced [TextLink / BackLink](design-system/components.md#textlink--backlink) as a component in `packages/ui` (one component with a variant, or two, per the spec) with `/new-component`. It replaces the copied `text-link text-link-standalone` + arrow `Icon` markup in Experience, Writing and ArchiveTable, and the "All posts" back link in PostLayout and the tag page.

## Decisions made so far

| Topic | Decision |
| --- | --- |
| Visual direction | **"Paper"** (2026-11-02, [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD)): light Graphite & Amber, hairline rules, mono labels, pill buttons, warm contact card. Our own design; the earlier Chiang/Hamish-derived direction was dropped |
| Palette | **`#9A4507` amber** on **`#F2F2F2` / white**, plus warm cream `#FDE7C2`. **Light only**, no theme toggle (2026-11-02) |
| Fonts | **Bricolage Grotesque** (display), **Hanken Grotesk** (text), **JetBrains Mono** (data, code) (2026-11-02) |
| Logo | **Concept A**: M in a rounded square with one cut corner (chosen 2026-10-30 from concepts A–D on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb)) |
| Hero | Name and "Senior Frontend Engineer at Nitro Software · Porto, Portugal" above the tagline, bio, **"Download résumé"** + email with Copy, full-color portrait. No loader, decoder or animated background (2026-11-02) |
| Home sections | Hero, Impact (four ruled numbers), How I got here (About copy with a pull quote), Where I've been (timeline), Same craft, any stack (stack × employer table), Writing (one line until the first post). No Projects section until a real one ships (2026-11-02) |
| Copy | Name **Marcel Ramos**; own short section headings; **no job-search, relocation or sponsorship messaging** on the sites (2026-11-02) |
| Socials | GitHub, LinkedIn |
| Header / nav | **One header on both sites**: Experience · Archive · Blog · Résumé (PDF); static; no numbers anywhere (2026-11-02) |
| Contact | "Write to me. I answer." card with **email + Copy**, LinkedIn, GitHub and Résumé at the end of every page (2026-11-02) |
| Credits | No design credit in the footer (2026-11-02) |
| Blog | Separate site at **`blog.marcelramos.com`**, same repo and design system |
| UI effects library | **Rebuilt in vanilla CSS/JS**; [Aceternity UI](https://ui.aceternity.com/) is only a visual reference, no React or Tailwind islands (2026-10-30) |
| Framework | Astro, fully static output |
| Language | English only |
| Role / positioning | Frontend engineer |
| Extra features | Blog, project archive |
| First deploy | A single **"New site in progress"** page (WIP page on the canvas) to test hosting and DNS before the full site |
| Hosting | **Cloudflare Workers** static assets, one Worker per app; apex canonical, `www` → apex 301 (2026-10-29) |
| Deploys | **GitHub Actions** with **Wrangler** (switched from `cf` 2026-10-29); production from `main` after checks pass, previews for every PR. WIP page stays in production until launch (2026-10-29) |
| Repository | **Private until launch**, then public with rulesets; **squash-merged** PRs with Conventional Commit titles (2026-10-29); **linear history**, no merge commits (2026-10-30); branches rebased only when they conflict (2026-12-04) |
| Branches | **Every change goes to `development` first** (features, docs, CI, tooling, Renovate), which has its own stable preview; it reaches `main` only when Marcel decides, as a rebase merge. Deploy URLs are linked on every workflow run (2026-10-30) |
| Merging | **Claude asks Marcel before every merge**; passing CI is not permission (2026-10-30) |
| Docs | **Mandatory in every change**: each PR updates the docs it makes outdated, enforced by Claude Code's docs guard hook and `docs-sync` skill (2026-10-30) |
| Tooling | **Node 24 LTS**, plain pnpm (no Turborepo), **Lefthook** pre-commit, **Renovate**, Lighthouse CI on built output (2026-10-29) |
| Claude Code | **Project config in the repo**: Astro docs MCP, hooks that ask before editing `content/` or the lockfile and run Prettier after edits, `/content-pr` and `/new-component` skills, a `design-system-reviewer` agent; `DESIGN.md` points design tools at `docs/design-system/` ([details](infrastructure.md#claude-code), 2026-10-31); `PRODUCT.md` holds the product record (2026-11-02) |
| Product record | **[PRODUCT.md](../PRODUCT.md)**: both audiences (recruiters and hiring managers) equally, positioning, "6+ years", location line ("Based in Porto, Portugal"), evidence on hand (2026-11-02) |
| Redesign | **"Paper"** chosen on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD): light Graphite & Amber, logo Concept A kept. The current design system stays until it is rewritten from Paper ([open questions](open-questions.md#answered-on-2026-11-02), 2026-11-02) |
| Analytics | **Cloudflare Web Analytics** (2026-10-29) |
| License | **MIT for code**, content all rights reserved (2026-10-29) |
| Styling | **Plain CSS with tokens** and Astro scoped styles; no Tailwind (2026-10-30) |
| Frontend rules | **[Frontend guidelines](frontend-guidelines.md)** for all UI code: semantic HTML over `div`/`span`, WCAG 2.2 AA, repetition extracted into components with variants on its second use, simplest code that works; checked through the PR template checklist and the repo `CLAUDE.md` (2026-10-30) |
| Content source | Obsidian vault ([`knowledge-base`](https://github.com/marcelairlen93/knowledge-base)) → `pnpm content:sync` → `content/`. `[[wikilinks]]` become site links only for published notes; a link to an unpublished note **blocks the sync**, so private notes leave no trace (2026-10-30) |
| Placeholders | Fake content only on `development` until phase 2; `main` never gets it (2026-10-30). All replaced in phase 2 (2026-11-04); the fake posts stay as test fixtures |
| Blog scope | Full structure (list, posts, tags, RSS, OG) built in phase 1, launched later (2026-10-30); **launches with its first post**, after the site (2026-12-04; the 2026-11-05 plan was to launch it with the site, before any post) |

## Attribution

The earlier direction drew on Brittany Chiang's v4 and Hamish Williams' sites (both MIT; both ask for credit when their design is reused largely unmodified), so the footer was meant to credit them. Paper (2026-11-02) is our own design and isn't derived from either, so the footer credit was dropped ([#52](open-questions.md#answered-on-2026-11-02-paper-design-system)). Their teardowns stay in [references/](references/), and the repo README mentions them under Credits.
