// Sätteri mdast plugin: adds `minutesRead` to each post's frontmatter at
// build time (docs/content-structure.md#posts), from the words in its text.
// Read it from `render(post).remarkPluginFrontmatter.minutesRead`.
import { defineMdastPlugin } from "satteri";

const WORDS_PER_MINUTE = 230;

export const readingTime = defineMdastPlugin({
  name: "reading-time",
  after(root, context) {
    if (context.data.astro === undefined) return;
    const words = context.textContent(root).split(/\s+/).filter(Boolean).length;
    context.data.astro.frontmatter.minutesRead = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  },
});
