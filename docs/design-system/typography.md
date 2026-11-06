# Typography

## Typefaces

Confirmed 2026-11-02 (replacing Geist Sans and Geist Mono).

| Role | Family | Fallback stack | Weights used | License |
| --- | --- | --- | --- | --- |
| Display (headlines, numerals, card titles) | **Bricolage Grotesque** (variable, `opsz` 12–96) | `"Bricolage Grotesque Variable", "Bricolage Grotesque Fallback", "Hanken Grotesk Variable", system-ui, sans-serif` | 600, 700, 800 | SIL OFL |
| Text (body, UI, buttons, nav) | **Hanken Grotesk** (variable) | `"Hanken Grotesk Variable", "Hanken Grotesk Fallback", system-ui, -apple-system, "Segoe UI", sans-serif` | 400, 500, 600, italic 400 (blog); 700 kept for bold in posts | SIL OFL |
| Mono (data, labels, code) | **JetBrains Mono** (variable) | `"JetBrains Mono Variable", "JetBrains Mono Fallback", ui-monospace, "SF Mono", Menlo, monospace` | 400, 500; 700 kept for code in bold text in posts | SIL OFL |

Why these: Bricolage's optical sizes give the big headlines and numerals character without a costume, Hanken Grotesk is a quiet, very legible text face, and JetBrains Mono reads well at 12–14px for dates and tables.

### Loading
- Self-hosted with Fontsource (`@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/hanken-grotesk`, `@fontsource-variable/jetbrains-mono`). The sites serve trimmed copies from `packages/ui/assets/fonts/`, made by `scripts/trim-fonts.py` (Python, fontTools): each `wght` axis is cut to the weights used, Bricolage 600–800, Hanken 400–700 and JetBrains Mono 400–700 (700 for bold in posts: `strong`, `b`, `th`, headings, and inline code inside them), with Bricolage's `opsz` kept whole. Layout and look are unchanged (only glyph edge smoothing shifts slightly); the six files shrink from 217 KB to 177 KB, which cut the site home's lab LCP from 1953 to 1802 ms, since Lighthouse counts the fonts loaded before first paint (2026-11-06). The Fontsource packages are pinned to exact versions, because a bump changes nothing until the script is rerun. No Google Fonts request; the canvas mockups load Google Fonts only for convenience.
- Subset to Latin and Latin Extended; `font-display: swap`. `packages/ui/styles/fonts.css` declares only those faces, generated from the Fontsource packages' own rules (their default CSS also declares Cyrillic, Greek and Vietnamese, which made the inlined CSS 4.5 KB gzipped). After any Fontsource update, rerun `scripts/trim-fonts.py` (setup in its docstring) and regenerate `fonts.css`; keep each `font-weight` range equal to its trimmed file's, and the three hand-written `… Fallback` faces at its end.
- Preload Hanken Grotesk (body) and Bricolage Grotesque (hero). Mono loads normally.
- Metric-adjusted fallbacks (`size-adjust`, `ascent-override`) to limit layout shift. Mono has one since step 5.2: `"JetBrains Mono Fallback"` in `fonts.css`, `local("Courier New")` (same 0.6em advance) with JetBrains Mono's ascent 102% and descent 30%, so tag chips don't re-wrap when the font swaps in (it was 0.157 CLS on the blog). The text and display fonts have them too since L.3: `"Hanken Grotesk Fallback"` (Arial at 400) and `"Bricolage Grotesque Fallback"` (Arial Bold, matched to Bricolage at 700 and optical size 48), after the archive table re-wrapped when Hanken swapped in (0.045 CLS on the preview). With them the archive and the 404 keep their exact height when the fonts swap in; a narrow paragraph can still break one word differently. Android has neither Arial nor Courier New, so there the stacks fall through to `system-ui` unmatched; add a `local("Roboto")` face only if a phone shows a shift.

## Type scale

| Token | Size | Family | Use |
| --- | --- | --- | --- |
| `--font-size-2xs` | 12px | Mono | TOC label, prev/next labels, mobile table caption |
| `--font-size-xs` | 13px | Mono | Table headers, section labels on mobile, tag lists |
| `--font-size-sm` | 14px | Mono / Text | Dates, tech lists, chips, `GET … 404` line; mobile impact labels |
| `--font-size-ui` | 15px | Text / Mono | Email address, header Résumé button at ≤ 768px, footer, TOC links, RSS line, code blocks, mobile-menu social links |
| `--font-size-md` | 16px | Text | Nav, buttons, captions, author box, small body |
| `--font-size-lg` | 18px | Text | **Portfolio body** (mobile 16px) |
| `--font-size-prose` | 19px | Text | **Blog post body** |
| `--font-size-xl` | 20px | Text | Lead paragraphs, hero bio, hero role line |
| `--font-size-2xl` | 22px | Text / Display | Post description, timeline lead role, author name |
| `--font-size-3xl` | 24px | Display 600 | Impact units ("min") |
| `--font-size-4xl` | 32px | Display 700 | Prose `h2` in posts, mobile-menu nav links |
| `--font-size-name` | `clamp(24px, 3vw, 30px)` | Display 700 | Hero name (`h1`) |
| `--font-size-heading-sm` | `clamp(24px, 3vw, 28px)` | Display 700 | Post list titles |
| `--font-size-heading` | `clamp(32px, 4vw, 48px)` | Display 700 | Section headings ("Where I've been") |
| `--font-size-heading-card` | `clamp(30px, 3.5vw, 42px)` | Display 700 | Latest-post card title (FeaturedPost) |
| `--font-size-display-sm` | `clamp(36px, 4.5vw, 56px)` | Display 700 | "Write to me. I answer." (44px on inner pages, 56px on home) |
| `--font-size-display-md` | `clamp(40px, 5.5vw, 64px)` | Display 700 | Page titles: archive, blog, 404; `.page-title` in `global.css`, with `.page-lead` for the paragraph under it |
| `--font-size-display-post` | `clamp(36px, 5vw, 58px)` | Display 700 | Post title (`h1`) |
| `--font-size-display-lg` | `clamp(40px, 6vw, 72px)` | Display 700 | Home tagline |
| `--font-size-stat` | `clamp(38px, 5vw, 64px)` | Display 800 | Impact numerals |
| `--font-size-quote` | `clamp(26px, 3vw, 32px)` | Display 600 | Home pull quote (About) |
| `--font-size-quote-post` | 28px | Display 600 | Pull quotes in posts |
| `--font-size-404` | `clamp(120px, 18vw, 220px)` | Display 800 | The decorative "404" |

Display text never exceeds 6rem except the decorative, `aria-hidden` 404 numeral.

## Weights, line heights, tracking

| Token | Value |
| --- | --- |
| `--font-weight-regular` | 400 |
| `--font-weight-medium` | 500 (nav, secondary buttons, links in rows) |
| `--font-weight-semibold` | 600 (primary buttons, titles in lists, timeline roles) |
| `--font-weight-bold` | 700 (all display headings) |
| `--font-weight-heavy` | 800 (impact numerals, 404) |
| `--line-height-display` | 1.04 (page titles, post title, home tagline, WIP line) |
| `--line-height-tight` | 1.1 (other display text; 1.15 for list titles) |
| `--line-height-base` | 1.6 |
| `--line-height-prose` | 1.7 (blog posts) |
| `--letter-spacing-display` | `-0.025em` |
| `--letter-spacing-numeral` | `-0.03em` (Impact numerals, 404) |
| `--letter-spacing-contact` | `-0.02em` ("Write to me. I answer.") |
| `--letter-spacing-label` | `0.04em` (mono labels) |

Headings use `text-wrap: balance`. Tables and dates use `font-variant-numeric: tabular-nums`.

## Patterns

### Hero
| Line | Element | Style |
| --- | --- | --- |
| `Marcel Ramos` | `h1` | `name` size, Display 700, `text-strong` |
| `Senior Frontend Engineer at Nitro Software · Porto, Portugal` | `p` | `xl`, weight 500, `text-strong`; the location part in `text-muted`, weight 400 |
| `Building products with impact, and lifting the people around me.` | `p` | `display-lg`, Display 700, `text-strong`; the end set in `hero.md`'s `taglineAccent` in `accent` (the page's one accent phrase) |
| Bio | `p` | `xl`, `text`, max 580px |

The name and role sit above the tagline so a recruiter reading the strongest text learns who and what first (critique fix, 2026-11-02). No eyebrow label or status pill above the heading.

### Section label
Mono, `sm` (desktop) / `xs` (mobile), weight 500, `text-muted`, `letter-spacing-label`, `text-transform: uppercase` (the source text stays in sentence case so screen readers don't spell it out). Used as the `h2` itself for "Impact", "Writing", "Latest", "All posts" and "On this page". Never as a kicker above another heading.

### Section heading
`h2`, `heading` size, Display 700, `text-strong`, beside or above a one-paragraph intro.

### Dates and ranges
Mono `sm`. Ranges use an en dash without spaces: `2024–2026`, `2026–now`. The current role's date is `accent`; the others `text-muted`.

### Links in prose
`accent`, 1px underline, `text-underline-offset: 4px`. Hover: `accent-hover` and a 2px underline. Visited links are not styled differently.

### Pull quote
Display 600, `text-strong`, no border or quote marks: 28px in posts, `--font-size-quote` (26–32px) on the home About section.

### Inline code
Mono 16px, `surface` background, 1px `border`, 6px radius, `text-strong`.
