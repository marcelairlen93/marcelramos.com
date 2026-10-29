# Reference analysis: Nelson Lai

- **Live site:** https://nelsonlai.dev/
- **Source:** https://github.com/nelsonlaidev/nelsonlai.dev (MIT)
- **Stack:** Next.js, Tailwind CSS v4, shadcn/ui-style tokens, Motion, oRPC, next-intl
- **Analysed:** 2026-10-28, from the source and page text

> **Status 2026-10-28:** Stacks marquee kept (without the card/bento); Coding hours dropped (no WakaTime, replaced by an "8+ years" stat); neutral colors adopted.

## What Marcel liked

| Liked | Take? |
| --- | --- |
| "Coding hours" card | **Yes** |
| "Stacks" card | **Yes** |
| Avatar animation that follows the mouse | Turned out to be from **Robb Owen**: see [robb-owen.md](robb-owen.md) |
| Color scheme, as inspiration for the light theme | **Yes** |

## Home page structure

1. **Hero**: "I'm Nelson, a Full Stack Engineer building Amazing websites using React." + round avatar + "Hong Kong • UTC/GMT +8".
2. **Selected projects**: two large cards, "See all projects".
3. **About me**: a **bento grid** of small cards: Location (draggable globe), Stacks, Connect (social links), Coding hours, Favourite framework. "Know more about me".
4. **Latest articles**: two posts, "See all articles".
5. **Get in touch**: avatar, tags, email button.
6. Footer: nav repeated, socials, language switch.

## Coding hours (`src/components/home/coding-hours.tsx`)

- Small card: clock icon + "Coding hours" label, then one big number "N hrs".
- Data from the **WakaTime API** (`/users/current/all_time_since_today`), fetched **at runtime** through a server route that keeps the API key secret. Shows `--` while loading.
- For our static site: fetch at **build time** and rebuild daily (details in [../features.md](../features.md#coding-hours--p1)). Requires Marcel to use WakaTime in his editor.

## Stacks (`src/components/home/stacks-card.tsx`)

- Card with a lightning icon + "Stacks" label.
- Two rows of 40px brand icons (Simple Icons) in an infinite **marquee**, the second row scrolling in the **opposite direction**.
- Pure CSS animation (`translate` keyframes on a duplicated list).

## Avatar

- In the source, the hero avatar only **scales in** on load (`scale 0 → 1`, 300ms) over a blurred purple→orange gradient glow. No mouse tracking was found (`mousemove`/`pointermove` appear only in the draggable globe card).
- The mouse-following avatar Marcel liked is on robbowen.digital: [robb-owen.md](robb-owen.md).
- The blurred gradient glow behind the avatar is still worth keeping in mind.

## Colors

Both themes are **pure neutral grays** (OKLCH chroma 0, shadcn "neutral"), with color only in small accents.

| Token | Light | Dark |
| --- | --- | --- |
| `--background` | `oklch(1 0 0)` (white) | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0 0)` |
| `--muted-foreground` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` |
| `--border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` |
| Email button | red gradient `rgb(210 10 30) → rgb(239 90 90)` | same |
| Avatar glow | purple-700 → orange-700, 50% opacity, `blur-2xl` | same |

Cards in light mode are separated by **soft layered shadows** (`shadow-feature-card`) instead of a tinted background. That gives the clean white look.

Applied to our light theme as an alternative in [../design-system/colors.md](../design-system/colors.md#light-theme-option-b-neutral).

## Typography

Geist Sans + Geist Mono, the same pairing we chose.

## What we take

| Element | Decision |
| --- | --- |
| Coding hours card | **Take** (build-time data) |
| Stacks marquee, two rows, opposite directions | **Take**; pauses on hover/focus, static grid with reduced motion |
| Bento grid "About me" | **Consider**: could hold Location, Stacks, Coding hours, Connect, Currently |
| Neutral white light theme with soft card shadows | **Take as option B** for the light theme |
| Small gradient glow behind the avatar | **Consider**, in our accent colors |
| Guestbook, Spotify widget, i18n | **Skip** for now |
