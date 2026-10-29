# Reference analysis: Robb Owen

- **Live site:** https://robbowen.digital/
- **Who:** Robb Owen, independent creative developer, South Wales
- **Stack:** static HTML + one vanilla JS bundle (`/assets/js/main.js`, ~49 KB) + CSS. Pointer/scroll/gyroscope tracking uses his own open-source library **[Tornis](https://github.com/robb0wen/tornis)**.
- **Analysed:** 2026-10-28, from the page HTML, CSS and JS

> **Status 2026-10-28: not used.** Marcel chose a real photo in About instead of the illustrated avatar. Kept for reference.

## What Marcel liked

| Liked | Take? |
| --- | --- |
| Hero avatar that follows the mouse | **Yes** |

## How the avatar works

The avatar is a **hand-drawn SVG illustration split into layers**, each in its own `<g>`/`<svg>` so it can move independently:

```
avatar
└─ avatar__animwrap
   ├─ head__rotation          ← whole head tilts (roll)
   │  └─ head__yaw            ← turns left/right
   │     └─ head__y           ← "breathing" bob
   │        ├─ ears (left/right)   ← shift opposite to the turn (parallax)
   │        ├─ hair, shading       ← .face-tilt
   │        ├─ eyebrows (L/R)      ← raise/lower, set via --eyebrow-l / --eyebrow-r
   │        ├─ eyes
   │        │  └─ eyes__x / eyes__y ← pupils follow the pointer
   │        │     └─ eye__dot, eye__lid, glasses
   │        ├─ nose (breath), mouth, beard (chin, lip, tache)
   └─ neck, neck__shadow, adam's apple (breath)
```

| Behavior | Implementation |
| --- | --- |
| Head turns toward the pointer | JS sets transforms on `head__yaw` / `head__rotation` / `face-tilt` from the pointer position; CSS `transition: transform .35s ease-out` smooths it. `transform-origin: 50% 80%` (pivot near the neck) |
| Eyes follow the pointer | `eyes__x` / `eyes__y` translate, fast `transition: .1s ease-out` so the eyes lead and the head lags. That lag is what makes it feel alive |
| Parallax depth | Ears, beard and mouth shift by different amounts than the face |
| Neck shadow | Moves slower (`.4s ease-in-out`) than the head |
| Idle "breathing" | CSS keyframes `breath`, `breathHead`, `breathNose`, 2.5 s `alternate infinite` |
| Expressions | Eyebrow and mouth paths change with state (e.g. the `creeper` class slows the eyes to `.3s` for a "suspicious" look) |
| Mobile | Tornis also reads **device orientation** (gyroscope), so the head reacts to tilting the phone |
| Ready state | `.avatar--ready` turns on `will-change` and transitions only once the script is loaded; before that it's a static drawing |

Other parts of the page: a dotted background header (`dot-header`), big serif headings (**Bitter**), system sans body, "S c r o l l" spaced-letter cue.

## What we take

| Element | Decision | Notes |
| --- | --- | --- |
| Layered SVG avatar whose head and eyes follow the pointer | **Take** | Needs an **illustrated portrait of Marcel**, drawn in layers (see below) |
| Eyes fast, head slow, shadow slower | **Take** | The key to the effect; three transition speeds |
| Idle breathing | **Take** | Very subtle; off with reduced motion |
| Gyroscope on mobile | **Consider** | iOS needs a permission prompt for `DeviceOrientationEvent`; probably skip and keep the avatar static on touch |
| Expressions (eyebrows/mouth react to hover on links, etc.) | **Consider** | e.g. eyebrows raise when hovering "Say Hello" |
| Tornis library | **Skip** | A ~40-line pointer tracker with `requestAnimationFrame` is enough |

## Where it goes on our site

The hero already has the animated background ([hamish-williams.md](hamish-williams.md)). Two interactive pieces in the same viewport will compete. Options:

| Option | Hero | About |
| --- | --- | --- |
| A | Animated background | **Avatar replaces the About photo** (duotone photo dropped) |
| B | Avatar in front of a calmer background (the shader is just a soft glow behind the avatar) | Real photo |
| C | Avatar only, no WebGL | Real photo |

Recommendation: **B**. The avatar becomes the hero's focal point, and the shader becomes a soft animated halo behind it (like Nelson Lai's blurred glow, but alive). That also makes the WebGL part cheaper. Decision pending (see [../open-questions.md](../open-questions.md)).

## Asset requirements for the illustration

- Vector portrait (Figma/Illustrator), front-facing, drawn with the turn in mind (face features slightly inset from the head outline so they can shift ±10–15px).
- Separate named layers: head base, hair, ears L/R, eyebrows L/R, eyes (white, pupil, lid), glasses if any, nose, mouth, beard if any, neck, neck shadow, shoulders/body.
- Flat colors mapped to our tokens (`currentColor` / CSS variables) so it works in both themes.
- Exported as one inline SVG, ≤ 30 KB.
- Who draws it: Marcel, a commissioned illustrator, or a generated base cleaned up by hand. Open question.
