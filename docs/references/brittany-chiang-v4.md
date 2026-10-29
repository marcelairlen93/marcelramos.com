# Reference analysis: Brittany Chiang v4

- **Live site:** https://v4.brittanychiang.com/
- **Source:** https://github.com/bchiang7/v4 (MIT license, credit requested by linking to brittanychiang.com)
- **Original stack:** Gatsby, styled-components, ScrollReveal, anime.js, Netlify
- **Analysed:** 2026-10-28, from the published source (the live page is client-rendered, so the HTML alone shows almost nothing)

This document records **what the reference does and why it works**. Our own values live in [../design-system/](../design-system/README.md).

---

## 0. What we take from v4

v4 is the reference for three things. Everything else, especially the **hero and header**, is still being explored with other sites ([hero-and-header-inspiration.md](hero-and-header-inspiration.md), [portfolio-references.md](portfolio-references.md)).

| Area | What exactly | Details |
| --- | --- | --- |
| **Side contacts** | Fixed rails: social icons on the left, vertical email on the right, each ending in a line to the bottom of the viewport; hover lift; hidden on mobile | [§1.5](#1-overall-impression), [Side rails](#4-layout) |
| **Animations and transitions** | Short loader, staggered hero/nav entrance, scroll reveals, one easing curve for every hover, tabs indicator slide, drawer + blur, everything off under reduced motion | [§6 Motion](#6-motion) |
| **Section organisation** | Numbered sections with a trailing rule, varying section widths, the order About → Experience → Work → Other projects → Contact | [§2 Page structure](#2-page-structure-home) |

Decided elsewhere: the hero, the overall visual style and the featured-project layout follow [Hamish Williams](hamish-williams.md); the nav stays a v4-style top bar; the blog moves to `blog.marcelramos.com`.

## 1. Overall impression

A single-page, dark, developer-oriented portfolio. Its identity comes from a small set of devices that repeat everywhere:

1. **Deep navy background with one saturated accent** (mint green `#64ffda`). The accent is used only for interactive elements, numbers and small labels, so it never overwhelms.
2. **Monospace as an accent font**: nav numbers, overlines, buttons, dates, tech tags. Body copy stays sans-serif.
3. **Numbered sections** (`01. About Me`) with a thin trailing rule, which gives the long page a table-of-contents rhythm.
4. **Outline buttons** that "lift" on hover with a hard offset shadow (`translate(-5px,-5px)` + `box-shadow: 4px 4px 0 0 accent`).
5. **Fixed side rails**: social icons on the left, email written vertically on the right, each ending in a vertical line to the bottom of the viewport.
6. **Restrained motion**: one intro loader, staggered fade-ins, scroll reveals; all disabled under `prefers-reduced-motion`.

## 2. Page structure (home)

| # | Section | id | Content |
| --- | --- | --- | --- |
| — | Loader | — | Full-screen logo stroke animation, ~3.5 s, home page only |
| — | Header / nav | — | Logo (left); numbered links `01. About`, `02. Experience`, `03. Work`, `04. Contact`; **Resume** button (right) |
| — | Side rails | — | Left: GitHub, Instagram, Twitter, LinkedIn, CodePen icons. Right: email, vertical |
| 0 | Hero | — | `Hi, my name is` (mono, accent) → name (big) → tagline "I build things for the web." (big, muted) → short bio → CTA button |
| 1 | About | `#about` | 4 paragraphs + 2-column skills list with `▹` markers, photo on the right |
| 2 | Experience | `#jobs` | "Where I've Worked": vertical tabs (company names) + panel (title @ company, dates, bullets) |
| 3 | Work | `#projects` | "Some Things I've Built": alternating featured projects with screenshots |
| — | Other projects | — | "Other Noteworthy Projects" grid of cards, link to `/archive`, Show More |
| 4 | Contact | `#contact` | `04. What's Next?` overline, "Get In Touch" title, paragraph, "Say Hello" mailto button |
| — | Footer | — | "Designed & Built by …", GitHub stars/forks counters, social icons on mobile |

Other routes: `/archive` (table of all projects: year, title, made at, built with, link), `/pensieve` (blog, hidden from nav), `/resume.pdf`, `404`.

## 3. Design tokens (verbatim from `src/styles/variables.js`)

### Colors

| Token | Value | Use |
| --- | --- | --- |
| `--dark-navy` | `#020c1b` | Loader background, deepest surface |
| `--navy` | `#0a192f` | Page background |
| `--light-navy` | `#112240` | Cards, featured description box, mobile drawer |
| `--lightest-navy` | `#233554` | Rules, selection background, borders |
| `--navy-shadow` | `rgba(2,12,27,0.7)` | Card/nav shadows |
| `--dark-slate` | `#495670` | Scrollbar thumb |
| `--slate` | `#8892b0` | Body text |
| `--light-slate` | `#a8b2d1` | Secondary text, tech lists, dates |
| `--lightest-slate` | `#ccd6f6` | Headings |
| `--white` | `#e6f1ff` | Emphasis, `strong` |
| `--green` | `#64ffda` | **The** accent |
| `--green-tint` | `rgba(100,255,218,0.1)` | Hover backgrounds |
| `--pink`, `--blue` | `#f57dff`, `#57cbff` | Code highlighting only |

Note the text hierarchy: four steps of blue-gray (`slate` → `lightest-slate` → `white`) instead of opacity. This keeps text tinted toward the background hue.

### Typography

- `--font-sans`: Calibre (commercial), fallback Inter, SF Pro, system-ui
- `--font-mono`: SF Mono, Fira Code, Fira Mono, Roboto Mono
- Sizes: `xxs 12` · `xs 13` · `sm 14` · `md 16` · `lg 18` · `xl 20` · `xxl 22` · `heading 32` (px)
- Body: 20px (18px ≤ 480px), line-height 1.3, color `slate`
- Headings: weight 600, line-height 1.1, color `lightest-slate`
- `.big-heading`: `clamp(40px, 8vw, 80px)`; `.medium-heading`: `clamp(40px, 8vw, 60px)`
- Numbered heading: `clamp(26px, 5vw, 32px)`, number in mono `clamp(16px, 3vw, 20px)`

### Other

- `--border-radius: 4px`
- `--nav-height: 100px`, `--nav-scroll-height: 70px`
- `--tab-height: 42px`, `--tab-width: 120px`
- `--easing: cubic-bezier(0.645, 0.045, 0.355, 1)` (easeInOutCubic-like)
- `--transition: all 0.25s var(--easing)`

## 4. Layout

- `main`: max-width 1600px, padding `200px 150px` → `200px 100px` (≤1080) → `150px 50px` (≤768) → `125px 25px` (≤480)
- `section`: max-width 1000px, centered, padding `100px 0` → `80px 0` (≤768) → `60px 0` (≤480)
- About section narrows to 900px; Experience to 700px; Contact to 600px and centered text. Varying widths stop the page from feeling like a stack of identical boxes.
- Breakpoints: **1080, 768, 600, 480 px** (max-width queries). Hero also has a `max-height: 700px` rule for short landscape screens.
- Side rails: fixed, 40px wide, 40px from the edge (20px ≤1080), hidden ≤768.

## 5. Components

### Navigation
- Fixed header, background `rgba(10,25,47,0.85)` + `backdrop-filter: blur(10px)`.
- Height 100px at top, shrinks to 70px after 50px of scroll and gains a shadow.
- **Hides on scroll down, reappears on scroll up** (`translateY(-70px)`).
- Links are an ordered list; CSS counter prints `01.` in accent mono at 12px before each 13px label.
- Logo: 42×42 hexagon with letter; on hover the letter shifts up-left and the hex outline shifts down-right.
- Staggered fade-down on load, 100ms per item.

### Mobile menu (≤768px)
- Animated hamburger (3 bars → X).
- Right-side drawer, `width: min(75vw, 400px)`, light-navy, slides in.
- Content behind is blurred (`blur(5px) brightness(0.7)`), pointer events disabled.
- Focus trap, `Esc` closes, resize past 768 closes, click outside closes, link click closes.

### Buttons
| Variant | Padding | Font | Hover |
| --- | --- | --- | --- |
| small | `0.75rem 1rem` | mono 13px | `translate(-4px,-4px)`, `box-shadow 3px 3px 0 0 accent` |
| default | `1.25rem 1.75rem` | mono 13px | `translate(-5px,-5px)`, `box-shadow 4px 4px 0 0 accent` |
| big | `1.25rem 1.75rem` | mono 14px | same as default |

All: transparent fill, 1px accent border, 4px radius, accent text.

### Links
- Plain: inherit color → accent on hover.
- Inline: accent color with an underline pseudo-element that grows from 0 to 100% width on hover (opacity 0.5).

### Numbered section heading
`display:flex; align-items:center; white-space:nowrap;` + `::before` counter (`'0' counter(section) '.'`, mono, accent) + `::after` 1px line in `lightest-navy`, width 300px (200px ≤1080, flexible ≤768).

### About photo
Accent-colored wrapper; image is grayscale with `mix-blend-mode: multiply`; a navy `::before` layer with `mix-blend-mode: screen` creates a duotone tint. An `::after` 2px accent border is offset 14px down-right behind it. On hover the photo lifts (`-4px`), border moves (`+8px`), image returns to full color.

### Experience tabs
- Desktop: vertical tab list (2px left border) + panel; a 2px accent bar slides to the active tab (`translateY(index × 42px)`).
- ≤600px: horizontal scrolling row, 120px min tab width, bar on the bottom moving in X.
- ARIA: `tablist` / `tab` / `tabpanel`, roving `tabindex`, ↑/↓ moves focus with wrap-around.
- Panel: `h3` "Title @ Company" (company in accent, linked), mono date range, `▹` bullet list.
- Section `min-height: 340px` so the page doesn't jump between tabs.

### Featured project
- 12-column grid per item, image spans ~7 cols, text spans 6 cols and **overlaps** the image. Odd items mirror (text right-aligned).
- Overline "Featured Project" (mono, accent), title, description **card** (light-navy, shadow, padding 25px), tech list (mono 13px), icon links (GitHub, external).
- Image: grayscale + multiply on accent background with navy screen overlay (same duotone as the photo); hover removes the tint.
- ≤768px: image becomes a 25%-opacity background behind the text; whole card is clickable.

### Project card (Other Noteworthy)
- Grid `repeat(auto-fill, minmax(300px, 1fr))`, 15px gap.
- Card: light-navy, shadow, folder icon (accent) top-left, GitHub/external icons top-right, title, description, mono tech list pinned to bottom.
- Whole card clickable via stretched link pseudo-element; hover lifts 7px.
- Shows 6, "Show More" reveals the rest with staggered fade-up.

### Archive table
Columns: Year (accent mono) · Title · Made at · Built with · Link. Less important columns hide on small screens.

### Fancy list
`▹` marker in accent, 30px indent, 18px text.

## 6. Motion

| What | Behavior |
| --- | --- |
| Loader | Logo path stroke-draw 1500ms (easeInOutQuart, 300ms delay) → letter fades in 700ms → logo shrinks to 0.1 and fades (500ms delay, 300ms) → overlay fades 200ms. Body scroll locked meanwhile. |
| Hero | Five items fade up one after another (100ms stagger) after the loader. |
| Nav | Items fade down, 100ms stagger. |
| Scroll reveal | Elements rise 20px and fade in over 500ms, 200ms delay, when 25% visible. Runs once. |
| Hover | Everything uses `all 0.25s cubic-bezier(0.645,0.045,0.355,1)`. |
| Reduced motion | Every animation above is skipped; content renders immediately. |

## 7. Accessibility details worth copying

- "Skip to Content" link as the first focusable element.
- `:focus-visible` outline: `2px dashed accent`, offset 3px; mouse focus has no outline.
- Proper tabs pattern with ARIA and keyboard support.
- Focus trap and `Esc` in the mobile menu.
- Icon links have `aria-label`s.
- `prefers-reduced-motion` respected everywhere.
- Custom selection color and thin themed scrollbar.

## 8. What we keep, change, or drop

| Element | Decision | Reason |
| --- | --- | --- |
| Section order and numbering | **Keep** | Core of the reference's clarity |
| Mono accent font usage | **Keep** | Signals "engineer" without code-themed gimmicks |
| Outline buttons with offset-shadow lift | **Keep** | Distinctive and cheap |
| Side rails | **Keep** | Frees the header; strong identity element |
| Experience tabs | **Keep** | Compact way to show many jobs |
| Featured projects with overlapping card | **Keep** | Most memorable section |
| Navy + mint palette | **Change** | Most recognisable part of v4; using it makes the site read as a clone |
| Calibre font | **Change** | Commercial license; choose an open font |
| Hexagon logo | **Change** | Too associated with v4; design an own mark |
| Duotone image tint | **Keep, recolored** | Works with any accent |
| Dark-only | **Change** | We add a light theme with a toggle |
| ScrollReveal / anime.js | **Replace** | Use CSS + IntersectionObserver + Web Animations API; zero dependencies |
| Hidden blog (`/pensieve`) | **Change** | Our blog is a first-class nav item ("Writing") |
| GitHub stars in footer | **Drop** | Requires a runtime API call; not meaningful for our repo |
| Instagram / CodePen links | **Decide** | Depends on which profiles Marcel uses (see open questions) |

## 9. Weak spots in the reference to avoid

- Body text `#8892b0` on `#0a192f` is 5.7:1: passes AA but feels dim on low-quality screens. We aim for ≥ 7:1 for body text.
- The loader delays first meaningful content by ~3.5 s on every visit to the home page. We will show it **once per session** and keep it under 2 s.
- Arrow-key handling covers only ↑/↓; we also support ←/→, Home, End (WAI-ARIA tabs pattern).
- Images are client-processed by Gatsby; Astro does this at build time with no JS shipped.
