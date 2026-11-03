// RSS feed of every published post, newest first (docs/features.md#blog--p1).
import rss from "@astrojs/rss";
import { site } from "@marcelramos/config";
import type { APIContext } from "astro";
import { getPosts } from "../utils/posts";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} · Blog`,
    description: "Once a month, about frontend, testing and how teams work.",
    site: context.site ?? site.blogUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/${post.id}/`,
    })),
    customData: `<language>${site.locale}</language>`,
  });
}
