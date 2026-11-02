---
target: marcelramos.com Mockups design canvas
total_score: 20
max_score: 36
na_heuristics: 10
p0_count: 1
p1_count: 3
target_identity: "url:https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb"
timestamp: 2026-10-31T20-34-07Z
slug: claude-ai-artifact-y1m4b4ava7azjj1ze6ubhb
---
# Critique: marcelramos.com Mockups design canvas (13 artboards)

Method: dual-agent (A: design review · B: detector + browser evidence)

## Design Health Score — 20/36 (56%, Acceptable). Heuristic 10 n/a.
1 Visibility 2 · 2 Real world 3 · 3 Control 3 · 4 Consistency 1 · 5 Error prevention 2 · 6 Recognition 3 · 7 Efficiency 3 · 8 Minimalism 2 · 9 Error recovery 1 · 10 n/a

## Specificity verdict
Derivative: structure is Brittany Chiang v4 (numbered headings, ▹, rails, job tabs, folder cards, archive table with her verbatim subtitle, offset-shadow button), plus Hamish Williams effects (decoder name, laptop frames, gradient field). Only the amber-on-graphite palette and chamfered M logo are Marcel's own. Detector: 30 findings (overused-font 19, hero-eyebrow 6 [4 FP], marquee, radial-halo, hard-offset-shadow, cramped-padding FP, wide-tracking FP); static scan blind to script-filled theme vars, light theme, and var()-based blobs. Overlay unavailable (cross-origin artboard frame).

## Priority issues
- [P0] Identity is a recognizable Brittany Chiang v4 clone with Hamish Williams effects layered on: drop the signatures, rewrite the archive subtitle, and build one owned motif (the logo chamfer). /impeccable shape → bolder
- [P1] Recruiter conversion path weak: the résumé is a 13px header button, missing on WIP, 404, and blog, and hidden behind the menu on mobile. Contact is mailto-only. Two different emails (WIP gmail). No location or work-permit status. /impeccable clarify
- [P1] No :focus-visible anywhere. Body-text links are distinguishable by color alone (1.04 and 1.59:1, WCAG 1.4.1). The skip link stays invisible on focus. Tabs lack the keyboard pattern. The marquee can't be paused by keyboard or touch (2.2.2). The drawer is not a dialog, and its backdrop is a clickable div. The Main hamburger is dead. 20+ targets are under 44px. /impeccable harden → audit
- [P1] Layout hierarchy: ragged section left edges (900/700/1140/1000/600 containers). The h2 is smaller than the h3 project titles. 8 identical outline CTAs. min-height 680 on featured items inflates the page to ~2,400px. /impeccable layout → distill
- [P2] Blur blobs: a trope, a performance cost (infinite animation plus a mousemove setState re-render), muddy in light mode. The rust light accent shifts the brand hue. OG role text 2.2–3.2:1 over the blob. The photo tint makes a silhouette. /impeccable quieter → colorize
- [P2] DS drift: header height and padding, line-height 1.6/1.5/normal, off-scale font sizes and spacing, untokenized --kw/--str/shadow, fake Default/Big button variants, reduced-motion spec unimplemented, DS boards clipped at 1360. /impeccable polish → document
- [P2] Missing states and mobile coverage: empty tag filter, Show less, long-name overflow, only hero+drawer mocked for mobile, no socials on the home footer at mobile. /impeccable harden → adapt
- [P3] Generic, repetitive copy: tagline, WIP, 404, "8+ years" ×3. /impeccable clarify

## Persona red flags
Jordan: résumé buried, one job at a time, no work-auth, mismatched emails. Riley: blank empty filter, prev and next point to the same post, all mobile menu links point to #section, 3 tag mechanisms. Casey: only the hero is mobile, résumé hidden, no socials, heavy blur. Sam: no focus, invisible skip link, tabs and drawer semantics, unpausable marquee, duplicate accessible names, ↗ announced.

## Strengths
Token contrast passes everywhere (≥4.5:1 both themes), reduced-motion guards, the BlogPost reading page, a rigorous logo exploration.
