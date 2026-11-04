// /og/default.png: the Open Graph image of every page without its own (both
// sites): the hero tagline with its accent end.
import { site } from "@marcelramos/config";
import { taglineParts } from "@marcelramos/content";
import { ogImage } from "@marcelramos/ui/og/og-image.ts";
import { getEntry } from "astro:content";

export async function GET() {
  const { lead, accent } = taglineParts(await getEntry("site", "hero"));
  return ogImage({ title: lead, accent, meta: `${site.role} · ${new URL(site.url).host}` });
}
