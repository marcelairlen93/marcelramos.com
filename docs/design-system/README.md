# Design system

Status: **v1.0, "Paper"** (chosen 2026-11-02, specced 2026-11-02). Light Graphite & Amber surfaces, hairline rules, mono labels, pill buttons and a warm contact card. Palette, typefaces and logo are our own. The design is no longer derived from any reference site.

Every page and every interaction state is drawn on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD). **Page "Round 5 · Critique fixes" is the source of truth**: home (desktop and mobile), blog post, archive, blog index, 404, the mobile menu and the interaction-states sheet. Rounds 1–4 are kept for history. Round 5 applies the fixes from the Impeccable critique of 2026-11-02.

> **Code status.** Since build step 4b.1, `packages/ui`, `apps/site` and `apps/wip` use the Paper tokens and fonts, and the shared pieces (SkipLink, SiteHeader, Button, EmailCopy, ContactCard, Footer, NotFound, PostListItem, Icon, Logo), the hero and the WIP page follow these specs. Since step 4.2 so do the home sections (SectionLabel, ImpactGrid, AboutSection, Timeline, StackTable, WritingTeaser). Since step 4.3 so does the archive (ArchiveTable), and since step 4.4 the MobileMenu. Since step 5.1 the blog index (FeaturedPost, PostListItem rows, the RSS line) and the PostLayout header and prose follow them too, since step 5.2 TagChip, TagFilter and the tag pages, since step 5.3 the rest of PostLayout (code block, heading anchors, TOC, author box, prev/next), and since step 5.4 the Open Graph images ([logo-and-identity.md](logo-and-identity.md#open-graph-images)) ([build plan](../README.md#build-plan)).

## Files

| File | Contents |
| --- | --- |
| [colors.md](colors.md) | Semantic color tokens (light only), contrast table, usage rules |
| [typography.md](typography.md) | Fonts, scale, heading and label patterns |
| [layout-and-spacing.md](layout-and-spacing.md) | Breakpoints, container, section rhythm, spacing scale, radii, z-index |
| [motion.md](motion.md) | Durations, easing, hover and focus transitions, reduced motion |
| [components.md](components.md) | Component specs with every state |
| [logo-and-identity.md](logo-and-identity.md) | Logo, signature cut corner, favicon, OG images, voice |

## Principles

1. **The recruiter's 30 seconds come first.** Name, role, current company, location, the résumé and the email are visible on every page without hunting. Every page shares one header (Experience · Archive · Blog · Résumé) and ends with the contact card.
2. **Proof over decoration.** Numbers, tables and dated lists carry the page. No ornament that a real fact could replace.
3. **One accent, used on purpose.** Amber marks actions, numbers and a single emphasized phrase per page (the home tagline). It never fills large areas; the warm cream is the only tinted surface.
4. **Hairlines, not boxes.** Structure comes from 1px rules and ruled cells. Cards are rare: the contact card, the latest-post card, the author box.
5. **Mono for data, not costume.** JetBrains Mono is for dates, tech lists, table headers, section labels, code and measurements. Prose and UI are Hanken Grotesk.
6. **Calm motion.** Only color, background and border change on hover and focus, plus a 4px arrow nudge. No loaders, reveals or animated backgrounds.
7. **Accessible as drawn.** WCAG 2.2 AA, 44px targets, the same visible focus ring on every control, a skip link on every page, real elements. Rules in [frontend-guidelines.md](../frontend-guidelines.md#2-accessibility).
8. **Tokens first.** Components use semantic tokens (`--color-accent`), never raw hex values.
9. **Semantic and reusable.** Repeated UI becomes one component with variants. See [frontend-guidelines.md](../frontend-guidelines.md).

## Token naming

```
--{category}-{role}[-{variant}]
--color-text-muted
--color-accent-hover
--space-8
--font-size-display-md
--radius-full
--duration-fast
```

Tokens are plain CSS custom properties on `:root` in `packages/ui/styles/tokens.css`. There is one theme (light), so there are no theme overrides. See [../technology.md](../technology.md#styling).
