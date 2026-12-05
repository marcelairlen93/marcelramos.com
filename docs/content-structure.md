# Content structure

## Sitemap

Two sites, one design system. The blog lives on its own subdomain (decided 2026-10-28). See [technology.md](technology.md#two-sites-one-repo).

### `marcelramos.com` (portfolio)

| Route | Type | Description |
| --- | --- | --- |
| `/` | Page | One-page home with all main sections |
| `/archive` | Page | Table of every project |
| `/og/default.png` | Endpoint | Build-time Open Graph image of every page without its own, on both sites |
| `/resume.pdf` | Static file | Downloadable CV |
| `/404` | Page | Not found, with link home |
| `/sitemap-index.xml`, `/robots.txt` | Generated | SEO |
| `/blog`, `/blog/*` | Redirect (301) | → `https://blog.marcelramos.com/*`, in case anyone guesses the path. From the blog launch (L.8); removed until then, so it doesn't point at a domain that doesn't resolve ([L.5c](README.md#launch-breakdown)) |

### `blog.marcelramos.com` (writing)

| Route | Type | Description |
| --- | --- | --- |
| `/` | Page | All posts, newest first |
| `/[slug]` | Generated | Single post |
| `/tags/[tag]` | Generated | Posts filtered by tag. `noindex` below 3 posts; not in the sitemap |
| `/rss.xml` | Endpoint | RSS feed of posts |
| `/og/<slug>.png` | Endpoint | Build-time Open Graph image of each post. Other blog pages use the portfolio's `/og/default.png` |
| `/404` | Page | Not found, links to blog home and main site |
| `/sitemap-index.xml`, `/robots.txt` | Generated | SEO |

Pagination of the post list is deferred until there are more than ~20 posts.

## Home page sections

Paper layout (2026-11-02, [components.md](design-system/components.md)). No section numbers.

| Section | Anchor | Nav label | Heading | Source |
| --- | --- | --- | --- | --- |
| Hero | `#main` | — | Name (`h1`) | `content/site/hero.md` + photo |
| Impact | — | — | "Impact" (label) | `content/site/impact.md`: the label and four `stats`, from the brag document |
| About | `#about` | — | "How I got here" | `content/site/about.md`: heading, pull quote, caption and paragraphs |
| Experience | `#experience` | Experience | "Where I've been" | `content/site/experience.md` (heading, intro) and the `jobs` collection |
| Stack | `#stack` | — | "Same craft, any stack" | `content/site/stack.md` (heading, intro) and `site.stack` (technology × employer) |
| Writing | `#writing` | — | "Writing" (label) | `content/site/writing.md`: the label, and the "First post in December 2026" line shown until a post exists; then `posts`, latest 3, linking to `blog.marcelramos.com/[slug]` |
| Projects | — | — | — | **Not shown until a real project ships**; the archive (`projects`) is linked from Experience |
| Contact card | — | — | "Write to me. I answer." | `content/site/contact.md`; on every page of both sites |

The header links (Experience · Archive · Blog · Résumé) are the same on both sites, except that the portfolio leaves out Blog until the blog launches ([L.5c](README.md#launch-breakdown)). Headings are our own short labels.

## Site configuration (`packages/config/site.ts`, shared by both sites)

Plain data plus two helpers, in erasable TypeScript only so `scripts/sync-vault.mjs` can import it with Node 24 (no build step).

| Export | What it holds |
| --- | --- |
| `site` | `name`, `role`, `title`, `description`, `url` (`https://marcelramos.com`), `blogUrl` (`https://blog.marcelramos.com`), `email` (`hello@marcelramos.com`), `resume`, `company` (`Nitro Software`), `location` (`Porto, Portugal`), `locale`, `blogTopics` ("frontend, testing and how teams work": the blog lead and meta description, RSS description and author box), `yearsOfExperience: 6` (the description's "6+ years" is built from it), `stack` (`employers` with start years and `technologies` with the employers that used them, for the stack table: 8 rows from the vault job notes since step 4.2; Nitro confirmed 2026-12-04), `socials` (LinkedIn, GitHub, in the contact card's order) |
| `siteUrls(dev)` | `{ url, blogUrl }`: localhost (`:4321`, `:4322`) in dev, production otherwise, so cross-site links work locally |
| `siteNav(urls, blog?)` | Header links shared by both sites, as absolute URLs: Experience (`/#experience`), Archive (`/archive`), Blog (→ blog). Each has an `id` for `aria-current`. `blog: false` leaves out Blog: the portfolio until the blog launches ([L.5c](README.md#launch-breakdown)) |

## Content collections

All content is Markdown/MDX files in the repo-level `content/` folder, validated with the Zod schemas in `packages/content/schemas.ts` (strict: an unknown field is an error, so typos fail the build). `jobs`, `projects` and `site` are read by the portfolio; `posts` are read by the blog **and** by the portfolio (for the home Writing section). Adding a job, project or post means adding one file; no code changes.

### `jobs` — `content/jobs/*.md`

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `company` | string | ✔ | Full name, shown in the Timeline row |
| `title` | string | ✔ | Role |
| `url` | url | — | Company website |
| `location` | string | — | "Remote", city |
| `start` | date | ✔ | Sorting and display |
| `end` | date \| null | — | `null` = Present |
| `tech` | string[] | — | Optional tags; not shown on home (the stack table reads `site.stack`) |
| `note` | string | — | Timeline: short note after the title, or the paragraph under the highlighted role |
| `highlight` | boolean | — | Timeline: the one taller row (the lead role). Default `false` |
| body | — | — | None: jobs are frontmatter only. The sync drops the vault note's body, which holds private detail (decided 2026-11-02) |

Displayed range format: years, `2024–2026`, or `2026–now` for the current role.

```md
---
company: Acme Corp
title: Senior Frontend Engineer
url: https://acme.example
start: 2023-01-01
end: null
note: a short note after the title
---
```

### `projects` — `content/projects/*.md`

One collection serves the archive.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | ✔ | |
| `date` | date | ✔ | Sorting; year shown in archive |
| `description` | string | ✔ (if no body) | Short summary |
| `tech` | string[] | ✔ | |
| `github` | url | — | |
| `external` | url | — | Live site |
| `company` | string | — | Archive "Made at" |
| `caseStudy` | reference(`posts`) | — | Links to a blog post (absolute URL on the blog subdomain) |
| `draft` | boolean | — | Excluded from production; default `false` |
| body | Markdown | — | Longer description |

Archive shows every non-draft project, newest first.

### `posts` — `content/posts/*.{md,mdx}`

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | ✔ | |
| `description` | string | ✔ | Meta description, list excerpt, RSS |
| `pubDate` | date | ✔ | |
| `updatedDate` | date | — | |
| `tags` | string[] | — | Lowercase slugs (`a-z`, `0-9`, `-`) |
| `draft` | boolean | — | Visible in dev only; default `false` |
| `ogImage` | string | — | Replaces the generated `/og/<slug>.png`: a path on the blog or an absolute URL, 1200×630 like the generated ones (the head states that size). Its alt text is the post title, so the image should show the title too |
| body | MDX | ✔ | |

Reading time is computed at build time by a Sätteri mdast plugin (`apps/blog/src/utils/reading-time.ts`, 230 words a minute, at least 1), not stored.

In the body, sections are `##` headings (they get ids and self-links, and a post with 3 or more gets a TOC). A fenced code block names its file with `title`, shown in the caption row next to the language: ````` ```ts title="vitest.config.ts" `````.

### `site` — singleton Markdown files

`hero.md`, `contact.md` and one per home section: `about.md`, `experience.md`, `stack.md`, `writing.md` (since 2026-11-04) and `impact.md` (since 2026-11-05), plus `blog.md`: the blog index's note while it has no posts (since 2026-11-06). Keeps all copy out of components: the body holds the text, and optional fields hold the short strings around it. The site reads a section note with `sectionCopy(id)` (`apps/site/src/utils/section-copy.ts`), which fails the build if the note or its `title` is missing. Link labels and the stack table's caption stay in the components.

| Field | Type | Used by | Notes |
| --- | --- | --- | --- |
| `overline` | string | `hero.md` | Above the name; defaults to `site.role` |
| `name` | string | `hero.md` | Defaults to `site.name` |
| `tagline` | string | `hero.md`, `contact.md` | Hero: the display line under the name and role. Contact: the card title ("Write to me. I answer.") |
| `taglineAccent` | string | `hero.md` | The end of `tagline` shown in the accent color ("lifting the people around me."). Must match the tagline's ending word for word, or the build fails ([open question 64](open-questions.md)) |
| `title` | string | section notes | The section heading ("How I got here", "Where I've been", "Same craft, any stack", "Writing"). Required by the site for these notes |
| `quote` | string | `about.md` | The pull quote |
| `quoteCaption` | string | `about.md` | The line under the pull quote |
| body | Markdown | all | Hero bio, About paragraphs, Contact text, the Experience and Stack intros, the Writing teaser line, the blog index's note |
| `stats` | list | `impact.md` | One ruled cell each: `before`, the accent `mark` (required), `after`, a muted `unit`, `spoken` (read instead of the symbols) and `label` (the source line, required). Quote numbers (`"+35"`) so YAML keeps them as text |

The stack table reads `site.stack` from `packages/config` (`employers` with start years, and `technologies` with the employers that used each), not a content file; its intro sentence is in `stack.md`. `about.md` feeds the home "How I got here" section ([open question 59](open-questions.md)).

### Shared code (`packages/content`)

| File | What it holds |
| --- | --- |
| `schemas.ts` | `jobSchema`, `projectSchema(post)`, `postSchema`, `siteSchema`. The site passes in Astro's `reference("posts")`, which only exists inside an Astro build |
| `helpers.ts` | `isVisible(entry, dev)` (drafts only in dev), `byDateDesc(getDate)`, `formatDate(date)`, `isoDate(date)` (`2023-01-01`, for `<time datetime>`), `contactTitle(entry)` (the contact card title from `contact.md`, for both apps' layouts), `postListItem(post, href)` (a post's PostListItem props; each app passes its own URL) |
| `required.ts` | `requiredFields()`: each collection's required fields, read from the schemas. `scripts/sync-vault.mjs` uses it, so the sync and the sites can't disagree |

`pnpm test:unit` (`tests/unit/`) checks every file in `content/` against the schemas, that `caseStudy` posts exist, and the helpers. It also runs the sync against two fixture vaults in `tests/fixtures/` (one where every link resolves, one where each rule fails) and writes into a temporary folder.

## Content source: Obsidian vault

Content is written in a private Obsidian vault ([`knowledge-base`](https://github.com/marcelairlen93/knowledge-base), private repo, cloned next to this one). A note is published when its frontmatter has `publish: true` and `collection: jobs | projects | posts | site` (optional `slug`, defaults to the file name); its other fields follow the schemas above. Job notes are copied as frontmatter only; their body stays in the vault.

`pnpm content:sync` (`scripts/sync-vault.mjs`, vault path from `VAULT_PATH`, default `../knowledge-base`; output folder from `CONTENT_DIR`, default `content/`):

- Copies each published note to `content/<collection>/<slug>.md`, dropping the vault-only fields (`publish`, `collection`, `slug`, `status`, `type`, `source`), empty fields and an H1 that repeats the title.
- Copies `![[image.png]]` embeds into `content/<collection>/images/`. Only image files can be embedded; embedding a note or any other file fails the sync.
- **Wikilinks** (rule decided 2026-10-30): `[[Note]]`, `[[Note|alias]]`, `[[Note#Heading]]` and `[[folder/Note]]` (names match case-insensitively, like Obsidian) become Markdown links **only when the target note exists and has `publish: true`**. Posts link to `blog.marcelramos.com/<slug>/` (plus the heading anchor), projects to `marcelramos.com/archive/#<slug>`; jobs and site notes have no page, so a link to one becomes its alias or name. A link to a missing or unpublished note **fails the sync** with the note, line and link, so the sentence gets reworded (or the target published first). No plain-text fallback, so no private note name ever reaches `content/`. `[[#Heading]]` links to a heading in the same note. Obsidian comments (`%% … %%`, also over several lines) are removed with any links inside them. Wikilinks inside inline code and fenced code blocks are left as written, so a post can show the syntax.
- `caseStudy: "[[Post note]]"` in a project becomes that post's slug; it fails the sync unless the target is a published post.
- Writes nothing if any published note is missing a required field, uses an unknown collection, reuses a slug or links to an unpublished note.
- Never deletes; it lists files in `content/` that no published note produced.

Content changes go through a `content/<slug>` branch and a `content: …` PR into `development` like any other change. Phase 2 replaces the last placeholder entries on `development`: the jobs are real since 2.1, and since 2.2 `content/posts/` holds only real posts (none yet; a `.gitkeep` keeps the folder). Since 2.3 the archive lists only built work: the app ideas stay unpublished in the vault until they ship, and the `placeholder` field is gone. The sync lists any file in `content/` with no vault source; that list should now stay empty.

The fake posts (every name starts with "Placeholder": 3 posts + 1 draft, one of them MDX) live in `tests/fixtures/posts/`. Both apps read posts from `postsDir` (`packages/content/helpers.ts`): `content/posts`, or the folder in `POSTS_DIR`. `pnpm build:fixtures` (`scripts/build-fixtures.mjs`) builds `site` and `blog` from the fixtures into `dist-fixtures/`, which the `site-posts` and `blog-posts` Playwright projects and the blog's post-page Lighthouse run test. It is never deployed.

## Content inventory

| Item | Status |
| --- | --- |
| Hero tagline + bio (2–3 sentences) | **Done** ✔ (vault `50 Website/site/hero.md`, approved 2026-11-02; bio rewritten 2026-11-06 so it no longer repeats the role line) |
| About text (2–4 paragraphs) | **Done** ✔ (vault `50 Website/site/about.md`, approved 2026-11-02) |
| Professional photo (square, ≥ 600px) | **Done** ✔ (vault portrait, 800×800 WebP in `packages/ui/assets/me.webp`, 2026-11-04) |
| Jobs: company, role, dates, Timeline note | **Done** ✔ (seven vault notes in `50 Website/jobs/`, synced 2026-11-04; Critical TechWorks highlighted) |
| 2–4 featured projects with screenshots | Not needed: the home has no Projects section, and project and post covers and the `featured`, `order` and `showOnHome` fields were dropped (2026-11-04) |
| 6+ other projects | **Done** ✔ (10 work projects in the archive, from the vault's `50 Website/projects/`; personal apps only once they ship) |
| Resume PDF | **Done** ✔ (`apps/site/public/resume.pdf`, from the vault, 2026-11-02) |
| Email | **`hello@marcelramos.com`** ✔ |
| GitHub + LinkedIn URLs | **Done** ✔ (`site.socials`; the LinkedIn slug may still change) |
| Years of experience | **6+** ✔ (full-time since Jul 2020) |
| Location | **"Based in Porto, Portugal."** ✔ No job-search, relocation or sponsorship messaging (2026-11-02) |
| Tech stack list for the stack table (8–12 items, with employers) | **Done** ✔ (`site.stack`, 8 rows; the Nitro column confirmed 2026-12-04, open question 58b) |
| 1–3 initial blog posts (or launch with the section hidden until the first post) | Needed: none yet. The home shows the Writing teaser and the blog index its own note (`blog.md`) until the first post (planned for December 2026) |

## Draft copy (superseded)

Superseded by the approved copy in `content/site/` (2026-11-02) and the Paper mockups:

- **Name and role:** Marcel Ramos · Senior Frontend Engineer at Nitro Software · Porto, Portugal
- **Tagline:** Building products with impact, and lifting the people around me.
- **Bio:** I'm Marcel, a Senior Frontend Engineer with 6+ years building web products, from startups to the BMW Group. Based in Porto, Portugal, and currently at Nitro Software.
- **Hero button:** Download résumé
- **Contact:** Write to me. I answer.
