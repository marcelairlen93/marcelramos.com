# Product

<!-- impeccable:product-schema 1 -->

Covers the whole product: the portfolio (`apps/site`, marcelramos.com), the blog (blog.marcelramos.com) and the temporary "new site in progress" page (`apps/wip`). Career facts come from Marcel's Obsidian vault (`knowledge-base/10 Career/`), which is the source of truth for content.

## Platform

web

## Users

Two audiences, and both matter equally:

- **Recruiters and talent partners** at the companies Marcel talks to. They skim for about 30 seconds and want to know the role, the seniority, where Marcel is, how to get the résumé, and how to contact him.
- **Engineering hiring managers and senior engineers.** They spend about 5 minutes judging craft and depth through the experience, projects, writing and the site's own build quality.

Blog readers (frontend engineers who find a post through search or social links) are a secondary audience of the blog.

## Product Purpose

Personal portfolio and blog of Marcel Ramos, Senior Frontend Engineer. It exists to support his next career move: when a recruiter or hiring manager opens it, it should make his case in seconds and show his craft in minutes. Career targets are private and live in the vault (`10 Career/Career intake.md`), never in this repo.

Success means a recruiter or hiring manager opens the résumé or contacts Marcel. The blog's success is a monthly article that shows how he thinks and works.

## Positioning

A frontend specialist who still understands the whole product, and who makes the team around him better. These are the claims no neighbouring portfolio can truthfully copy:

- **Product and business impact at scale.** He helped launch the MVP that replaces an 18-year-old BMW Group platform, and more than 30% of about 10,000 users migrated in the first months with no High or Critical production incidents.
- **Lifting the team.** He went from frontend engineer to Tech Lead and Scrum Master in a year. He mentored juniors to on-call and mid/senior level, taught backend engineers Angular, and introduced a refinement framework that raised velocity 35%. He believes that knowledge that isn't shared has no value.
- **Performance and quality as defaults.** He moved 3,000+ tests from Jest to Vitest, which cut CI from 9 minutes to 2. He treats performance with the same priority as security and makes tests standard. The site itself is a performance and accessibility proof (static, WCAG 2.2 AA, Lighthouse-gated).
- **Design systems and UI craft.** He built design-system work at bolttech and leads frontend architecture (Angular, React).
- **Cross-cultural range.** He is Brazilian (from Recife), has worked in Porto since 2022, has worked across Brazil and Europe, and speaks Portuguese (native) and English (C1). He is learning French and has some Spanish.

The tagline he chose: **"Building products with impact, and lifting the people around me."**

## Operating Context

- Visitors usually arrive from a job application, LinkedIn, VanHack or a résumé link, often on a laptop during screening. Some open it on a phone first.
- The résumé is downloaded as a PDF (`resume.pdf`, A4, 2 pages, built from the vault's master résumé).
- Contact happens by email or LinkedIn. Recruiters often have no desktop mail client configured.
- Since launch (2026-12-05), production shows the portfolio. Before that, the WIP page was the first thing an early recruiter saw.

## Capabilities and Constraints

- **Two static sites, one design system and one repo.** Astro, plain CSS with tokens, and vanilla TypeScript with no UI framework. Hosted on Cloudflare Workers. Details are in `docs/technology.md`.
- **Content comes from the Obsidian vault**, through `pnpm content:sync` into `content/` and then the Astro collections. Wikilinks to unpublished notes block the sync.
- **Sitemap.**
  - Portfolio: home (hero, Impact, About, Experience, Stack, Writing, contact card; Projects returns once a real one ships), `/archive`, `/resume.pdf` and a 404.
  - Blog: post list, posts, tags, RSS, Open Graph images and a 404. See `docs/content-structure.md`.
- **English only.**
- **Public facts:**
  - Name: Marcel Ramos.
  - Email: `hello@marcelramos.com`. This is the only email to publish.
  - GitHub: github.com/marcelairlen93.
  - LinkedIn: linkedin.com/in/marcelsoouza (the slug may change).
- **Location wording (2026-11-02):** "Based in Porto, Portugal." The sites never read like a job search: no relocation, immigration or sponsorship messaging and no target cities. Marcel is at Nitro Software.
- **Experience claim is "6+ years"** of professional experience, full-time since July 2020. Never "8+" (`site.yearsOfExperience` is 6 since 2026-11-02).
- **Employers can be named:**
  - Nitro Software (Senior Frontend Engineer, from 10 Nov 2026)
  - Critical TechWorks / BMW Group
  - bolttech (via Adentis Portugal)
  - Radix, INSOLE, Winner Sports, FITec
  - Radix's client stays unnamed ("a fuel retailer").
- **Undecided:**
  - whether to show languages on the site
  - which personal projects will exist by launch
  - the final LinkedIn slug

## Brand Commitments

- **Voice:** technical, light, detail-oriented. First person, plain words, honest numbers, no buzzwords and no overstatement. Avoid "expert" and "principal". Firm but playful.
- **Logo Concept A** (an M in a rounded square with one cut corner, chosen 2026-10-30) stays. Marcel compared it with five new marks on 2026-11-02 and kept it as the cleanest.
- **Credits:** reference designers are credited in the footer whenever the design is derived from their work.
- **Visual direction: "Paper"** (chosen 2026-11-02 after three rounds on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD)). Light Graphite & Amber surfaces (`#F2F2F2` ground, white surfaces, `#9A4507` accent), clean and professional: hairline rules and mono labels, ruled impact cells, a stack × employer table, pill buttons, and a warm "Write to me. I answer." contact card. Fonts: Bricolage Grotesque, Hanken Grotesk, JetBrains Mono. Light only, with calm motion (hover and focus, plus two authored moments: the 404 corner fold and the copy confirmation). Specced in `docs/design-system/` on 2026-11-02 from Round 5 of the canvas.

## Evidence on Hand

- **Résumé:** `knowledge-base/Attachments/Marcel_Ramos_Resume.pdf` (source `10 Career/Resume/resume.html`), copied to `apps/site/public/resume.pdf` on 2026-11-02. One neutral version, used for the site and for applications. Re-copy it whenever the vault PDF changes.
- **Portrait:** `knowledge-base/Attachments/marcel-ramos-portrait.jpg`, 1200×1200, direct eye contact. Converted to an 800×800 WebP at `packages/ui/assets/me.webp` (2026-11-04, sharp, quality 85); redo it whenever the vault photo changes.
- **Career facts:** `10 Career/Brag document.md`, `Timeline.md`, `Jobs/*.md`, `Interview stories.md`. Use only these numbers. The Core Web Vitals improvement claims were not confirmed and must not be used.
- **Website copy:** `50 Website/site/hero.md`, `about.md`, `contact.md`, approved and published 2026-11-02 (synced to `content/site/`). Since 2026-11-04 also the home section headings and intros (`about.md` fields, `experience.md`, `stack.md`, `writing.md`), moved word for word from the components.
- **Stack list:** 23 items in `10 Career/Career intake.md#stack`.
- **Projects:** the archive lists the work projects from the vault's job notes. Personal apps are planned (ideas in `30 Ideas/Apps/`); each one is published only once it ships, never as a placeholder or an invented entry (2026-11-04).
- **Articles:** none published yet. The plan is one a month. Ideas are in `40 Writing/Ideas/`; the first is "Reference user stories: how we made estimates predictable", then "Jest to Vitest: cutting CI from 9 to 2 minutes" and "The Kafka Streams race condition hiding in one line of the docs".
- **No testimonials, recommendations or press exist.** Do not fabricate any.

## Product Principles

1. **The recruiter's 30 seconds come first.** Role, seniority, current company and location, the résumé and contact must be reachable from every page without hunting.
2. **Proof over adjectives.** Every claim on the site points to a real outcome from the brag document, or it stays out.
3. **The site is a work sample.** Its own performance, accessibility and code quality are part of the pitch. It should feel authored by Marcel, never like a recognisable template.
4. **Honest and current.** Real numbers (6+ years), real status, no placeholder or invented content (an empty section says so honestly, like the Writing teaser), and one consistent set of contact details.
5. **Show the person, not only the engineer.** The team-lifting stance and cross-cultural path are part of the positioning, but private details (the reason for moving, visa specifics, application history) never go on the site.

## Accessibility & Inclusion

WCAG 2.2 AA across both sites: keyboard and visible focus, accessible names, reduced-motion alternatives, works without JS, and touch targets of at least 44px. Enforced by `docs/frontend-guidelines.md`, Playwright + axe and Lighthouse CI.
