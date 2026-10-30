# Components

Specs for every UI component. "JS" means the component needs a client script; everything else is pure HTML + CSS generated at build time.

Every component follows the [frontend guidelines](../frontend-guidelines.md). When a component needs to look or behave differently somewhere, add a variant (a typed prop) to its spec here instead of creating a near-copy.

## Inventory

| Component | Where | JS |
| --- | --- | --- |
| SkipLink | All pages | — |
| Header / Nav | All pages | Scroll behavior |
| Logo | Header, loader, favicon | — |
| ThemeToggle | Header, mobile drawer | ✔ |
| MobileMenu | Header ≤768 | ✔ |
| SideRail (Social, Email) | All pages >768 | — |
| SocialLinks | Footer, SideRail, ComingSoon | — |
| Loader | Home | ✔ |
| Button (small / default / big) | Everywhere | — |
| Link / InlineLink (`.inline-link`) | Everywhere | — |
| SectionHeading (numbered) | Home sections | — |
| Hero (+ HeroText) | Home, ComingSoon | Entrance, decoder text |
| HeroBackground | Home | ✔ (lazy WebGL) |
| Divider (line + notch) | FeaturedProject | — (CSS reveal) |
| About + Photo | Home | — |
| StacksMarquee | Home (About) | — |
| ExperienceStat | Home (About) | — |
| ExperienceTabs | Home | ✔ |
| FeaturedProject | Home | — |
| ProjectCard + ProjectGrid | Home | Show more |
| ArchiveTable | `/archive` | — |
| PostListItem | Home, blog home, tag pages | — |
| TechList | Experience, FeaturedProject, ProjectCard | — |
| ProjectLinks | FeaturedProject, ProjectCard, ArchiveTable | — |
| PostLayout (prose, TOC, meta) | blog `/[slug]` | Copy-code button |
| Tag | Blog | — |
| Contact | Home | — |
| Footer | All pages | — |
| ComingSoon | Temporary first deploy | Decoder text, theme toggle |
| Icon | Everywhere | — |

---

## SkipLink
First focusable element, "Skip to content" → `#content`. Visually hidden until focused, then shown top-left as a small button.

## Header / Nav
- Layout: Logo left; right side: list of links, Resume button, ThemeToggle.
- Links: `About`, `Experience`, `Work`, `Writing`, `Contact`, sans `xs`, `--color-text-strong`, accent on hover. **No `01.`–`05.` prefixes** (decided 2026-10-29: keep the header lean). Section headings keep their numbers.
- Always a **top bar** (not a side nav).
- On the home page links are hash anchors (`/#about`); on other pages they point back to `/#…`, except **Writing**, which goes to `https://blog.marcelramos.com` with a small ↗ icon.
- Active section highlighted (accent label) using an `IntersectionObserver` on the home page.
- **On the blog:** same component; logo → blog home; links: Posts, Tags, "marcelramos.com" (back to portfolio), RSS, ThemeToggle. No section numbers.
- Scroll behavior per [motion.md](motion.md#nav-on-scroll).
- Background `--color-nav-bg` + `backdrop-filter: blur(10px)`.

## Logo
SVG component with `title` "Marcel Ramos — home". Stroke uses `currentColor` (accent). Size 42×42 in nav. See [logo-and-identity.md](logo-and-identity.md).

## ThemeToggle
- `<button aria-label="Switch to light theme">`, label updates with state.
- Icon only (sun / moon), 20px, inside a 40×40 hit area.
- Icons come from `Icon` (`sun`, `moon`); both share one grid cell and morph between themes.
- Cycles **light ↔ dark**. "System" is the initial default; once toggled, the explicit choice persists.
- Also present in the mobile drawer.

## MobileMenu
- Hamburger button: `aria-expanded`, `aria-controls="mobile-menu"`, label "Menu".
- Drawer: `<aside>` right side, `width: min(75vw, 400px)`, `--color-surface`, links stacked and centered (no numbers), Resume button, ThemeToggle.
- Behavior: focus trap, `Esc` closes and returns focus to the button, click outside closes, link click closes, resize >768 closes, background `inert` + blurred, body scroll locked.

## SideRail
- Left: vertical list of social icon links (20px icons, 20px gap), then a 1px × 90px line down to the viewport bottom.
- Right: email in mono `xs`, `writing-mode: vertical-rl`, letter-spacing 0.1em, line below.
- Hover: icon/email turns accent and lifts 3px.
- Hidden ≤768px; socials then appear in the footer.

## SocialLinks
- `<ul>` of icon links built from `site.socials`; each link has `aria-label` (the network name) and `rel="me"`, and the `Icon` is decorative.
- 44×44 hit area, accent and 3px lift on hover/focus (no lift with reduced motion).
- Props: `iconSize` (default 20). Visibility, spacing and color come from the parent through `class`.

## Button
| Variant | Padding | Size | Hover |
| --- | --- | --- | --- |
| `small` | `0.75rem 1rem` | `xs` | `translate(-4px,-4px)`, shadow `3px 3px 0 0` |
| `default` | `1.25rem 1.75rem` | `xs` | `translate(-4px,-4px)`, shadow `4px 4px 0 0` |
| `big` | `1.25rem 1.75rem` | `sm` | same as default |

All: mono, accent text, 1px accent border, transparent, `--radius-sm`, line-height 1. Rendered as `<a>` or `<button>` depending on `href`. External links add `target="_blank" rel="noopener noreferrer"` and a visually-hidden "(opens in new tab)". Reduced motion: no lift; hover and focus keep the shadow and fill with `--color-accent-tint`. A `class` from the parent (e.g. for margins) is merged in.

## SectionHeading
Props: `title`, `id`, `variant` (`rule` default; `overline` for Contact: centered, mono, accent, no rule). Renders an `<h2>` that increments the `section` counter (reset on `<main>` in `BaseLayout`); the `01.` number is a `::before`, so screen readers read only the title. "More projects" is a plain `h2`, so it isn't numbered. Spec in [typography.md](typography.md#numbered-section-heading).

## Hero
Direction: [../references/hero-and-header-inspiration.md](../references/hero-and-header-inspiration.md#chosen-direction).

Full viewport height (except the "short" breakpoint). Text column on the left, `HeroBackground` (flowing gradient field) behind it. Lines:
1. Overline "Frontend Engineer" (mono, accent).
2. Name "Marcel Ramos" (`display-xl`, light weight) with the decoder reveal.
3. Tagline (`display-md`, `text-muted`).
4. Bio paragraph (`xl`, max 540px).
5. Big button "See my work" → `#work`.
6. Scroll hint (with the launch polish; not built yet).

Lines 1–5 are the shared `HeroText` component in `packages/ui`, also used by ComingSoon. Props: `id` (for the `h1`), `overline`, `name`, `tagline`, `decoder` (adds the decoder markup); the bio goes in the default slot, buttons in the `actions` slot. Copy comes from `content/site/hero.md`. Until step 4b, the background is the L1 `HeroField`.

No rotating role word, no terminal card (decided 2026-10-28).

## HeroBackground
- `<canvas aria-hidden="true">` absolutely positioned behind the hero, `pointer-events: none` (pointer is read from `window`).
- First paint: a CSS radial-gradient placeholder in accent/bg tokens; the canvas fades in over it when ready.
- Reads colors from computed CSS tokens, re-reads on theme change.
- ≤768: smaller shape, centered behind the text at reduced opacity so text contrast holds; no pointer tracking on touch.
- Behavior in [motion.md](motion.md#hero-background).

## StacksMarquee
- Not a card: two full-width rows inside the About section, under the text. Each item is a 32px icon (Simple Icons, `currentColor`) + name in mono `xs`, `--color-text-muted`; accent on hover.
- Rows scroll in opposite directions; edges fade with `mask-image`.
- Markup: one real `<ul>` with the tech names, plus an `aria-hidden` duplicate for the seamless loop.
- Behavior in [motion.md](motion.md#stacks-marquee).
- Not built yet: it comes with the launch polish, once `site.stack` is filled in (phase 2).

## ExperienceStat
- Big number "8+" (`display-lg`, light weight, `text-max`) with the label "years of experience" (mono `xs`, accent) underneath. Value from `site.yearsOfExperience`.
- Markup: a `<dl>` (`dt` label, `dd` number), shown number first with `column-reverse`.
- Sits next to the bio text in About (above the photo on mobile).

## About + Photo
- Heading "About". Grid 3fr / 2fr. Left: 2–4 paragraphs + ExperienceStat. Right: photo.
- Under the grid, full width: StacksMarquee (replaces the v4 skills list). No bento grid (decided 2026-10-28).
- Photo: real photo (the illustrated avatar was dropped), max 300px, duotone treatment with offset accent border (14px), hover reveals full color. Image generated by `astro:assets` (AVIF/WebP, responsive sizes). Meaningful `alt`.

## ExperienceTabs
- Heading "Experience".
- Implements the [WAI-ARIA Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/): `role="tablist"` (orientation vertical on desktop, horizontal ≤600), roving `tabindex`, ↑/↓/←/→ move focus **and** activate (automatic activation), Home/End jump.
- Tab: company short name, mono `xs`, `--tab-height` 42px; active = accent + indicator; hover = `--color-accent-tint` background.
- Indicator: 2px accent bar moved with `transform` based on index.
- Panel: `h3` "Role **@ Company**" (company link in accent), dates in mono `sm` muted as two `<time>` elements, fancy bullet list from Markdown, optional `TechList`.
- `min-height` set to the tallest panel to prevent layout jumps.
- **No-JS:** all panels render stacked as a simple list; the script upgrades them to tabs.

## FeaturedProject
Numbered block layout from [Hamish Williams](../references/hamish-williams.md) (decided 2026-10-28; replaces v4's overlapping card).
- Each project is a near-full-height block (`min-height: 90vh` desktop), two columns: details (≈ 40%) and preview (≈ 60%). Alternates sides on even items.
- **Index:** `Divider` (1px line in `--color-border`, accent notch 10×4px at its end) + number `01` in mono `sm`, accent. The number is decorative (`aria-hidden`); the list is an `<ol>` so order is still announced.
- **Title:** `h3`, `--font-size-display-md`, `text-strong`, light weight (400–500).
- **Description:** one or two sentences, `xl`, `text`.
- **Tech:** mono `xs`, muted, ` · `-separated.
- **Actions:** default Button "View project" (case study on the blog, or live site) + GitHub / External icon links.
- **Preview:** device frame (laptop or phone) with the screenshot inside, as a single pre-composed AVIF/WebP image. Hover/pointer: subtle CSS `perspective` tilt (≤ 6°). No duotone here; screenshots show in full color.
- ≤768: stacks to one column (index, title, description, actions, then preview).
- Reveal sequence in [motion.md](motion.md#featured-project-reveal).

## ProjectCard + ProjectGrid
- Card: `--color-surface`, `--radius-sm`, padding `2rem 1.75rem`, `--shadow-card`. Top: folder icon (accent, 40px) + icon links. Title `xxl` semibold, description `lg` muted, tech list at the bottom (mono `xs`).
- Whole card clickable through a stretched pseudo-element on the title link; inner icon links stay clickable above it.
- Hover: lift 7px, title turns accent.
- Grid shows 6; "Show More" / "Show Less" button reveals the rest. Without JS, all cards render.
- Header: "More projects" + inline link "view the archive" → `/archive`.

## ArchiveTable
Columns: Year (accent mono) · Title (strong) · Made at · Built with (tech joined with ` · `) · Link icons. "Made at" and "Built with" hidden ≤768. Rows highlight on hover with `--color-surface-hover`. Page heading "Archive", subtitle "A big list of things I've worked on" in mono accent.

## PostListItem
In `packages/ui`. Props: `href`, `title`, `description`, `date`, `tags` (`{ name, href }`), `headingLevel` (3 by default; 2 on pages where the list sits right under the `h1`). Renders an `<article>`; the parent supplies the `<li>`. Row: date (mono `sm`, muted, `<time>`), title (`xl`, strong, link), description (`md`, muted), tags. Hover: title turns accent. Home "Writing" section shows the latest 3 plus a "View all posts" button.

## TechList
In `apps/site`. A job's or project's technologies: a `<ul>` in mono `xs`, muted. Props: `items`, `variant` (`plain` by default; `dotted` joins items with ` · ` for FeaturedProject).

## ProjectLinks
In `apps/site`. A project's GitHub and live-site icon links (`<ul>`), each labelled with the project title ("Alpha on GitHub", "Alpha, live site"), with a 40px hit area that sits above a card's stretched link. Renders nothing when the project has neither.

## PostLayout
- Header: title (`display-md`), date, reading time, tags.
- Body: prose at 68ch, `--font-size-lg`, `--line-height-prose`; headings with hover anchor links; images via `astro:assets`; code blocks with Shiki dual theme, filename label and a copy button; blockquotes with a 2px accent left border.
- Optional table of contents (sticky on wide screens) for posts with ≥3 `h2`s.
- Footer: previous/next post, "Back to all posts".

## Tag
In `packages/ui`. Mono `xs`, accent text, `--color-accent-tint` background, `--radius-sm`, padding `0.25rem 0.5rem`, underline on hover. Links to `blog.marcelramos.com/tags/[tag]/`.

## Contact
Centered, max 600px. Overline `05. Contact` (the `h2`, SectionHeading `overline` variant), title (`display-lg`, from `tagline` in `contact.md`, e.g. "Let's work together"), paragraph about looking for roles in Canada, big button (`cta`, "Say hello") → `mailto:`.

## Footer
- Centered, mono `2xs`, muted, on `--color-bg-deep`; rows 8px apart.
- Socials row (`SocialLinks`; ≤768 only, since the side rails are hidden, or always with `alwaysShowSocials`).
- "Designed & built by Marcel Ramos · Inspired by [Hamish Williams](https://hamishw.com) and [Brittany Chiang](https://brittanychiang.com)". The credit links stay muted and get the accent underline of `.inline-link` on hover. No underline at rest, as on the design canvas: a deliberate exception to the "color is never the only signal" rule for these two small-print credits (decided 2026-10-30).
- Links: RSS, source code (if the repo is public).

## ComingSoon
Temporary one-page site for the first deploy (see [features.md](../features.md#temporary-in-progress-page--p0-first-deploy)). Lives in `apps/wip` and reuses `BaseHead`, `HeroField` (the L1 HeroBackground), `Logo`, `ThemeToggle`, `Button`, `SocialLinks`, `global.css` and `packages/config`, with no local copies; its hero text is the shared `HeroText` (with `decoder`), and the page adds only its layout: status line with a pulsing accent dot (static with reduced motion), overline, name, `display-md` line, bio, "Say hello" button, social icons, mono footer. No nav, no rails.

## Icon
Inline SVG components (no icon font), `currentColor`, `aria-hidden="true"` when next to text; parent link carries `aria-label`. Set: GitHub, LinkedIn, X/Twitter, Instagram, Bluesky, CodePen, Dev.to, Mail, External, Folder, Sun, Moon, RSS, Copy, Check, Arrow. Source: Lucide or Simple Icons (both permissive licenses) copied in as Astro components. One `Icon` component with a `name` prop (plus `size`); other attributes such as `class` pass through to the `<svg>`, so parents can style it.
