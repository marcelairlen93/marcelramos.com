// /og/default.png: the Open Graph image of every page except blog posts.
// See docs/design-system/logo-and-identity.md#open-graph-images.
import { defaultOgImage } from "@marcelramos/ui/og/default";
import type { APIRoute } from "astro";
import { getEntry } from "astro:content";

export const GET: APIRoute = async () => defaultOgImage(await getEntry("site", "hero"));
