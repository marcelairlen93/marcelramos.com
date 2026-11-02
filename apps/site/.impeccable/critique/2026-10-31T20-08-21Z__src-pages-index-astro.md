---
target: marcelramos.com portfolio home
total_score: 17
max_score: 32
na_heuristics: 7,10
p0_count: 3
p1_count: 9
target_identity: "file:C:\\Users\\Marcel\\Desktop\\Projects\\marcelramos.com\\apps\\site\\src\\pages\\index.astro"
target_fingerprint: "sha256:f131781a124fb135b7ce73d2c05b658baae3a34fafd257e5c6b0d9f887bb482b"
target_path: "C:\\Users\\Marcel\\Desktop\\Projects\\marcelramos.com\\apps\\site\\src\\pages\\index.astro"
timestamp: 2026-10-31T20-08-21Z
slug: src-pages-index-astro
---
# Critique + audit: apps/site home (src/pages/index.astro) — 2026-10-31
Method: dual-agent. Heuristics 17/32 (53%, Acceptable; 7 and 10 n/a). Audit 12/20 (Acceptable).
Heuristics: H1 2, H2 3, H3 1, H4 2, H5 2, H6 3, H7 n/a, H8 2, H9 2, H10 n/a.
Audit: A11y 2, Perf 3, Theming 3, Responsive 2, Integrity 2.
Priority issues:
- P0 No navigation at <=768px (Header.astro:84-89 hides .links; MobileMenu unbuilt)
- P0 Sticky 100px header hides anchor targets and focused elements; no scroll-padding-top (global.css) — WCAG 2.4.11
- P0 /archive link 404s (Projects.astro:20)
- P1 Design reads as a Brittany Chiang v4 clone; footer credits it (Footer.astro:22-29)
- P1 Selected work: min-height 90vh per project -> ~2,900px of voids (FeaturedProject.astro:55)
- P1 Section left edges inconsistent (150/270/370/220/420 at 1440)
- P1 Generated "01." / "▹" / "·" announced by screen readers (SectionHeading.astro:28-34, Experience.astro:94-99, TechList.astro:35-38)
- P1 Light-mode duotone photo renders near-black (About.astro:101-102; screen overlay missing)
- P1 Contact is mailto-only; availability never rendered (Contact.astro:21-23)
- P1 404: footer floats, weak recovery (reset.css body not flex column)
- P1 100px header on mobile/zoom (Header.astro:44)
- P1 (content) all copy, photo, covers, resume.pdf are placeholders
Detector: source 0; URL scan wide-tracking (FP), kicker-above-heading (true, mobile), 5 stragglers (no text-wrap: pretty).
Lighthouse 100x4 mobile+desktop; axe 0 violations; contrast all pass; no overflow 320-1440; lint + 16/16 Playwright pass.
