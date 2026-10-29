# Hero and header inspiration

Status: **direction chosen, details open** (see [Chosen direction](#chosen-direction)). The v4 hero (greeting → name → tagline → bio → button) is the baseline, but we're not committed to it. This file collects other ideas for the **hero** (the first screen) and the **top nav bar**.

What stays fixed from v4 no matter which hero we choose: side rails, motion language, section order. See [brittany-chiang-v4.md](brittany-chiang-v4.md#0-what-we-take-from-v4).

---

## 1. Framer — Developer Template ("Haris Dev")

- **Marketplace page:** https://www.framer.com/marketplace/templates/developer-template/
- **Live preview:** https://haris-dev.framer.website/
- **Author:** PRODIGI Studios (free template)
- **Reviewed:** 2026-10-28, from the page text. Framer pages render visually, so layout and motion notes below still need a check in the browser.

### What's there

| Part | Content |
| --- | --- |
| Nav | Brand name left; Home, About, Projects, Contact |
| Hero eyebrow | "Full Stack Web & Mobile Dev": the role as a small label above the headline |
| Headline | A value statement ("Your next competitive advantage starts with better software."), **not the person's name** |
| Intro | One sentence on what they build and the outcome for the client |
| CTA | "Contact Me" |
| Email panel | **Terminal-style card** listing "Agency mail" / "Personal mail" after a `>` prompt |
| Loader | A percentage counter (0% → 100%) before the page shows |
| Home sections after hero | Process (5 numbered steps) → Why work with me (cards) → FAQ → closing CTA → footer |
| Palette | Dark surfaces, purple accent |

### What to take

| Idea | Fit for us | Notes |
| --- | --- | --- |
| Role as an eyebrow label above the headline | **Strong** | Replaces v4's "Hi, my name is" with something that says what I do in the first second |
| Headline as a value statement, name moved elsewhere | **Consider** | The name could live in the logo/nav and the eyebrow. Risky for a personal site: recruiters search by name |
| Terminal-style email/contact card in the hero | **Strong** | Signals "engineer" and makes contact visible above the fold. Could show `email`, `location`, `status: open to work`, with a copy-to-clipboard button |
| Percentage loader | **Weak** | Competes with our logo-draw loader; pick one |
| Process / FAQ / "Why work with me" | **Skip** | Aimed at freelancers selling services; my site targets hiring teams |

### Open points
- Check the hero on desktop and mobile: is the email panel next to or under the headline? Are there entrance animations?
- If we copy the terminal card, it must be real text (selectable, readable by screen readers), not an image.

---

## 2. Hero patterns seen in other portfolios

Links are in [portfolio-references.md](portfolio-references.md). Short names here for comparison.

| # | Pattern | Seen in | Pros | Cons |
| --- | --- | --- | --- | --- |
| H1 | **Classic v4 stack**: greeting, big name, tagline, bio, button | v4 | Proven, fast to build, clear | Very recognisable as v4 |
| H2 | **Sticky intro column**: name, role, short line and nav fixed on the left; content scrolls on the right | brittanychiang.com (v5) | Name and nav always visible; no separate hero | Changes the whole page layout; side rails become redundant |
| H3 | **Eyebrow + statement + terminal card** | Framer Developer Template | Shows role, value and contact at once | Longer to design; must not look like a gimmick |
| H4 | **Minimal text hero**: one or two lines, lots of space, small links | rauno.me, paco.me, emilkowal.ski | Calm, confident; quick to load | Little personality unless typography is excellent |
| H5 | **Interactive / animated hero**: canvas, 3D or playful motion | bruno-simon.com, henryheffernan.com, hamishw.com, jhey.dev | Memorable; shows frontend skill directly | Heavy; hurts performance budget; hard to do with reduced motion |
| H6 | **Large display type with motion**: oversized name, scroll-linked or split-text animation | dennissnellenberg.com, olaolu.dev | Strong visual identity | Can feel agency-like; needs good type |
| H7 | **Status line**: "Currently: Frontend at X · Based in Y · Open to work" | Many minimal sites | Answers recruiter questions instantly | Needs to be kept up to date |

### Chosen direction

Updated 2026-10-28 after Marcel's review. Main reference: **[Hamish Williams](hamish-williams.md)** for the hero **and the overall site style**, with the nav on top.

**H5 (animated background) + H1 text stack.** Answers from 2026-10-28: flowing gradient field, decoder on the name, no rotating role word, no terminal card, real photo in About (no avatar).

```
┌──────────────────────────────────────────────────────────────┐
│ [M]          About Experience Work Writing↗ Contact ☀ CV     │ ← top nav
│                                                              │
│ ┃                                      ~~~≈≈≈≋≋≋≈≈~~~        │
│ ┃  FRONTEND ENGINEER                 ≈≋≋ flowing amber ≋≈    │ ← gradient field,
│ ┃  Marcel Ramos                        ≋≈ gradient, bends ≈  │   bends toward
│ ┃  I build interfaces people enjoy using.  toward pointer   e│   the pointer
│ ┃  Short bio paragraph.                 ~~~≈≈≈≋≋≈≈~~~       m│
│ in [ See my work ]                                         a│ ← side rails:
│ gh                                                         i│   GitHub, LinkedIn
│ ┃                      ⌄ scroll                            l│   / email
└──────────────────────────────────────────────────────────────┘
```

- **Background:** flowing gradient field in amber tones, no defined shape. Weight (L1 CSS vs L2 shader) chosen by prototype, below. Specs in [../design-system/motion.md](../design-system/motion.md#hero-background).
- **Name:** decoder reveal on first load.
- **Role:** overline "Frontend Engineer" only.
- **CTA:** "See my work".
- **Loader:** the logo-draw loader (≤ 1.8 s, once per session) ends, then the hero text staggers in while the background fades in.

### Background weight options

Marcel likes the Hamish look but isn't sure about a heavy 3D animation. The look comes mostly from **slow, soft, pointer-aware motion behind large type**, and a 2D shader can produce that too. Four levels, lightest first:

| Level | What it is | Extra JS | GPU/battery | Looks like |
| --- | --- | --- | --- | --- |
| **L0 Static** | CSS radial gradients + SVG noise texture, no animation | 0 KB | none | A still, soft glow |
| **L1 CSS / SVG** | 2–3 blurred accent blobs drifting with CSS keyframes; whole group shifts slightly toward the pointer | ~1 KB | low | "Aurora" gradient |
| **L2 2D shader** | One full-screen WebGL fragment shader: animated noise field / liquid gradient, pointer bends it | ~4–6 KB | medium (capped DPR, paused off-screen) | Hamish-like depth without real geometry |
| **L3 Real 3D** | Displaced 3D sphere/mesh with lighting, via OGL (~20 KB) or Three.js (~150 KB) | 20–150 KB | high | Closest to hamishw.com |

**Plan:** build **L1 and L2** as quick prototypes on the real hero, test them on a mid-range Android phone and a laptop on battery, and choose by eye and by numbers (LCP, CPU usage, frame rate). L0 is always the fallback (no JS, no WebGL, reduced motion, low-power). L3 only if L2 clearly isn't enough.

Whichever wins, the hero text does not depend on it: it renders and animates immediately; the background fades in when ready. Since the chosen form is a flowing gradient (not a 3D shape), **L1 or L2 should be enough**; L3 is unlikely to be needed.

---

## 3. Nav bar options

| Option | Description | Seen in |
| --- | --- | --- |
| N1 | v4: logo left, numbered links + Résumé right, hides on scroll down | v4 |
| N2 | Floating pill nav, centered, blurred background | Many 2024–2026 Framer / Next.js templates |
| N3 | No top nav; nav inside a sticky left column | brittanychiang.com (v5) |
| N4 | Command palette (⌘K) as the main navigation | Some minimal dev sites; listed as P2 in [../features.md](../features.md) |

**Decided: N1, top bar** (Marcel, 2026-10-28). Hamish Williams' side nav was liked visually, but it goes on top here. "Writing" links out to `blog.marcelramos.com` with a small ↗ icon.

## 4. What to note when reviewing a hero

For each site you open, write down:
1. In the first 3 seconds, do I know **who**, **what role**, and **how to contact**?
2. How long until content is visible (loader? animation)?
3. What moves, and does it still work with reduced motion?
4. Does it look good on a phone?
5. One thing to steal, one thing to avoid.
