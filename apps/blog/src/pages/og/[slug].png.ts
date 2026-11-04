// /og/<slug>.png: each post's Open Graph image, with its title, date and
// reading time. A post's `ogImage` field replaces it in the page head.
import { formatDate } from "@marcelramos/content";
import { ogImage } from "@marcelramos/ui/og/og-image.ts";
import type { APIRoute } from "astro";
import { getPosts, minutesRead, type Post } from "../../utils/posts";

export async function getStaticPaths() {
  return (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute<{ post: Post }> = async ({ props: { post } }) =>
  ogImage({
    title: post.data.title,
    meta: `${formatDate(post.data.pubDate)} · ${await minutesRead(post)} min read`,
  });
