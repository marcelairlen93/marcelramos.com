// Published posts, newest first (drafts too in dev), their reading time and
// their tags.
import { byDateDesc, isVisible } from "@marcelramos/content";
import { getCollection, render, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"posts">;

// How many tags the TagFilter shows next to "all"
const FILTER_TAGS = 8;

export async function getPosts(): Promise<Post[]> {
  return (await getCollection("posts", (post) => isVisible(post, import.meta.env.DEV))).sort(
    byDateDesc((post) => post.data.pubDate),
  );
}

// Minutes, from the reading-time plugin
export async function minutesRead(post: Post): Promise<number> {
  const { remarkPluginFrontmatter } = await render(post);
  return remarkPluginFrontmatter.minutesRead as number;
}

export function tagPath(tag: string): string {
  return `/tags/${tag}/`;
}

// Every tag used by the given posts
export function allTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((post) => post.data.tags))];
}

// The most used tags, most posts first, then alphabetical
export function topTags(posts: Post[]): string[] {
  const counts = new Map<string, number>();
  for (const tag of posts.flatMap((post) => post.data.tags)) {
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts]
    .sort(([a, countA], [b, countB]) => countB - countA || a.localeCompare(b))
    .slice(0, FILTER_TAGS)
    .map(([tag]) => tag);
}

// Props for a PostList row
export function listItem(post: Post) {
  const { title, description, pubDate, tags } = post.data;
  return { href: `/${post.id}/`, title, description, date: pubDate, tags };
}
