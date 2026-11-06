# Logo and identity

References: [../references/visual-identity-inspiration.md](../references/visual-identity-inspiration.md)

## Logo: Concept A

An **M in a rounded square with one cut corner**, chosen 2026-10-30 from concepts A–D on the [first design canvas](https://claude.ai/artifact/Y1m4B4AVA7aZJJ1ZE6uBHb). On 2026-11-02 Marcel compared it with five new marks (Breakout, Shared, Twin arches, Atlantic wave, Caret; "Logo options" on the [redesign canvas](https://claude.ai/artifact/QDqpLFcBD6m2rTxVydAmWD), Round 1) and kept it as the cleanest. It is drawn in `packages/ui/components/Logo.astro` from the path data in `packages/ui/logo.ts`, which NotFound, the OG image and the icon script share.

### Construction
- Artboard 48×48, stroke 3px, `stroke-linecap: round`, `stroke-linejoin: round`, `fill: none`.
- Container: `M8 4H34L44 14V40A4 4 0 0 1 40 44H8A4 4 0 0 1 4 40V8A4 4 0 0 1 8 4Z`, a 40×40 square at (4,4), radius 4, top-right corner chamfered by 10px.
- M: `M16 33V16L24 27L32 16V33`, one polyline.
- Stroke uses `currentColor`; in the header it is `--color-accent`, next to the name "Marcel Ramos" in Bricolage Grotesque 700, 18px. Size 38×38 in the desktop header and 34×34 on mobile.
- The logo has no hover animation (the old split effect belonged to the previous direction).

## Signature cut corner

The logo's cut corner is the identity's one recurring shape. It appears, always subtly, as:
- the hero portrait's radius (`--radius-signature`: one big bottom-left curve), and the smaller avatar radii on the blog;
- the stack table's "used" mark (`--radius-mark`);
- the "0" of the 404 page, drawn as the logo's container outline in `accent`.

Don't add it anywhere else as decoration; three echoes are enough.

## Favicon set
- `favicon.svg`: the logo in `#9A4507` (light only, no `prefers-color-scheme` swap).
- `favicon.ico` 32×32 fallback.
- `apple-touch-icon.png` 180×180: accent mark on `#F2F2F2`, with padding.
- `site.webmanifest` with 192/512 icons, `theme_color` `#F2F2F2`.

## Open Graph images
- 1200×630, generated at build time, in the Paper palette (light).
- Default (home, archive): `#F2F2F2` background, logo and "Marcel Ramos" top-left, the tagline in Bricolage 700 `text-strong` with its accent half, "Senior Frontend Engineer · marcelramos.com" in mono `text-muted` bottom-left, a 1px `border` rule above it.
- Blog posts: same frame, the post title instead of the tagline (no accent), date and reading time in mono.
- Built in `packages/ui/og/og-image.ts` (since step 5.4): padding 72px, logo 64px and name 32px, title 76px (60px past 60 characters) with line height 1.1 and `--letter-spacing-display`, mono line 24px. The site serves `/og/default.png`, the blog `/og/<slug>.png`; the blog's other pages use the portfolio's default image.

## Voice and tone

From [PRODUCT.md](../../PRODUCT.md#brand-commitments): technical, light, detail-oriented; first person, plain words, honest numbers.

| Do | Don't |
| --- | --- |
| First person, plain English, short sentences | Buzzwords ("passionate", "ninja", "expert", "principal") |
| Concrete outcomes with real numbers ("CI from 9 to 2 minutes") | Long tech-stack lists in prose |
| Warmth where it helps: "Write to me. I answer." | Jokes in experience lines |
| Honest status: "First post in December 2026", "Client work stays private" | Empty sections or invented content |

Section headings are short and our own: Impact, Where I've been, Same craft, any stack, Writing; on the blog: Blog (the index `h1`), Latest, All posts. The home section headings and intros are written in the vault (`50 Website/site/`, synced to `content/site/`).

## Credits

The footer carries no design credit (decided 2026-11-02): Paper is our own design and isn't derived from Hamish Williams or Brittany Chiang, whose sites shaped the previous direction. Their teardowns stay in [references/](../references/) as history. If a future design element is derived from someone's work, the footer credits them again ([PRODUCT.md](../../PRODUCT.md#brand-commitments)).
