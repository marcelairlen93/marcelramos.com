# Features

Priority: **P0** = launch blocker, **P1** = at launch if possible, **P2** = later.

## Core pages (Paper, 2026-11-02)

Drawn on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD), page "Round 5 · Critique fixes"; specs in [design-system/components.md](design-system/components.md).

| Feature | Priority | Acceptance criteria |
| --- | --- | --- |
| One-page home | P0 | Hero, Impact, How I got here (`#about`), Where I've been (`#experience`), Same craft, any stack (`#stack`), Writing (`#writing`), contact card; all anchors work; content comes from collections |
| Shared header | P0 | Same on both sites: logo + name → portfolio home; Experience · Archive · Blog (the portfolio leaves out Blog until the blog launches, [L.5c](README.md#launch-breakdown)); "Résumé (PDF)" button → `/resume.pdf`; current page marked; static (not sticky) |
| Mobile menu | P0 | ≤768px; big links, résumé and email at the bottom; focus trap; Esc, link click and resize close it; background is `inert`; without JS the links stay in the header |
| Hero | P0 | Name (`h1`) and "Senior Frontend Engineer at Nitro Software · Porto, Portugal" above the tagline; bio; "Download résumé" + email with Copy; full-color portrait with the signature radius |
| Impact | P0 | Four ruled cells with real numbers from the brag document, each with its full one-line source, on mobile too |
| Experience timeline | P0 | Every role newest first, date ranges with en dashes, current role in accent; link to the archive. No tabs, no JS |
| Stack table | P0 | Technology × employer `<table>` with caption, chronological columns (Nitro last), screen-reader text "Yes" for used cells |
| Writing teaser | P0 | One line "First post in December 2026: …" until a post exists; then the latest 3 posts |
| Projects on home | — | **Not shown until a real project ships** (decided 2026-11-02) |
| Email with Copy | P0 | Every email address has a Copy button with a "Copied" confirmation announced to screen readers; without JS only the `mailto:` link shows |
| Contact card | P0 | "Write to me. I answer.", email with Copy, LinkedIn, GitHub, Résumé; at the end of every page on both sites |
| Skip link + focus-visible ring | P0 | First Tab focuses "Skip to content"; every control shows the same accent ring |

## Added for this project

### Temporary "in progress" page — P0 (first deploy)
- Single static page deployed before the full site to test hosting, DNS and HTTPS for `marcelramos.com`. Design: WIP page on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb).
- Content: logo and name, the name with "Senior Frontend Engineer at Nitro Software · Porto, Portugal", "A new site is taking shape here.", a short note about rebuilding the site with an open inbox (no job-search messaging, 2026-11-02), the "Write to me. I answer." card with the email + Copy, LinkedIn and GitHub, and the footer location line.
- In Paper since step 4b.1 ([components.md](design-system/components.md#comingsoon)).
- `noindex` is **not** set (it should be findable by name); replaced by the full site on launch.
- Lives in `apps/wip` as its own Worker. It served `marcelramos.com` until launch (2026-12-05) and is deleted in L.7 ([infrastructure.md](infrastructure.md#launch-switch)).

### Theme — P0
- **Light only** (decided 2026-11-02). No dark theme and no toggle; `color-scheme: light`.
- Passes the contrast table in [design-system/colors.md](design-system/colors.md). Code blocks stay dark on the light page.

Dropped with the Paper redesign (2026-11-02): intro loader, animated hero background, Stacks marquee, experience stat, side rails, numbered sections and project blocks, experience tabs, other-projects grid, scroll reveal, hide-on-scroll header ([open questions #51](open-questions.md)).

### Project archive — P1
- `/archive` lists every non-draft project, newest first, as a table: Year · Project (with an optional case-study link) · Made at · Built with.
- ≤640px: "Made at" folds under the title and "Built with" is hidden.
- Linked from the header, the experience timeline and the footer.

### Blog — P1
- Separate site at **`blog.marcelramos.com`**: `/` list, `/[slug]` posts, `/tags/[tag]`.
- Same header, contact card, footer, fonts and tokens as the main site (one shared header since 2026-11-02: the logo goes to the portfolio home and Blog is the current nav item).
- Blog home: tag filter chips, the latest post as a card, then all posts as rows, then an RSS line.
- `marcelramos.com/blog/*` redirects (301) to the subdomain, from the blog launch (L.8).
- Until the blog launches with its first post, the portfolio hides its Blog and RSS links, the RSS link in its head and the `/blog` redirect ([L.5c](README.md#launch-breakdown)).
- Markdown/MDX with Shiki highlighting (one dark code theme from the code tokens), copy-code button, heading anchors, optional TOC; author box with the résumé.
- Reading time, published/updated dates.
- Drafts visible only in dev.
- RSS feed at `blog.marcelramos.com/rss.xml`, linked in `<head>` and footer of **both** sites.
- Home "Writing" section on the main site shows the latest 3 posts (read from the shared `content/posts` at build time), linking to the subdomain; with none, the Writing teaser line instead.
- Publishing a post rebuilds both sites.
- Projects can link to a post as a case study.

### SEO and sharing — P0
- Per-page `<title>`, meta description, canonical URL. Internal links use the canonical form, with a trailing slash (`/archive/`), so they never go through a redirect.
- `noindex` and no canonical on the 404s and on tag pages with fewer than 3 posts (thin copies of the blog index).
- Open Graph + Twitter card tags with build-time generated images: site name, locale, image size and alt text on every page; on posts also `article:published_time`, `article:modified_time` and `article:tag`.
- `sitemap-index.xml`, `robots.txt`. The blog sitemap gives each post a `lastmod` (`updatedDate`, else `pubDate`) and leaves out tag pages.
- JSON-LD, one `@graph` per page: `WebSite` + `Person` on home, `WebSite` + `Blog` on the blog home, `BlogPosting` on posts. One `Person` with `@id` `https://marcelramos.com/#person` (and `url` `https://marcelramos.com`) is the author everywhere, so both sites name the same person.
- Each site has its own sitemap and `robots.txt`; both are added to Google Search Console as separate properties.

### Footer — P0
- Contact card ("Write to me. I answer.", email with Copy, LinkedIn, GitHub, Résumé), then a legal row: "© Marcel Ramos · Based in Porto, Portugal" and Archive · Blog · RSS links (only Archive on the portfolio until the blog launches, [L.5c](README.md#launch-breakdown)).
- No design credit: Paper isn't derived from another designer's work (2026-11-02).

### 404 page — P1
"This page doesn't exist.", one sentence, "Go home" and "Download résumé", the requested path as `GET /path · 404 Not Found`, and a decorative 404 whose "0" is the logo outline. Same header, contact card and footer; the blog uses the same page.

## Later (P2, not in initial scope)

| Idea | Note |
| --- | --- |
| Analytics | **Done:** Cloudflare Web Analytics, injected at the edge for the whole zone, so each site starts reporting when it gets its custom domain ([infrastructure.md](infrastructure.md#analytics)) |
| View Transitions between pages | Astro `<ClientRouter />` |
| Dark theme | A dark Paper theme, designed on the canvas first (light only at launch) |
| `/uses` page | Hardware, editor, tools |
| Command palette (⌘K) navigation | Nice-to-have |
| Newsletter signup | Needs a third-party service |
| Portuguese translation | Out of scope now (English only); collections keep strings centralized so i18n stays possible |

## Explicitly not doing

- GitHub stars/forks counter in the footer (runtime API call).
- Contact form (mailto is enough; avoids backend and spam handling).
- Any server-side rendering.
