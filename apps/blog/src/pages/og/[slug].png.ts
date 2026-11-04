// /og/<slug>.png: a post's Open Graph image, its title with the date and
// reading time. See docs/design-system/logo-and-identity.md#open-graph-images.
import { formatDate } from "@marcelramos/content";
import { pngResponse, renderOgImage } from "@marcelramos/ui/og/og-image";
import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts, minutesRead, type Post } from "../../utils/posts";

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  // A post with its own ogImage needs no generated one
  return posts
    .filter((post) => !post.data.ogImage)
    .map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ post: Post }> = async ({ props: { post } }) => {
  const meta = `${formatDate(post.data.pubDate)} · ${await minutesRead(post)} min read`;
  return pngResponse(await renderOgImage({ headline: post.data.title, meta }));
};
