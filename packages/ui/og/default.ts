// The default Open Graph image of both sites: the home tagline with its
// accent end, from content/site/hero.md. Each app's /og/default.png.ts
// passes in its hero entry, since astro:content only exists inside an app.
import { pngResponse, renderOgImage } from "./og-image";

interface HeroEntry {
  data: { tagline?: string; taglineAccent?: string };
}

export async function defaultOgImage(hero: HeroEntry | undefined): Promise<Response> {
  const { tagline, taglineAccent } = hero?.data ?? {};
  if (!tagline) throw new Error("content/site/hero.md needs a tagline for the OG image");
  return pngResponse(await renderOgImage({ headline: tagline, accent: taglineAccent }));
}
