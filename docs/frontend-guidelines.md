# Frontend guidelines

Rules for every page, component, style and script in `apps/` and `packages/`. They apply from step 4 of the [build plan](README.md#build-plan) on, and to any code touched before then. Reviewers and Claude check each PR against the [checklist](#review-checklist), which is also in the PR template.

Related: [design system](design-system/README.md) (tokens, component specs), [technology](technology.md) (stack, JS budget, quality targets).

## Before coding: preparation assessment

Every new page, component or feature starts with a short written assessment, before any code. It goes in the plan shown to Marcel and in the PR's "Preparation assessment" section. For each point, say what the change will do, or "n/a" and why:

- **Semantic HTML:** the elements and landmarks it uses, and where its headings sit in the page outline (one `h1`, no skipped levels).
- **Accessibility:** the keyboard path and focus order, accessible names, states that must be announced, the reduced-motion fallback, what works without JS, and the contrast of any new color pair (WCAG 2.2 AA).
- **Componentization:** what in `packages/ui`, `packages/config` and `content/` it reuses or extends with a variant, what would become a second copy (and so gets extracted), where new pieces live, and that copy and data come from content or config, not the component.
- **SEO** (pages, links and anything in `<head>`): title and description, canonical or `noindex`, internal links in their canonical form (trailing slash), the Open Graph image and its alt text, the JSON-LD node, and whether it belongs in the sitemap. See [features.md](features.md#seo-and-sharing--p0).

When the assessment finds a gap the specs don't cover, ask Marcel before coding. The [review checklist](#review-checklist) then checks the result.

## 1. Semantic HTML first

Use the element that says what the content is. Reach for `div` and `span` last.

| Content | Element |
| --- | --- |
| Page regions | `header`, `nav`, `main`, `aside`, `footer` |
| A themed block with a heading | `section` labelled by its heading (`aria-labelledby`) |
| Self-contained item (post, project) | `article` |
| Any list, including nav links, socials, tags, cards | `ul` / `ol` + `li` (`ol` when order matters, e.g. the timeline) |
| Term and value pairs (post meta, stats) | `dl`, `dt`, `dd` |
| Dates | `time datetime="…"` |
| Image with a caption | `figure` + `figcaption` |
| Tabular data (archive) | `table` with `caption`/`th scope` |
| Show/hide | `details` + `summary`, or `dialog` / `popover` |
| Contact details | `address` |
| Small print (copyright) | `small` inside a `p` |

Rules:

- **Actions are `<button type="button">`, navigation is `<a href>`.** Never put a click handler on a `div`, `span` or `li`.
- **`div` only as a layout or styling hook when no element fits; `span` only for an inline text fragment** (a visually-hidden label, a styled word). If a wrapper exists only to add spacing or flex, style the parent instead (`gap`, grid, `display: contents`).
- **One `h1` per page; heading levels never skip.** Landmarks of the same type are labelled (`<nav aria-label="Primary">`).
- **Native before ARIA.** No ARIA when an element already has the role or state (`<button>` not `role="button"`, `details` not a scripted disclosure). ARIA is for patterns HTML lacks, such as tabs.

```astro
<!-- Don't -->
<div class="hero">
  <div class="actions">
    <span class="button" onclick="…">Download résumé</span>
  </div>
</div>

<!-- Do -->
<section class="hero" aria-labelledby="hero-title">
  <h1 id="hero-title">{site.name}</h1>
  <Button size="large" href={site.resume} icon="download">Download résumé</Button>
</section>
```

## 2. Accessibility

Target: **WCAG 2.2 AA**, body text AAA contrast (see [colors.md](design-system/colors.md)).

- **Keyboard:** everything interactive is reachable and usable with the keyboard, in a logical order, with the `:focus-visible` ring from `global.css`. Never remove the outline without replacing it.
- **Target size:** at least 24×24 CSS px; icon links and buttons get a 40px+ hit area (padding, not a bigger icon).
- **Names:** icon-only links and buttons have an `aria-label` (or visually-hidden text); decorative SVGs have `aria-hidden="true"`; images have meaningful `alt`, or `alt=""` when decorative.
- **New tabs:** every link opens in the same tab ([components.md](design-system/components.md)). If one ever has to open a new tab, it says so to screen readers.
- **Patterns:** tabs, the mobile drawer and other widgets follow the [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/); their specs are in [components.md](design-system/components.md). Don't invent new keyboard behavior.
- **Motion:** every animation and transition has a `prefers-reduced-motion` fallback ([motion.md](design-system/motion.md)).
- **Color** is never the only signal (active nav link, errors, links in prose also change weight, underline or shape).
- **No JS:** all content is readable and navigable without JavaScript; scripts enhance markup that already works.
- **Language:** `lang` on `html`, and on any inline text in another language.

Checked by: ESLint `jsx-a11y` rules, Playwright + axe (0 violations), Lighthouse accessibility 100. Automated checks miss a lot, so each new component also gets a manual keyboard pass and a screen-reader spot check (VoiceOver or NVDA).

## 3. Reuse and components

- **Look before writing.** Check `packages/ui/components`, `packages/ui/styles` and `packages/config` first.
- **Extract on the second use.** The second time the same markup, styles or logic appear, turn them into one component, helper or token. Don't wait for a third copy.
- **Differences become variants, not copies.** A component that needs to look or behave slightly differently gets a typed prop (`Button variant="small" | "default" | "big"`, `Icon name`), and the spec in [components.md](design-system/components.md) gains that variant.
- **No copied data.** Name, email, socials, URLs, nav links and other settings come from `packages/config`; never retype them in a page.
- **Where code lives:**

| Used by | Goes in |
| --- | --- |
| Both apps (portfolio and blog) | `packages/ui` (components, styles) |
| One app | `apps/<app>/src/components/{layout,sections,ui}` |
| Settings and data | `packages/config` |
| Content schemas and helpers | `packages/content` |
| Client behavior shared by components | a small module in `apps/<app>/src/scripts/` (or `packages/ui` if both apps need it) |

- **Styles belong to the component** (scoped `<style>`); shared values travel as tokens, not copied CSS. Utility classes used across components (`.visually-hidden`, `.visually-hidden-sm` (phones only), `.container`, the `.link-row` / `.stretched-link` / `.nudge` link-row pattern) are defined once in `global.css`.

## 4. Keep it simple

- **HTML and CSS first, JS last.** Add a script only for behavior CSS and native elements can't do, and stay inside the [JS budget](technology.md#client-scripts).
- **Small components with typed `Props`.** No speculative props or options nobody uses yet; no abstraction around a single use when nothing is shared.
- **Plain names** for components, props and classes (`ContactCard`, `variant`, `.title`).
- **Tokens only:** no raw hex values, and no ad-hoc sizes when a spacing, size or radius token exists. Use logical properties (`margin-block`, `padding-inline`) and `gap` for spacing between siblings, never empty spacer elements.
- **No dead code:** no commented-out blocks, unused props, styles or exports.
- **Comments explain why**, in the style of the existing files (a short header saying what the component is, plus notes on anything non-obvious).

## Review checklist

The same list is in `.github/pull_request_template.md`.

- [ ] Semantic elements; every `div`/`span` is a layout hook or inline fragment with no better element
- [ ] One `h1`, no skipped heading levels, labelled landmarks
- [ ] Keyboard reachable, visible focus, accessible names, 24px+ targets
- [ ] Reduced-motion fallback; content works without JS
- [ ] Nothing duplicated: existing components and config reused, or repetition extracted with variants
- [ ] SEO: title, description, canonical or `noindex`, canonical internal links, OG image alt, JSON-LD where the page needs it
- [ ] Tokens only; no dead code
- [ ] `pnpm lint`, `pnpm check` and `pnpm test` pass (axe: 0 violations)
