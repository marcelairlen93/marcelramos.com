# Open questions

Answered questions move to the "Decisions made" table in [README.md](README.md). Last review: 2026-11-02.

## Answered on 2026-10-28

| # | Question | Answer |
| --- | --- | --- |
| 1 | Accent color | **Amber** (`#FFB547` dark / `#9A4507` light). Paper keeps `#9A4507` only (#50) |
| 21 | Theme surfaces | **Neutral grays in both themes**. Superseded: light only (#50) |
| 3 | Fonts | **Geist Sans + Geist Mono**. Superseded by #53 |
| 2 | Logo | **Show concepts A–D** on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb), then choose → **A** chosen on 2026-10-30 |
| 24 | Hero background | **Flowing gradient field** (no defined shape). Superseded: dropped with Paper (#51) |
| 16 | Name effect | **Decoder** on load. Superseded: dropped (#51) |
| 16 | Rotating role word | **None**: the hero says just "Frontend Engineer" |
| 8, 16 | Hero CTA / terminal card | **"See my work"**, no terminal card (Paper replaced the CTA with "Download résumé"; the field went in #65) |
| 20, 9 | Avatar vs. photo | **Real photo**; the mouse-following avatar is dropped. Paper shows it in full color in the hero, no duotone |
| 23 | About layout | **No bento.** The Stacks marquee was dropped with Paper (#51); a stack × employer table replaces it |
| 22 | Coding hours | **No WakaTime.** Show **"8+ years of experience"** instead |
| 5 | Display name | **Marcel Ramos** |
| 4 | Microcopy | **Our own, short headings** (About, Experience, Selected work, Writing, Contact) |
| 11 | Availability | Superseded by 11b (2026-11-02) |
| 7 | Socials | **GitHub, LinkedIn** |

## Answered on 2026-10-29

| # | Question | Answer |
| --- | --- | --- |
| 26 | Numbered nav links | **No.** Superseded by #54: no numbers anywhere, one shared header |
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
| 11b | Location and work type | "Based in **Porto, Portugal**." No job-search, relocation or sponsorship messaging on the sites (revised 2026-11-02). Hybrid or remote preferred |
| 22b | Years of experience | **6+ years** of professional experience (full-time since Jul 2020), replacing "8+". `site.yearsOfExperience` set to 6 (2026-11-02) |
| 47 | Visual direction | **Redesign**: after the 2026-10-31 critique of the design canvas, the visual direction (Chiang/Hamish-derived structure, Graphite & Amber, Geist) is reopened. `docs/design-system/` was rewritten from Paper on 2026-11-02 (#48, #50–58) |
| 48 | Which redesign direction? | **"Paper"**, version 2 of round 2 on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD): light Graphite & Amber, A's structure with B's cleanliness. Blue palettes (round 1) and the disruptive concepts (code review, journey, command palette) were not chosen |
| 49 | Logo in the redesign | **Keep Concept A**; compared with five new marks (Breakout, Shared, Twin arches, Atlantic wave, Caret) |

## Answered on 2026-11-02: Paper design system

Recorded when `docs/design-system/` was rewritten from Paper.

| # | Question | Answer |
| --- | --- | --- |
| 24b | Hero background weight (L1 or L2) | **Closed**: the hero background is dropped (#51), so no prototypes |
| 50 | Themes | **Light only at launch.** No dark theme and no theme toggle; a dark Paper theme is a later idea, designed on the canvas first |
| 51 | Motion and structure from the previous direction | **Dropped:** intro loader, animated hero background, decoder, side rails, Stacks marquee, numbered sections, numbered project blocks, experience tabs, duotone photo, hide-on-scroll header. Motion is limited to hover and focus, plus one authored moment to design later (two since #60) |
| 52 | Design credit in the footer | **Dropped.** Paper isn't derived from Hamish Williams or Brittany Chiang; their teardowns stay in `references/` |
| 53 | Fonts | **Bricolage Grotesque** (display), **Hanken Grotesk** (text), **JetBrains Mono** (data, labels, code), self-hosted with Fontsource |
| 54 | Header | **One header on both sites:** Experience · Archive · Blog · Résumé (PDF). The logo always goes to the portfolio home; the blog-specific header is gone. Static, not sticky |
| 55 | Home projects and writing | **Hidden until real.** No Projects section until one ships (the Timeline links to the archive); Writing is one line, "First post in [MONTH]", until the first post |
| 56 | Email contact | **Every address gets a Copy button** next to the `mailto:` link (recruiters often have no mail client) |
| 57 | bolttech job title | **Senior Full Stack Developer** (Marcel, 2026-11-02) |
| 58 | Nitro stack | **React and Angular**, provisional until Marcel confirms |
| 59 | Where the About copy goes | **A "How I got here" section on home**, between Impact and Experience: the pull quote "Knowledge that isn't shared has no value." with a mentoring caption, the four paragraphs of `about.md`, and an "Outside work" line. The repeated quote was removed from the last paragraph. Drawn as "Home, with About (option 1)" on Round 5 |
| 61 | FITec on the site | **Yes:** a timeline row (2018–2019, Web Development Intern, remote control of MRI rooms for General Electric) and an archive row (AngularJS · Java EE · Spring Boot · MySQL). Full name FITec (Fundação para Inovações Tecnológicas); the LinkedIn title stays |
| 62 | Winner Sports on the site | **Yes:** a timeline row (2020–2021, freelance) and an archive row, as on the résumé |
| 63 | bolttech and Radix dates and places | **bolttech from Jun 2022** (Adentis from Mar 2022, with an energy-sector client first); **Radix: remote from Recife** |
| 67 | LCP budget vs. Bricolage's optical sizes | **Keep the optical sizes; budget raised to 2.0 s** (Marcel, 2026-11-02). Step 4.2 pushed the home HTML past the first round trip (14.6 KB gzipped, LCP 2.11 s); declaring only the Latin font faces brought it to 9.9 KB and the LCP back to ~1.95 s. The 77 KB `opsz` file put the hero tagline at ~1.96 s; inlining the CSS brings it to ~1.8 s. The 41 KB weight-only file (1.65 s) was rejected because it loosens the headlines |
| 68 | About's outside-work line | **Bold "Outside work:" lead-in**, as on the mockup: "**Outside work:** on a volleyball court…" (Marcel, 2026-11-02; vault `3cae6a7`) |
| 69 | Jobs' `tabLabel` and Markdown body, unused since the Paper Timeline | **Dropped** (Marcel, 2026-11-02): `tabLabel` is out of the schema, and jobs are frontmatter only; the sync no longer copies a job note's body, so private detail stays in the vault |
| 70 | Month of the first post | **December 2026** (Marcel, 2026-11-02): "First post in December 2026: …" |

## Answered on 2026-11-03

| # | Question | Answer |
| --- | --- | --- |
| 64 | How the hero tagline's accent is marked | **A `taglineAccent` field** in `hero.md` ("lifting the people around me."). The schema checks that it ends the tagline word for word, so rewording one without the other fails the build instead of silently dropping the accent. Replaces the split at the last ", and " |
| 65 | The unused `cta` fields in `hero.md` ("See my work") and `contact.md` ("Say hello") | **Removed** from both vault notes and from the schema. The hero button stays "Download résumé" from the spec; the contact card has the copy-email button. Supersedes #8's "See my work" |
| 66 | When to add metric-adjusted fallback fonts (`size-adjust`, `ascent-override`, [typography.md](design-system/typography.md#loading)) | **With the launch polish**, as planned. The Latin files are preloaded, so the swap is brief; revisit earlier if Lighthouse flags layout shift |
| 7b | GitHub and LinkedIn profile URLs | **https://github.com/marcelairlen93** and **https://www.linkedin.com/in/marcelsoouza/**, already in `site.socials` (`packages/config/site.ts`) since the WIP page |
| 71 | What fills the archive before real side projects exist | **Work projects** from the vault's job notes, one row each, plus **seven app ideas** from `30 Ideas/Apps/` as muted placeholder rows (`placeholder: true`). Job Application Assistant is left out because its note is about a job search. The ideas either ship or leave before launch |

## Answered on 2026-11-04: phase 2

| # | Question | Answer |
| --- | --- | --- |
| 72 | Which jobs the Timeline shows | **All seven** vault job notes, FITec's internship and the Winner Sports freelance work included. Radix and FITec use their short names |
| 73 | Who writes the Timeline notes | **Claude drafts from the brag document, Marcel approves** (approved 2026-11-04). Critical TechWorks is the highlighted row; Nitro has no note |
| 74 | How the placeholder posts leave while the blog tests need posts | **A test fixture folder** that only the blog tests build against; `content/` ships with no posts and the blog index gets an empty state (step 2.2) |
| 75 | The seven app-idea rows in the archive | **Removed now** (`publish: false` in the vault, step 2.3) instead of waiting for launch. Supersedes #71's ideas part |

## Answered on 2026-11-05

| # | Question | Answer |
| --- | --- | --- |
| 60 | The one authored motion moment | **Two moments**, A and B from the three options on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD) (page "Round 6"): the 404 mark's corner folds over, and the EmailCopy icon confirms a copy with a check. Option C (the header logo folds on hover) was not chosen. Specs in [motion.md](design-system/motion.md#authored-moments) |
| 61 | Where do the Impact numbers live? | **In the vault**, the source of truth: `50 Website/site/impact.md`, synced to `content/site/impact.md` with a `stats` list ([content-structure.md](content-structure.md#site--singleton-markdown-files)) |
| 62 | When does the blog launch? | **With the site**, at the same launch switch, even before the first post (planned for December 2026): the blog index shows its empty state until then ([launch breakdown](README.md#launch-breakdown) L.8). **Replaced on 2026-12-04**: the blog launches with its first post |

## Answered on 2026-12-04

| # | Question | Answer |
| --- | --- | --- |
| 58b | Confirm the Nitro stack | **Angular, and Kubernetes · AWS; no React.** Some deployments go through Kubernetes with Helm, plus AWS CloudWatch alerts and Synthetics tests. The timeline's Nitro tech and note come from the vault (#93) |
| 62 | When does the blog launch? (asked again) | **With its first post**, after the site launches. Until then the portfolio hides its links to the blog ([launch breakdown](README.md#launch-breakdown) L.5c, L.8). Replaces the 2026-11-05 answer |
| 76 | Is `resume.pdf` current? | **Updated** to the vault's master résumé of 2026-12-01 (Nitro bullets, the Critical TechWorks RBAC bullet, new skills), rendered from `resume.html` with headless Chrome; no phone number |

## Still open

Not blocking the mockups (placeholders are used):

| # | Question | Placeholder used |
| --- | --- | --- |
| 6 | Contact email to publish | **`hello@marcelramos.com`** (2026-10-29); its forwarding works, tested by Marcel, and the sites use it since 2026-10-30 |
| 19 | Keep filling in [references/portfolio-references.md](references/portfolio-references.md) | — |
