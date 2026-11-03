// Published posts, newest first (drafts too in dev), and their reading time.
import { byDateDesc, isVisible } from "@marcelramos/content";
import { getCollection, render, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

export async function getPosts(): Promise<Post[]> {
  return (await getCollection("posts", (post) => isVisible(post, import.meta.env.DEV))).sort(
    byDateDesc((post) => post.data.pubDate),
  );
}

// Minutes, from the reading-time remark plugin
export async function minutesRead(post: Post): Promise<number> {
  const { remarkPluginFrontmatter } = await render(post);
  return remarkPluginFrontmatter.minutesRead as number;
}
