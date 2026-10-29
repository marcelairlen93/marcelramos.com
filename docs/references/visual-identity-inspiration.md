# Visual identity inspiration

References gathered for the logo, palette and overall identity. Searched 2026-10-28.

> **About the sources:** Dribbble returns mostly concept shots and paid "logo services"; useful for form ideas, not for systems. Mobbin's web library ("Mobbin Sites", launched August 2025) requires a paid plan and its pages don't surface in search, so the Mobbin entries below are **searches to run inside Mobbin**, not links we have reviewed. Links marked *(not opened)* were found in search results but not reviewed page by page.

## 1. Personal monograms and lettermarks (Dribbble)

| Reference | What to take from it |
| --- | --- |
| [Personal Logo — Vytautas Vainius](https://dribbble.com/shots/18907250-Personal-Logo) | A "VV" monogram with a written rationale: negative space between the letters suggests forward movement. Good model for documenting **why** our mark looks the way it does. |
| [Ryan Johnsen — Personal Logo / Monogram / Ambigram](https://dribbble.com/ryjohnsen) *(not opened)* | Monogram that reads the same rotated; shows how far one can push two initials. |
| [Collection: "M" logos](https://dribbble.com/xuanxiao/collections/3859048-M-logo) *(not opened)* | A curated set of single-letter **M** marks. Directly relevant to "Marcel". |
| [anandchemmat — "Letter Mark M"](https://dribbble.com/anandchemmat) *(not opened)* | Line-based geometric M: a **single continuous stroke** is what our loader animation needs. |
| [TsaritsynDesign — linear hexagon / line monograms](https://dribbble.com/TsaritsynDesign) *(not opened)* | Monoline monograms inside geometric containers, comparable to v4's hex + letter. |
| [Dribbble search: personal monogram logo](https://dribbble.com/services/search/personal-monogram-logo) | Broader browsing. |

**Patterns seen**
- Monoline construction (one stroke weight, rounded or square caps): scales down to favicon size and can be animated with `stroke-dashoffset`.
- A container shape (hexagon, square, circle) around a letter. v4 uses a hexagon, so we should **not**.
- Two-letter monograms (MR) get busy below 32px; one letter (M) plus a distinctive detail is more legible.

## 2. Developer portfolio layouts

The full list of portfolios to review is in [portfolio-references.md](portfolio-references.md).

| Reference | Notes |
| --- | --- |
| [brittanychiang.com (v5)](https://brittanychiang.com/) | Her current site: two-column layout, sticky intro + nav on the left, scrolling content on the right, sections About / Experience / Projects / Writing. Built with Next.js, Tailwind, Inter. Shows how the v4 ideas age: fewer gimmicks, more text. |
| [Dribbble — "Personal Portfolio" collection](https://dribbble.com/sifatshible/collections/7541327-Personal-Portfolio) *(not opened)* | Includes dark-mode personal portfolio concepts. |
| [Dribbble — Ahmad Madhoun, "Developer Portfolio Landing page Dark"](https://dribbble.com/madhoundes/tags/portfolio) *(not opened)* | Dark developer landing page. |
| [Framer — Developer Template](https://www.framer.com/marketplace/templates/developer-template/) | Dark surfaces with **purple** accent; shows a non-green accent working on dark. Hero reviewed in [hero-and-header-inspiration.md](hero-and-header-inspiration.md). |
| [Site Builder Report — software engineer portfolios](https://www.sitebuilderreport.com/inspiration/software-engineer-portfolios) *(not opened)* | Highlights clear project write-ups (Julian Ozen) and scannable experience (Tom Weightman). |
| [DEV — 10 inspiring software engineer portfolios](https://dev.to/haquedot/10-inspiring-software-engineer-portfolios-including-mine-33h6) *(not opened)* | Calls Brittany Chiang's the most shared developer portfolio; context for why we must differ visually. |

## 3. Galleries for ongoing browsing

- **Mobbin → Sites** (paid). Searches to run: `portfolio`, `personal site`, filter by section **Hero**, **Experience/Timeline**, **Projects grid**, **Footer**, style **Dark**. Also browse the **Logo** and **Theme toggle** patterns.
- [Lapa Ninja — Portfolio category](https://www.lapa.ninja/category/portfolio/) and [black/dark landing pages](https://www.lapa.ninja/color/black): large free galleries of real portfolio sites.
- Dribbble tags: `monogram`, `lettermark`, `personal branding`, `portfolio dark`.

## 4. Takeaways for our identity

1. **Accent hue must clearly differ from mint/teal.** Teal-on-navy is the v4 signature. We go **warm (amber)** on a neutral ink background. Purple on dark was also considered (Framer template) and is the fallback.
2. **Background: neutral ink, not navy.** Dark grays read as "less template" and pair better with a warm accent. Pure black is avoided (harsh contrast, eye strain).
3. **Mark:** a monoline **M** that can be drawn as one SVG path, with no hexagon. Detailed in [../design-system/logo-and-identity.md](../design-system/logo-and-identity.md).
4. **Keep the type pairing idea** (sans body, mono accents) with open-licensed fonts.
5. **Light theme is a second identity, not an inversion:** warm off-white paper, darker amber for contrast.
