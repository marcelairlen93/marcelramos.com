# Features

Priority: **P0** = launch blocker, **P1** = at launch if possible, **P2** = later.

## Core (from the v4 reference)

| Feature | Priority | Acceptance criteria |
| --- | --- | --- |
| One-page home with numbered sections | P0 | Sections render in order with `01.`–`05.` numbering from CSS counters; all anchors work; content comes from collections |
| Sticky header with lean nav (no numbers) + Resume | P0 | Shrinks after 50px, hides on scroll down, shows on scroll up; Resume opens `/resume.pdf` in a new tab |
| Mobile menu | P0 | ≤768px; focus trap; Esc, outside click, link click and resize close it; background is `inert` |
| Side rails | P0 | Socials left, vertical email right, hidden ≤768 with socials moving to footer |
| Hero | P0 | Full-height; "Frontend Engineer" overline, name with decoder effect, tagline, bio, "See my work" button; staggered entrance. Layout in [references/hero-and-header-inspiration.md](references/hero-and-header-inspiration.md#chosen-direction) |
| About with photo | P0 | Duotone photo with hover reveal; "8+ years of experience" stat; Stacks marquee instead of a skills list (no bento) |
| Experience tabs | P0 | Full WAI-ARIA tabs keyboard support; vertical/horizontal layouts; no layout jump; no-JS fallback |
| Featured projects | P0 | Hamish-style numbered blocks (`01`–`0n`) with drawing divider, alternating sides, device-frame previews; stacked on mobile |
| Other projects grid | P0 | 6 shown, Show More/Less; whole-card click; hover lift |
| Contact | P0 | `mailto:` button |
| Scroll reveal | P1 | Runs once; disabled with reduced motion; content visible without JS |
| Skip link + focus-visible ring | P0 | First Tab focuses "Skip to content" |

## Added for this project

### Temporary "in progress" page — P0 (first deploy)
- Single static page deployed before the full site to test hosting, DNS and HTTPS for `marcelramos.com`. Design: WIP page on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb).
- Content: "New site in progress" status, "Frontend Engineer" overline, name with decoder, "Something new is taking shape here.", short note about rebuilding the site and looking for roles in Canada, "Say hello" `mailto:` button, GitHub + LinkedIn, footer with © year and email (`marcel.ramos.dev@gmail.com` until the `marcelramos.com` mailbox exists).
- Uses the real tokens, fonts, logo and theme toggle; hero gradient field at L1 (CSS) weight.
- `noindex` is **not** set (it should be findable by name); replaced by the full site on launch.
- Lives in `apps/wip` as its own Worker on `marcelramos.com` until launch ([infrastructure.md](infrastructure.md#launch-switch)).

### Intro loader — P1
- Shows the logo drawing animation once per browser session on the home page.
- ≤ 1.8 s; never shown with reduced motion or without JS.
- Hero and nav entrance start when it finishes.

### Animated hero background — P1
Reference: [Hamish Williams](references/hamish-williams.md).
- **Flowing gradient field** (decided 2026-10-28) behind the hero text, no defined shape; flows slowly and bends toward the pointer (spring easing).
- Weight level not decided: prototype L1 (CSS) and L2 (2D shader) first; real 3D only if needed ([options](references/hero-and-header-inspiration.md#background-weight-options)).
- Uses the active theme's accent colors and updates on theme change.
- Loaded after first paint (`requestIdleCallback` or after the loader); a static CSS gradient/SVG is shown first and stays if WebGL is unavailable.
- Renders only while the hero is in view; one static frame with reduced motion; no pointer tracking on touch devices.
- Hero text stays readable over it (contrast checked against the brightest frame).
- Budget: ≤ 25 KB gzipped extra JS, not counted in the 10 KB core budget; no effect on LCP (LCP element is the name text).

### Stacks marquee — P1
Reference: [Nelson Lai](references/nelson-lai.md#stacks-srccomponentshomestacks-cardtsx).
- In the About section, **not in a card/bento**: two full-width rows of tech icons + names scrolling in opposite directions, CSS-only. Replaces the skills list.
- Pauses on hover and keyboard focus; reduced motion shows a static wrapped grid.
- Icons have accessible names (visually hidden list of the tech names); duplicated items for the loop are `aria-hidden`.
- Items come from `site.stack`.

### Experience stat — P0
- "8+ years of experience" shown as a large number in the About section, from `site.yearsOfExperience`.
- Replaces the Coding hours card (no WakaTime, decided 2026-10-28).

### Light/dark theme — P0
- Defaults to OS preference; toggle in header and mobile drawer persists the choice.
- No flash of the wrong theme on load (inline head script).
- The choice is shared between `marcelramos.com` and `blog.marcelramos.com` (cookie on `.marcelramos.com`; `localStorage` alone is per subdomain).
- Both themes pass the contrast table in [design-system/colors.md](design-system/colors.md).
- Code blocks, duotone images and favicon adapt to the theme; OG images stay dark.

### Project archive — P1
- `/archive` lists every non-draft project, newest first, as a table.
- Columns collapse on small screens.
- Linked from the projects section and the footer.

### Blog — P1
- Separate site at **`blog.marcelramos.com`**: `/` list, `/[slug]` posts, `/tags/[tag]`.
- Same header, footer, fonts and tokens as the main site. Logo links to the blog home, and a "marcelramos.com" link returns to the portfolio. No side rails on the blog (reading focus); socials in the footer.
- `marcelramos.com/blog/*` redirects (301) to the subdomain.
- Markdown/MDX with Shiki highlighting (dual theme), copy-code button, heading anchors, optional TOC.
- Reading time, published/updated dates.
- Drafts visible only in dev.
- RSS feed at `blog.marcelramos.com/rss.xml`, linked in `<head>` and footer of **both** sites.
- Home "Writing" section on the main site shows the latest 3 posts (read from the shared `content/posts` at build time), linking to the subdomain; hidden automatically if there are none.
- Publishing a post rebuilds both sites.
- Projects can link to a post as a case study.

### SEO and sharing — P0
- Per-page `<title>`, meta description, canonical URL.
- Open Graph + Twitter card tags with build-time generated images.
- `sitemap-index.xml`, `robots.txt`.
- JSON-LD: `Person` on home, `BlogPosting` on posts (with `author.url` = `https://marcelramos.com`), `Blog` on the blog home.
- Each site has its own sitemap and `robots.txt`; both are added to Google Search Console as separate properties.

### Footer — P0
- "Designed & built by Marcel Ramos", "Inspired by Hamish Williams and Brittany Chiang" links (both authors ask for credit when their designs are reused), RSS link, socials on mobile.

### 404 page — P1
Big "404", short message, "Go home" button. Same layout chrome.

## Later (P2, not in initial scope)

| Idea | Note |
| --- | --- |
| Analytics | **Decided:** Cloudflare Web Analytics, added at launch ([infrastructure.md](infrastructure.md#analytics)) |
| View Transitions between pages | Astro `<ClientRouter />`; check that it doesn't conflict with loader and scroll scripts |
| `/uses` page | Hardware, editor, tools |
| Command palette (⌘K) navigation | Nice-to-have |
| Newsletter signup | Needs a third-party service |
| Portuguese translation | Out of scope now (English only); collections keep strings centralized so i18n stays possible |

## Explicitly not doing

- GitHub stars/forks counter in the footer (runtime API call).
- Contact form (mailto is enough; avoids backend and spam handling).
- Any server-side rendering.
