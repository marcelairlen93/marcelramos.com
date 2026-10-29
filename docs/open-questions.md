# Open questions

Answered questions move to the "Decisions made" table in [README.md](README.md). Last review: 2026-10-29.

## Answered on 2026-10-28

| # | Question | Answer |
| --- | --- | --- |
| 1 | Accent color | **Amber** (`#FFB547` dark / `#9A4507` light) |
| 21 | Theme surfaces | **Neutral grays in both themes** ([colors.md](design-system/colors.md)) |
| 3 | Fonts | **Geist Sans + Geist Mono** |
| 2 | Logo | **Show concepts A–D** on the [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb), then choose (still to pick; A recommended) |
| 24 | Hero background | **Flowing gradient field** (no defined shape); weight L1 vs L2 still chosen by prototype |
| 16 | Name effect | **Decoder** on load |
| 16 | Rotating role word | **None**: the hero says just "Frontend Engineer" |
| 8, 16 | Hero CTA / terminal card | **"See my work"**, no terminal card |
| 20, 9 | Avatar vs. photo | **Real photo** in About (duotone); the mouse-following avatar is dropped |
| 23 | About layout | **No bento.** Animated Stacks marquee replaces the skills list |
| 22 | Coding hours | **No WakaTime.** Show **"8+ years of experience"** instead |
| 5 | Display name | **Marcel Ramos** |
| 4 | Microcopy | **Our own, short headings** (About, Experience, Selected work, Writing, Contact) |
| 11 | Availability | **Looking for opportunities in Canada** |
| 7 | Socials | **GitHub, LinkedIn** |

## Answered on 2026-10-29

| # | Question | Answer |
| --- | --- | --- |
| 26 | Numbered nav links | **No.** Header links are plain labels (About, Experience, Work, Writing ↗, Contact); numbers stay only on section headings and project blocks |
| 27 | First deploy | A one-page **"New site in progress"** placeholder built with the design system (WIP page on the canvas) |

## Still open

Not blocking the mockups (placeholders are used):

| # | Question | Placeholder used |
| --- | --- | --- |
| 6 | Contact email to publish | `hello@marcelramos.com` |
| 7b | GitHub and LinkedIn profile URLs | `#` |
| 9b | Do you have a photo (square, ≥ 600px)? | Gray placeholder with duotone treatment |
| 10 | Is your current employer named on the site? | "Company" |
| 11b | Location to show (city in Canada? current city?) and work type (remote / relocation)? | "Open to roles in Canada" |
| — | Jobs, projects, bio text, résumé | Lorem-style realistic placeholders |
| 19 | Keep filling in [references/portfolio-references.md](references/portfolio-references.md) | — |

Not needed until the build:

| # | Question |
| --- | --- |
| 12 | **Hosting:** Cloudflare Pages, Netlify, Vercel, or GitHub Pages? Must host `marcelramos.com` + `blog.marcelramos.com` from one repo. Where is the DNS managed? |
| 13 | **Styling:** plain CSS with tokens (recommended), or Tailwind? |
| 14 | **Analytics:** none, or a privacy-friendly one (Plausible, Umami, Cloudflare)? |
| 15 | Should the repository be public (enables a "view source" link)? |
| 25 | **Aceternity UI:** rebuild effects in vanilla (recommended) or allow React + Tailwind islands? → [technology.md](technology.md#third-party-ui-effects-aceternity-ui) |
