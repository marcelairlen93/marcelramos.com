# Content structure

## Sitemap

Two sites, one design system. The blog lives on its own subdomain (decided 2026-10-28). See [technology.md](technology.md#two-sites-one-repo).

### `marcelramos.com` (portfolio)

| Route | Type | Description |
| --- | --- | --- |
| `/` | Page | One-page home with all main sections |
| `/archive` | Page | Table of every project |
| `/og/[...].png` | Endpoint | Build-time Open Graph images |
| `/resume.pdf` | Static file | Downloadable CV |
| `/404` | Page | Not found, with link home |
| `/sitemap-index.xml`, `/robots.txt` | Generated | SEO |
| `/blog`, `/blog/*` | Redirect (301) | → `https://blog.marcelramos.com/*`, in case anyone guesses the path |

### `blog.marcelramos.com` (writing)

| Route | Type | Description |
| --- | --- | --- |
| `/` | Page | All posts, newest first |
| `/[slug]` | Generated | Single post |
| `/tags/[tag]` | Generated | Posts filtered by tag |
| `/rss.xml` | Endpoint | RSS feed of posts |
| `/og/[...].png` | Endpoint | Build-time Open Graph images |
| `/404` | Page | Not found, links to blog home and main site |
| `/sitemap-index.xml`, `/robots.txt` | Generated | SEO |

Pagination of the post list is deferred until there are more than ~20 posts.

## Home page sections

| # | Section | Anchor | Nav label | Heading | Source |
| --- | --- | --- | --- | --- | --- |
| — | Hero | `#top` | — | — | `content/site/hero.md` |
| 01 | About | `#about` | About | About | `content/site/about.md` + photo + "8+ years" stat + Stacks marquee |
| 02 | Experience | `#experience` | Experience | Experience | `jobs` collection |
| 03 | Work | `#work` | Work | Selected work | `projects` where `featured: true` (numbered blocks) |
| — | Other projects | `#projects` | — | More projects | `projects` where `featured: false` and `showOnHome: true` |
| 04 | Writing | `#writing` | Writing ↗ (links to the blog subdomain) | Writing | `posts`, latest 3, linking to `blog.marcelramos.com/[slug]` |
| 05 | Contact | `#contact` | Contact | Contact | `content/site/contact.md` |

Headings are our own short labels (decided 2026-10-28), not v4's phrases.

## Site configuration (`packages/config/site.ts`, shared by both sites)

```ts
export const site = {
  name: 'Marcel Ramos',
  title: 'Marcel Ramos — Frontend Engineer',
  description: '…',
  url: 'https://marcelramos.com',
  blogUrl: 'https://blog.marcelramos.com',
  stack: ['TypeScript', 'React', 'Astro', '…'],   // Stacks marquee; icon slugs from Simple Icons, TBD
  email: '…',                // TBD
  resume: '/resume.pdf',
  locale: 'en-US',
  yearsOfExperience: 8,
  availability: 'Looking for opportunities in Canada',
  socials: [                 // decided: GitHub + LinkedIn only
    { name: 'GitHub', url: 'https://github.com/…', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/marcelsoouza/', icon: 'linkedin' },
  ],
  nav: [
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Work', href: '/#work' },
    { label: 'Writing', href: 'https://blog.marcelramos.com', external: true },
    { label: 'Contact', href: '/#contact' },
  ],
};
```

## Content collections

All content is Markdown/MDX files in the repo-level `content/` folder, validated with Zod schemas. `jobs`, `projects` and `site` are read by the portfolio; `posts` are read by the blog **and** by the portfolio (for "Latest Writing"). Adding a job, project or post means adding one file; no code changes.

### `jobs` — `content/jobs/*.md`

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `company` | string | ✔ | Full name, shown in panel heading |
| `tabLabel` | string | — | Short name for the tab; defaults to `company` |
| `title` | string | ✔ | Role |
| `url` | url | — | Company website |
| `location` | string | — | "Remote", city |
| `start` | date | ✔ | Sorting and display |
| `end` | date \| null | — | `null` = Present |
| `tech` | string[] | — | Optional tags |
| body | Markdown | ✔ | Bullet list of achievements |

Displayed range format: `Jan 2023 — Present`.

```md
---
company: Acme Corp
tabLabel: Acme
title: Senior Frontend Engineer
url: https://acme.example
start: 2023-01-01
end: null
---
- Led the migration of the checkout to …
- Built a design system used by 4 product teams …
```

### `projects` — `content/projects/*.md`

One collection serves featured projects, the cards grid and the archive.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | ✔ | |
| `date` | date | ✔ | Sorting; year shown in archive |
| `description` | string | ✔ (if no body) | Short text for cards |
| `tech` | string[] | ✔ | |
| `github` | url | — | |
| `external` | url | — | Live site |
| `company` | string | — | Archive "Made at" |
| `featured` | boolean | — | Appears in Work section |
| `order` | number | — | Order among featured |
| `cover` | image | featured only | Screenshot, ≥ 1400px wide |
| `coverAlt` | string | featured only | |
| `showOnHome` | boolean | — | Default `true` for non-featured |
| `caseStudy` | reference(`posts`) | — | Links to a blog post (absolute URL on the blog subdomain) |
| `draft` | boolean | — | Excluded from production |
| body | Markdown | — | Longer description for featured |

Archive shows every non-draft project, newest first.

### `posts` — `content/posts/*.{md,mdx}`

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string | ✔ | |
| `description` | string | ✔ | Meta description, list excerpt, RSS |
| `pubDate` | date | ✔ | |
| `updatedDate` | date | — | |
| `tags` | string[] | — | Lowercase slugs |
| `cover` | image | — | Optional header image |
| `draft` | boolean | — | Visible in dev only |
| `ogImage` | string | — | Override generated OG image |
| body | MDX | ✔ | |

Reading time is computed at build time (remark plugin), not stored.

### `site` — singleton Markdown files

`hero.md`, `about.md` (with `skills: string[]` frontmatter), `contact.md`. Keeps all copy out of components.

## Content source: Obsidian vault

Content is written in a private Obsidian vault ([`knowledge-base`](https://github.com/marcelairlen93/knowledge-base), private repo, cloned next to this one). A note is published when its frontmatter has `publish: true` and `collection: jobs | projects | posts | site` (optional `slug`, defaults to the file name); its other fields follow the schemas above.

`pnpm content:sync` (`scripts/sync-vault.mjs`, vault path from `VAULT_PATH`, default `../knowledge-base`):

- Copies each published note to `content/<collection>/<slug>.md`, dropping the vault-only fields (`publish`, `collection`, `slug`, `status`, `type`), empty fields and an H1 that repeats the title.
- Turns `[[note|alias]]` into plain text and copies `![[image.png]]` embeds and `cover` images into `content/<collection>/images/`.
- Writes nothing if any published note is missing a required field, uses an unknown collection or reuses a slug.
- Never deletes; it lists files in `content/` that no published note produced.

Content changes go through a `content/<slug>` branch and a `content: …` PR like any other change.

## Content inventory (to be provided by Marcel)

| Item | Status |
| --- | --- |
| Hero tagline + bio (2–3 sentences) | Needed (draft below) |
| About text (2–4 paragraphs) | Needed |
| Professional photo (square, ≥ 600px) | Needed |
| Jobs: company, role, dates, 3–5 bullets each | Needed |
| 2–4 featured projects with screenshots | Needed |
| 6+ other projects | Needed |
| Resume PDF | Needed |
| Email | Needed |
| GitHub + LinkedIn URLs | Needed (profiles chosen) |
| Years of experience | **8+** ✔ |
| Availability | **Looking for opportunities in Canada** ✔ (location/remote details needed) |
| Tech stack list for the Stacks marquee (10–20 items) | Needed |
| 1–3 initial blog posts (or launch with the section hidden until the first post) | Needed |

## Draft copy (placeholder, to rewrite with Marcel)

- **Overline:** Frontend Engineer
- **Name:** Marcel Ramos (decoder effect)
- **Tagline:** I build interfaces people enjoy using.
- **Bio:** Frontend engineer with 8+ years building fast, accessible web products. Currently at … and looking for my next role in Canada.
- **CTA:** See my work
- **About stat:** 8+ years of experience
- **Contact:** I'm looking for frontend roles in Canada. If you're hiring or want to talk about a project, my inbox is open.
- **Contact button:** Say hello
