# Design

The design system for marcelramos.com and blog.marcelramos.com is documented in [docs/design-system/](docs/design-system/README.md). This file only points there, so design tools and coding agents that look for a `DESIGN.md` use the same source instead of generating their own spec.

| Topic | Spec |
| --- | --- |
| Overview and principles | [docs/design-system/README.md](docs/design-system/README.md) |
| Colors | [colors.md](docs/design-system/colors.md) |
| Typography | [typography.md](docs/design-system/typography.md) |
| Layout and spacing | [layout-and-spacing.md](docs/design-system/layout-and-spacing.md) |
| Motion | [motion.md](docs/design-system/motion.md) |
| Components | [components.md](docs/design-system/components.md) |
| Logo and identity | [logo-and-identity.md](docs/design-system/logo-and-identity.md) |
| Tokens (code) | [packages/ui/styles/tokens.css](packages/ui/styles/tokens.css) |
| Rules for UI code | [docs/frontend-guidelines.md](docs/frontend-guidelines.md) |

The specs above describe **"Paper"** (chosen and specced 2026-11-02). Its mockups are on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD); page "Round 5 · Critique fixes" is the source of truth, including the interaction-states sheet. The original [design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb) holds the previous direction. The code follows Paper since build step 4b.1 (tokens, fonts, shared header, contact card, footer, 404, hero and the WIP page, removed in L.7); the home sections, the archive and the mobile menu followed in steps 4.2–4.4 ([build plan](docs/README.md#build-plan)).

When the design changes, update the files above, not this one.
