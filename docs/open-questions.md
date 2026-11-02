# Open questions

Answered questions move to the "Decisions made" table in [README.md](README.md). Last review: 2026-11-02.

## Answered on 2026-10-28

| # | Question | Answer |
| --- | --- | --- |
| 1 | Accent color | **Amber** (`#FFB547` dark / `#9A4507` light) |
| 21 | Theme surfaces | **Neutral grays in both themes** ([colors.md](design-system/colors.md)) |
| 3 | Fonts | **Geist Sans + Geist Mono** |
| 2 | Logo | **Show concepts A–D** on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb), then choose → **A** chosen on 2026-10-30 |
| 24 | Hero background | **Flowing gradient field** (no defined shape); weight L1 vs L2 chosen by Marcel from both prototypes side by side (2026-10-30) |
| 16 | Name effect | **Decoder** on load |
| 16 | Rotating role word | **None**: the hero says just "Frontend Engineer" |
| 8, 16 | Hero CTA / terminal card | **"See my work"**, no terminal card |
| 20, 9 | Avatar vs. photo | **Real photo** in About (duotone); the mouse-following avatar is dropped |
| 23 | About layout | **No bento.** Animated Stacks marquee replaces the skills list |
| 22 | Coding hours | **No WakaTime.** Show **"8+ years of experience"** instead |
| 5 | Display name | **Marcel Ramos** |
| 4 | Microcopy | **Our own, short headings** (About, Experience, Selected work, Writing, Contact) |
| 11 | Availability | **Looking for opportunities in Canada** |
| 7 | Socials | **GitHub, LinkedIn** |

## Answered on 2026-10-29

| # | Question | Answer |
| --- | --- | --- |
| 26 | Numbered nav links | **No.** Header links are plain labels (About, Experience, Work, Writing ↗, Contact); numbers stay only on section headings and project blocks |
| 27 | First deploy | A one-page **"New site in progress"** placeholder built with the design system (WIP page on the canvas) |

### Infrastructure (details in [infrastructure.md](infrastructure.md))

| # | Question | Answer |
| --- | --- | --- |
| 12 | Hosting / DNS | **Cloudflare Workers** (static assets), one Worker per app; DNS already on Cloudflare; apex canonical, `www` → apex 301 |
| 15 | Public repository? | **Private until launch, then public** (enables rulesets and a "view source" link) |
| 14 | Analytics | **Cloudflare Web Analytics** |
| 28 | Cloudflare CLI | **Wrangler** with `wrangler.jsonc` per app, no Astro adapter (2026-10-29; replaced `cf`, which needs the Astro adapter for Astro projects) |
| 29 | Deploy trigger | **GitHub Actions**: checks → production deploy from `main`; WIP page stays in production until launch |
| 30 | PR previews | **Yes**, `wrangler preview` for each affected app, URLs commented on the PR, deleted on close |
| 31 | Git workflow | ~~PR to `main`, squash only~~ → superseded on 2026-10-30, see below. Conventional Commit PR titles, branches deleted on merge |
| 32 | Dependency updates | **Renovate**, weekly grouped PRs, auto-merge dev patch/minor |
| 33 | Node version | **Node 24 LTS** |
| 34 | Git hooks | **Lefthook**, pre-commit Prettier + ESLint on staged files |
| 35 | License | **MIT for code**, content all rights reserved |
| 36 | Task runner | **None**: plain pnpm |
| 37 | Lighthouse CI | On each app's built `dist/` in CI, gating PRs |

## Answered on 2026-10-30

| # | Question | Answer |
| --- | --- | --- |
| 13 | Styling | **Plain CSS with tokens** (no Tailwind) |
| 31b | Git workflow | Feature PRs → **`development`**, rebased then squash merged; `development` rebased onto `main` whenever `main` moves; **rebase merge** into `main` when Marcel decides; merge commits off. ~~Claude may merge once CI passes~~ → see #44 |
| 38 | Where placeholder content lives | **Only on `development`**, replaced in phase 2 |
| 39 | Deploys from `development` | A **stable `development` preview** per app on every push |
| 40 | Wikilinks between notes | **Resolve to site URLs** when the target exists and is published; otherwise the sync **fails** so the note gets reworded (no plain-text fallback, nothing private leaks) |
| 41 | Blog scope in phase 1 | **Full structure**, launched later |
| 42 | Deploy links | Every preview and production URL is a **link** on the workflow run (notice + summary) |
| 43 | `workers.dev` subdomain | **`marcelramos`** (Preview URLs need one) |
| 44 | Who merges | **Claude asks before every merge**, CI passing is not enough |
| 45 | What goes straight to `main` | **Nothing**: docs, CI, tooling and Renovate also go to `development` first |
| 46 | Keeping docs current | **Mandatory in every PR**, enforced by a Claude Code hook + `docs-sync` skill in `~/.claude/` (all projects) |
| 2 | Logo | **Concept A** (M in a rounded square with one cut corner) |
| 25 | Aceternity UI | **Rebuild effects in vanilla CSS/JS**, using Aceternity only as a reference; no React + Tailwind islands |
| 24b | Hero background weight | **Prototype both L1 (CSS) and L2 (shader)** and show them side by side on a preview; Marcel picks |

## Answered on 2026-11-02

Recorded in [PRODUCT.md](../PRODUCT.md). Facts come from the vault's `10 Career/` notes.

| # | Question | Answer |
| --- | --- | --- |
| 9b | Photo | **Yes**: a square 1200×1200 portrait in the vault (`Attachments/marcel-ramos-portrait.jpg`) |
| 10 | Name the employers? | **Yes**: Nitro Software (current) and all past employers |
| 11b | Location and work type | "Based in **Porto, Portugal**." Canada, relocation and sponsorship are **not** mentioned on the site while Marcel starts at Nitro Software (revised the same day; replaces the 2026-10-31 relocation line). Hybrid or remote preferred |
| 22b | Years of experience | **6+ years** of professional experience (full-time since Jul 2020), replacing "8+". `site.yearsOfExperience` set to 6 (2026-11-02) |
| 47 | Visual direction | **Redesign**: after the 2026-10-31 critique of the design canvas, the visual direction (Chiang/Hamish-derived structure, Graphite & Amber, Geist) is reopened. The current `docs/design-system/` stays until the redesign replaces it |
| 48 | Which redesign direction? | **"Paper"**, version 2 of round 2 on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD): light Graphite & Amber, A's structure with B's cleanliness. Blue palettes (round 1) and the disruptive concepts (code review, journey, command palette) were not chosen |
| 49 | Logo in the redesign | **Keep Concept A**; compared with five new marks (Breakout, Shared, Twin arches, Atlantic wave, Caret) |

## Still open

Not blocking the mockups (placeholders are used):

| # | Question | Placeholder used |
| --- | --- | --- |
| 6 | Contact email to publish | **`hello@marcelramos.com`** (2026-10-29); its forwarding works, tested by Marcel, and the sites use it since 2026-10-30 |
| 7b | GitHub and LinkedIn profile URLs | `#` |
| — | Jobs, projects, bio text, résumé | Lorem-style realistic placeholders. The résumé PDF and job facts exist in the vault; projects and articles don't yet (planned before launch) |
| 19 | Keep filling in [references/portfolio-references.md](references/portfolio-references.md) | — |

Waiting on a prototype:

| # | Question |
| --- | --- |
| 24b | **Hero background weight:** L1 (CSS) or L2 (shader)? Chosen on the hero prototype preview ([build plan](README.md#build-plan)) |
