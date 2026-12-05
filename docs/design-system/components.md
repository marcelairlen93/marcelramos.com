# Components

Specs for every UI component in the Paper direction. "JS" means the component needs a client script; everything else is plain HTML + CSS generated at build time. Every page works without JS.

Every component follows the [frontend guidelines](../frontend-guidelines.md). When a component needs to look or behave differently somewhere, add a variant (a typed prop) to its spec here instead of creating a near-copy.

The drawn reference for each component is on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD), page "Round 5 · Critique fixes". Hover, focus, pressed and current states are on its **interaction-states sheet**; the table under each component here repeats the values.

**Shared rules:**
- Focus: `outline: 2px solid var(--color-accent); outline-offset: 3px` on `:focus-visible`, for every control.
- Transitions: `--transition-colors` ([motion.md](motion.md)); none with reduced motion.
- Targets: at least 44 × 44px.
- Icons: the `Icon` component (drawn SVG, 2px stroke), never Unicode arrows or emoji.

## Inventory

| Component | Where | JS |
| --- | --- | --- |
| PageShell | Every page of both sites (`packages/ui`): head with the RSS link (unless `blogLinks` is off), the Open Graph image (default `https://marcelramos.com/og/default.png`, alt "Marcel Ramos, Senior Frontend Engineer"), and optional `article` meta, `noindex` and JSON-LD, SkipLink, SiteHeader, `main`, ContactCard, Footer. Each app's `BaseLayout` wraps it with the contact copy. `blogLinks` (default on) drives the header Blog link, the footer Blog and RSS links and the RSS link in the head; the portfolio's `BaseLayout` turns it off until the blog launches (L.5c, L.8) | — |
| SkipLink | All pages | — |
| SiteHeader + NavLink | All pages, both sites | — |
| Logo | Header, favicon, OG images | — |
| Brand | SiteHeader, WIP page | — |
| NameRole | Hero, WIP page | — |
| MobileMenu | Header ≤ 768 | ✔ |
| Button (primary / secondary / dark pill) | Everywhere | — |
| IconButton | Mobile menu toggle (styled inside `MobileMenu.astro` until a second use) | — (toggle via MobileMenu) |
| EmailCopy | Hero, contact card, mobile menu | ✔ (progressive) |
| TextLink / BackLink (`TextLink.astro`, `variant="back"`) | Experience, Writing, archive, post and tag pages | — |
| SectionLabel | Home, blog, post TOC | — |
| Hero | Home | — |
| ImpactGrid | Home | — |
| AboutSection | Home | — |
| Timeline | Home | — |
| StackTable | Home | — |
| WritingTeaser + WritingNote | Home; WritingNote also on the blog index with no posts | — |
| ArchiveTable | `/archive` (`apps/site/src/components/ui/`) | — |
| TagChip + TagFilter | Blog index, tag pages, post header | — |
| FeaturedPost | Blog index (`apps/blog/src/components/`) | — |
| PostListItem + PostList | Home Writing, blog index, tag pages | — |
| ListPage | Blog index and tag pages (`apps/blog/src/components/`): their shared stack | — |
| PostLayout (header, prose, code block, pull quote, author box, prev/next, TOC) | Blog `/[slug]`; AuthorBox, PostNav, PostToc and CodeCopy in `apps/blog/src/components/` | Copy-code button, TOC current item |
| ContactCard | End of every page | (EmailCopy) |
| Footer (legal row) | All pages | — |
| NotFound | 404 on both sites | — |
| Icon | Everywhere | — |
| ComingSoon | `apps/wip` until launch | — |

Removed with the previous direction (2026-11-02): ThemeToggle, SideRail, Loader, HeroBackground / HeroField, decoder text, StacksMarquee, SectionHeading (numbered), Divider, ExperienceTabs, FeaturedProject blocks, ProjectCard grid, ExperienceStat, About + duotone photo. The Contact section becomes the ContactCard.

---

## SkipLink
First focusable element, "Skip to content" → `#main`. Off-screen until focused, then shown 12px from the top-left as an `inverse` pill (white text, weight 600, `10px 18px`). Every page has one.

## SiteHeader + NavLink
One header for **both sites** (decided 2026-11-02; replaces the blog-specific header).
- Layout: inside the page container, 22px vertical padding, 1px `border` rule below. Logo + "Marcel Ramos" left (one link, `aria-label="Marcel Ramos, home"`, always to the portfolio home). Right: `nav aria-label="Main"` with NavLinks **Experience · Archive · Blog**, then a primary Button **Résumé (PDF)**. Until the blog launches, the portfolio leaves out Blog ([L.5c](../README.md#launch-breakdown)): its header reads Experience · Archive.
- Links: Experience → `https://marcelramos.com/#experience`, Archive → `/archive/`, Blog → `https://blog.marcelramos.com` (same tab, no ↗ icon), Résumé → `/resume.pdf` (opens in the same tab; the PDF viewer has its own back).
- Static, not sticky. No scroll script.
- ≤ 768: 12px vertical padding; logo + name, a compact primary "Résumé" button (Button `compactOnMobile`, 8px gap) and the IconButton that opens the MobileMenu. The Résumé button hides while the menu is open, since the panel offers "Download résumé".

| NavLink state | Style |
| --- | --- |
| Default | `text`, 16px, 44px tall, `0 14px` padding, pill |
| Hover | `surface-hover` fill, `text-strong` |
| Pressed | `surface-active` fill |
| Focus-visible | Ring only, no fill |
| Current (`aria-current="page"`) | `surface` fill, inset 1px `border`, `text-strong`. Archive on `/archive`, Blog on every blog page. No current item on the home page |

## Brand
The Logo and "Marcel Ramos" (Display 700, 18px, `text-strong`) as one home link, `aria-label="Marcel Ramos, home"`, 44px tall; the logo is 38px (34px ≤ 768). Prop: `href` (the portfolio home). Used by SiteHeader and the WIP page.

## NameRole
The hero's `hgroup`: the `h1` name and the role line "{role} at {company} · {location}" ([typography.md](typography.md#hero)), the location part in `text-muted`. Props: `id` (for `aria-labelledby`), optional `name` and `role` (the hero passes the values from `hero.md`); company and location come from `packages/config`. Used by the Hero and the WIP page.

## Logo
SVG component, decorative inside the brand link (`aria-hidden`); the link carries the accessible name. Stroke `currentColor` (accent). See [logo-and-identity.md](logo-and-identity.md).

## MobileMenu
- In `packages/ui` (`MobileMenu.astro`), rendered by SiteHeader after the Résumé button: the toggle and the panel, so both sites get it. It lists the header's links (prop `nav`), so it leaves out Blog wherever the header does.
- Toggle: IconButton in the header, `aria-expanded`, `aria-controls="mobile-menu"`, label "Open menu" / "Close menu". Closed: bars icon (two lines), `surface` with `border`. Open: close icon on `inverse`.
- Panel: full width under the header (fixed; its top is the header's bottom edge, measured on open), `bg` background, filling the viewport height, `--z-menu`. Links stacked as 68px rows with hairlines: **Experience, Archive, Blog**, each in Display 700 32px with an arrow icon in `text-muted`. The current page (`aria-current="page"`) gets the NavLink's current style, `surface` fill with an inset 1px `border` ring as a pill, plus `accent` text and arrow, so color is never the only cue (WCAG 1.4.1; accent on `text-strong` is only ~2.8:1). The pill extends 16px past the text on each side, so the words stay aligned with the other rows.
- Bottom (thumb zone): primary "Download résumé" (52px), EmailCopy, then LinkedIn and GitHub as plain text links.
- Behavior: focus moves to the first link; Tab cycles through the header (home link, toggle, panel) and wraps; `Esc` closes and returns focus to the toggle; a link click closes; resizing above 768 closes; the rest of the page is `inert`; body scroll locked.
- Without JS: the nav links stay visible in the header row (they wrap), and the toggle is hidden. CSS decides this with `@media (scripting: enabled)`, so there is no layout shift; browsers without that media feature (Safari 16) get the no-JS layout.
- Script: about 0.6 KB gzipped, inlined by Astro.

## Button
Rendered as `<a>` or `<button>` depending on `href`. Text 16px, 44px tall (`large`: 52px), `0 22px` padding, pill, optional leading icon (download, arrow) at 16–18px. A `class` from the parent (for margins) is merged in.

| Variant | Default | Hover | Pressed | Use |
| --- | --- | --- | --- | --- |
| `primary` | `accent` fill, `on-accent` text, weight 600 | `accent-hover` | `accent-active` | Résumé, Go home. One per view |
| `secondary` | `surface` fill, 1px `border`, `text-strong`, weight 500 | Border `border-strong` | `surface-hover` fill | Download résumé on the 404, Subscribe via RSS, author box |
| `dark` | `on-warm` fill, `warm` text, weight 500 | `accent` fill, white text | `warm-text` fill | Only on the ContactCard: LinkedIn, GitHub, Résumé (PDF) |

Props: `variant`, `size` (`default` | `large`), `compactOnMobile` (15px text and `0 18px` padding at ≤ 768, used by the header's Résumé), `icon`, `href`. External links (LinkedIn, GitHub) open in the same tab.

## IconButton
44 × 44 circle, `surface`, 1px `border`, `text-strong` icon at 20px. Hover: border `border-strong`. Pressed: `surface-hover`. Expanded (menu open): `inverse` fill with the close icon. Always has `aria-label`.

## EmailCopy
The address and a copy button joined in one pill (critique fix 2026-11-02: recruiters often have no mail client, so `mailto:` alone fails them).
- Markup: a wrapper `span` with the `mailto:` link (`hello@marcelramos.com`, mono 15px, `text-strong`) and a `<button type="button" aria-label="Copy email address">` with the copy icon and the word "Copy" (14px, weight 500, `text`), separated by a 1px `border`. A visually hidden `role="status"` element sits next to it.
- 44px tall (52px in the hero), `surface` fill, 1px `border`, pill. Two tab stops. The border is an inset outline, so both halves get the full height.
- At ≤ 480px the copy button shows only its icon, so the address fits on one line. Where the pill is still too narrow (the ContactCard at 320px), the address breaks after the `@` (`<wbr>`), never mid-word.
- On the ContactCard it keeps the white fill on cream.

| State | Link half | Copy half |
| --- | --- | --- |
| Hover | Underline, offset 4px | `bg` fill, `text-strong` |
| Pressed | — | `surface-hover` fill |
| Focus-visible | Ring on that half | Ring on that half |
| Copied | — | Copied icon + "Copied" in `accent` for 2s, drawn by the [copy confirms](motion.md#authored-moments) moment, label "Email address copied"; the status element announces "Copied" |

- JS: `navigator.clipboard.writeText`. Without JS or without clipboard access the copy button is hidden and the mailto link remains. The code block's copy button repeats this script on purpose: a module shared by both becomes a separate chunk that Astro no longer inlines, which pushed the post LCP over the 2.0 s budget (2026-11-04).
- Props: `size` (`default` 44px | `large` 52px), `width` (`auto` | `full`: stretches the pill and centers the address, used in the mobile menu).

## TextLink / BackLink
One component in `packages/ui` (`TextLink.astro`), a link on its own line. Props: `href`, `variant` (`forward` by default | `back`), `class`; the label is the slot. Both are 44px tall, weight 500, `accent`, underline offset 4px; hover `accent-hover`, pressed `accent-active`, focus ring with 4px radius.
- **TextLink** (`forward`): 1px underline, 2px on hover, and a trailing arrow icon ("Every project in the archive →", "Read the case study →").
- **BackLink** (`back`): "All posts" with a leading arrow-left icon, 16px text, no underline at rest, underlined on hover (post and tag pages).

## SectionLabel
The mono uppercase `h2` described in [typography.md](typography.md#section-label), in `packages/ui` (`SectionLabel.astro`). Props: `id` (for `aria-labelledby`), `size` (`default`: 14px, 13px at ≤ 768 | `small`: 12px everywhere, the post TOC), `class`.

## Hero
Home only, inside the container, `80px` top / `96px` bottom.
- Text column: `h1` name → role line → tagline (display, accent end from `taglineAccent`) → bio → actions. See [typography.md](typography.md#hero).
- Actions: primary Button `large` "Download résumé" (download icon) + EmailCopy (52px). Stacked full width on mobile.
- Portrait: a plain wrapper (no `<figure>`: there is no caption) with the real photo (`astro:assets`, AVIF/WebP, responsive sizes), `aspect-ratio: 1`, `--radius-signature`, max 340px; alt "Marcel Ramos smiling at the camera". On mobile it shrinks to a 96px avatar beside the name and role (`20px 20px 20px 46px` radius).
- Copy comes from `content/site/hero.md`.

## ImpactGrid
Home section labelled "Impact" (SectionLabel). A `<dl>` of 4 ruled cells (`auto-fit`, min 250px; 2 × 2 on mobile): each cell is a `div` with the label as `dt` and the numeral as `dd`, shown numeral first.
- Numeral: Display 800, `stat` size, `text-strong`, with the meaningful symbol in `accent` (`9→2 min`, `30%+`, `+35%`); a zero outcome is fully `accent` (`0`). Units in Display 600 24px `text-muted`.
- Label: one sentence that names the source of the number ("CI time after moving 3,000+ tests from Jest to Vitest"). Mobile keeps the full sentence at 14px; no shortened labels. The label must read on its own, never as the end of a sentence that starts with the number, because screen readers hear the `dt` first. A numeral whose symbols don't read well gets `spoken` text ("More than 30 percent").
- Numbers come only from the brag document ([PRODUCT.md](../../PRODUCT.md#evidence-on-hand)).

## AboutSection
Home section "How I got here" (`id="about"`), between ImpactGrid and Timeline (decided 2026-11-02). Same two-column layout as the other sections.
- Left: `h2` (`heading` size), then a 1px rule and a `<figure>` with the pull quote from `about.md`'s `quote` ("Knowledge that isn't shared has no value.") (Display 600, `--font-size-quote` 26–32px, `text-strong`, not accent: the tagline keeps the page's one accent phrase) and a `figcaption` in `text-muted` 16px from `quoteCaption`: "Why I mentored juniors to on-call and mid/senior level, and taught backend engineers Angular."
- Right: the paragraphs of `content/site/about.md` at body size, max 680px. The last paragraph ("Outside work…") renders as a separate line under a 1px rule, 16px `text-muted`; its bold lead-in "**Outside work:**" (in the vault's `about.md`) is `text-strong` weight 600.
- Mobile: one column in the same order (heading, quote, paragraphs, outside-work line).
- Because the story covers Recife → Porto, the Timeline intro starts at "Many stacks along the way…".

## Timeline
Home section "Where I've been" (`id="experience"`): intro column (heading and paragraph from `content/site/experience.md`, TextLink "Every project in the archive →") + an `<ol>` of roles, newest first, between hairlines.
- Row (the `<li>` itself, no `<article>`): year range (`2024–2026`, `2026–now`, each year in a `<time>`; mono `sm`, `accent` for the current role) + `h3` "Role · Company" (19px, weight 600, `text-strong`) with the job's optional `note` after " — " in `text-muted`, weight 400.
- One highlighted row (`highlight: true`; the lead role, currently Critical TechWorks) is taller: 22px title, with the `note` as a paragraph below it.
- Mobile shows every role, including the oldest; the date sits above the title.
- Replaces ExperienceTabs: no tabs, no JS.

## StackTable
Home section "Same craft, any stack" (`id="stack"`) on the full-bleed `surface` band.
- Real `<table>` with a visible `<caption>` ("Where I used each technology in production", mono 13px `text-muted`). Columns: Technology, then one per employer in chronological order with name and start year (INSOLE 2019, Radix 2021, bolttech 2022, BMW Group 2024, Nitro 2026). Rows: technologies from `site.stack`.
- Cell "used": a 14px `accent` square with `--radius-mark` (`aria-hidden`) plus visually hidden "Yes". "Not used": a 6px `mark-off` dot (`aria-hidden`) plus visually hidden "No", so screen readers never announce a blank cell.
- Rows separated by hairlines; `tabular-nums`; inside an `overflow-x: auto` box with `min-width: 560px` on desktop.
- Mobile (≤ 640): no band; the table sits inside a white `--radius-lg` box with full employer names in 12px headers (no abbreviations, no years), and a visually hidden "Technology" header.
- Nitro's column was confirmed by Marcel on 2026-12-04: Angular, and Kubernetes · AWS (Helm deployments, CloudWatch alerts and Synthetics tests); no React.

## WritingTeaser
Home, `id="writing"`. Shown while no post is published (decided 2026-11-02): one ruled row with the SectionLabel "Writing" and one sentence from `content/site/writing.md`, "**First post in December 2026:** Reference user stories, how we made estimates predictable. One a month after that, on the blog." Not a link. The sentence is **WritingNote** (`packages/ui`): the rendered `writing.md` passed in as the slot, `text-strong`, its bold lead-in semibold; props: `class`. The slot is a rendered site note: `writing.md` here, `blog.md` on the empty blog index. Once posts exist it becomes a list of the latest 3 PostListItems plus a TextLink to the blog.

Projects have **no home section** until a real one ships; the archive link in the Timeline covers them.

## ArchiveTable
`/archive`, under the `h1` "Every project so far" and a lead paragraph ("Products from every team I've been on, newest first. Client work stays private, so most have no public link.").
- Columns: Year (mono, `accent`) · Project (`th scope="row"`, weight 600, `text-strong`; an optional TextLink below it, e.g. "Read the case study →") · Made at · Built with (mono 14px `text-muted`, joined with ` · `). No separate link column.
- Caption visually hidden ("Every project, newest first"). Hairline rows; closing hairline under the last row.
- Row hover and `:focus-within`: `surface` fill. Rows aren't links themselves.
- ≤ 640: two columns (Year · Project), with "Made at" under the title in 14px `text-muted` and the link below that; "Built with" is hidden.
- Each row's `id` is the project slug, the target of `/archive/#<slug>` links from the vault.
- The scroll box is a focusable `role="region"` named by the caption, so it can be scrolled by keyboard on mid widths (the rows have no links).
- The page title and lead use the shared `.page-title` and `.page-lead` classes from `global.css`, like the 404.

## TagChip + TagFilter
- **TagChip** (`packages/ui`): mono 14px, `warm-text` on `warm`, pill, 44px tall, `0 16px` padding. Hover `warm-hover`, pressed `warm-active`, focus ring. Links to `blog.marcelramos.com/tags/[tag]/`. Props: `href`, `current`.
- **TagFilter** (`apps/blog/src/components/`): `nav aria-label="Filter by tag"` with "all" plus the 8 most used tags (most posts first, then alphabetical; a tag page always shows its own tag). Current: `aria-current="page"`, `inverse` fill: "all" on the blog home, the tag on its tag page.
- **Tag page** (`/tags/[tag]/`, composed from existing parts, 2026-11-03): BackLink "All posts", `.page-title` "Posts tagged [tag]", `.page-lead` "[n] posts, newest first.", the TagFilter, a PostList (in a section labelled by a visually hidden `h2` "Posts", so it doesn't repeat the `h1`), then the RSS line.
- In the post header, tags are a `<ul aria-label="Tags">` of TagChips. In list rows and the latest-post card, tags are plain mono text (not links), so rows have one target.

**Blog index header** (with or without posts, 2026-11-06): the `h1` "Blog" (`<title>` "Blog · Marcel Ramos", matching the nav) and the `.page-lead` "By Marcel Ramos, Senior Frontend Engineer. Once a month, about [blogTopics], with real numbers from real projects." It is the only place that states the cadence.

**Blog index with no posts** (composed from existing parts, 2026-11-04): the header, then WritingNote (the sentence from `content/site/blog.md`, the first two titles, no label or hairlines) and the RSS line. No TagFilter, no Latest or All posts sections.

## FeaturedPost
Blog index, under the SectionLabel "Latest": the newest post as a white card (`--radius-xl`, 1px `border`, `40px 44px` padding; `--radius-lg` and `28px 24px` at ≤ 768px). Meta line (mono `sm`: date · reading time · tags), title (Display 700, `--font-size-heading-card`, 42px on desktop, link), description, and "Read the post →" (`aria-hidden`; the title link is stretched over the card). Hover: border `border-strong`, title `accent` + underline, arrow moves 4px. Focus: ring around the card.

## PostListItem
In `packages/ui`. Props: `href`, `title`, `description`, `date`, `tags` (names). Renders an `<article>` with an `h3` title; the parent supplies the list.
- Row between hairlines, 28px padding: date (mono `sm`, `text-muted`, `<time>`) · title (Display 700 28px, `text-strong`) + description + tags line (mono 13px) · arrow icon.
- The title link is stretched over the row (`::after`, `inset: 0`); its focus ring is drawn on the pseudo-element around the whole row. Shared with FeaturedPost and PostNav through the `.link-row`, `.stretched-link` and `.nudge` utilities in `global.css`.
- Hover: title `accent` + 1px underline (offset 6px), arrow `accent` + 4px right.
- **PostList** (`packages/ui`): the `<ul>` of PostListItem rows, each with a hairline on top. Props: `posts`, `class` (the home Writing section adds the bottom hairline). Used by the home Writing section, the blog index and the tag pages.
- Under the list: a hairline and "No newsletter, just RSS: blog.marcelramos.com/rss.xml" with a secondary Button "Subscribe via RSS" (`RssLine` in `apps/blog/src/components/`; blog index and tag pages).

## PostLayout
- **Avatar** (`apps/blog/src/components/Avatar.astro`): the photo in the signature shape, decorative; `size` 44 (byline, `--radius-signature-sm`) or 72 (author box, `16px 16px 16px 32px`).
- **Header:** BackLink "All posts"; `h1` (Display 700, `--font-size-display-post`, 58px on desktop, `text-strong`, no accent); description (22px); a ruled byline row with the 44px avatar, "Marcel Ramos", "[date] · [n] min read" (mono 13px; "[date] · updated [date] · [n] min read" when the post has `updatedDate`), and the tag list on the right. The name, dates and reading time are a `dl` with visually hidden terms (Author, Published, Updated, Reading time).
- **Body:** prose column max 720px, `prose` size, `line-height-prose`; prose `h2` Display 700 32px whose text links to its own id (the `heading-anchors` plugin; hover: `accent` + 2px underline, so the link isn't shown by color alone; decided 2026-11-04, no separate anchor glyph); images via `astro:assets`; inline code and links per [typography.md](typography.md#patterns).
- **Code block:** a `<figure>` with `code-bg`, `--radius-md`, a `figcaption` caption row (44px; file name from the fence's `title="…"` left, language name right; mono 13px `code-muted`, 1px `code-border` below), then the `<pre>` with 18px padding, mono 15px. Shiki theme from the code tokens. A plain-text block (no file name, no language) has no caption row without JS. Copy button (JS) at the right end of the caption (the script adds the row when missing): icon + "Copy" (14px, weight 500, `code-muted`; hover and pressed `code-text`, no fill, since EmailCopy's light fills don't work on `code-bg`), label "Copy code"; on success check icon + "Copied" in `code-text` for 2s, label "Code copied", and a status element announces "Copied". Without JS or clipboard access there is no button. Inside the block the focus ring is `code-text`, since `accent` is too dark on `code-bg`.
- **Pull quote:** Display 600 28px, no border.
- **Author box:** `aside aria-label="About the author"` at the end of the article, a white card (`--radius-lg`, 1px `border`, 28px padding): 72px avatar, "Written by Marcel Ramos" (Display 700 22px), one line about the blog ("{role} at {company}. I write once a month about frontend, testing and how teams work."), secondary Button "Résumé (PDF)".
- **Prev/next:** `nav aria-label="More posts"` under the author box: two links side by side (stacked when narrow), each with a hairline on top, a mono uppercase label with an arrow icon ("Previous" = the older post, left; "Next" = the newer post, right-aligned) and the title; hover underlines the title in `accent` and the arrow turns `accent` and moves 4px outward (left for Previous, right for Next; no movement with reduced motion). A missing side is left out.
- **TOC:** `nav` labelled by a SectionLabel "On this page", for posts with ≥ 3 `h2`s; links 44px tall with a 2px left rule (`border`; hover `text-subtle`; current `accent` with `aria-current="location"`, updated by a small script with an `IntersectionObserver` whose root ends at the line, so nothing is measured on scroll; without JS no item is current). Sits right of the article on wide screens, sticky 24px from the top so the current item stays in view; below the article otherwise (flex wrap, no breakpoint). An item is current once its heading passes the top third of the viewport.

## ContactCard
The end of every page on both sites, above the Footer (replaces the Contact section and the blog's plain footer).
- `warm` card, `on-warm` text, `--radius-2xl` on home (`--radius-xl` elsewhere, `--radius-lg` on mobile), `44px 52px` padding.
- Left: "Write to me. I answer." (`display-sm`, Display 700) and EmailCopy. Right: `nav aria-label="Elsewhere"` with `dark` Buttons LinkedIn, GitHub and Résumé (PDF, download icon). The 404 leaves out the résumé button because its own actions offer it.
- Copy from `content/site/contact.md`.
- Props: `title`, `variant` (`home` | `page`, for the radius), optional `resumeHref` (left out on the 404 and the WIP page).

## Footer
Legal row under the ContactCard: "© Marcel Ramos · Based in Porto, Portugal" left; links Archive · Blog · RSS right (15px, `text` links with underline, hover `text-strong` + 2px underline). No design credit ([identity](logo-and-identity.md#credits)). The links come from `siteNav` plus RSS; without the `urls` prop (WIP page) only the legal line shows. Until the blog launches, the portfolio's footer shows only Archive ([L.5c](../README.md#launch-breakdown)).

## NotFound
Same header, ContactCard and Footer.
- Text column: `h1` "This page doesn't exist.", one sentence ("Maybe it moved, or the link has a typo. Start from the home page, or grab the résumé."), primary "Go home" + secondary "Download résumé" (both `large`), then a mono `text-muted` line "GET /requested/path · 404 Not Found" with the real path (filled in by a small script; without JS the line shows only "404 Not Found").
- Props: `homeHref`, optional `resumeHref`. The WIP site leaves the résumé out (the button and the "or grab the résumé" clause).
- Beside it (above on mobile): the decorative `aria-hidden` "4", logo container outline in `accent`, "4" at the `404` size. The outline's corner folds over on load ([page corner folds](motion.md#authored-moments)).
- The blog's 404 is the same component with Blog as the current nav item.

## Icon
Inline SVG components (no icon font), `currentColor`, 2px stroke, round caps and joins, `aria-hidden="true"` next to text; icon-only controls carry `aria-label`. Set: Arrow (right, left), Download, Copy, Copied (Lucide's copy-check, check recentered, for EmailCopy), Check, Menu, Close. No brand icons: LinkedIn, GitHub and RSS are text links. Source: Lucide (ISC), copied in as path data. One `Icon` component with `name` and `size`; other attributes such as `class` pass through to the `<svg>`.

## ComingSoon
The temporary "new site in progress" page in `apps/wip` ([features.md](../features.md#temporary-in-progress-page--p0-first-deploy)), in Paper since step 4b.1: Brand, NameRole, one display line ("A new site is taking shape here."), a short note, the ContactCard without the résumé button (the WIP Worker serves no PDF) and a footer with the location line. Its 404 is NotFound without the résumé button. It stays until the launch switch.
