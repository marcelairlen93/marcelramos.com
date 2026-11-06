// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { headersFile } from "@marcelramos/config/headers";
import { postsDir } from "@marcelramos/content";
import { readFileSync, readdirSync } from "node:fs";
import { defineConfig } from "astro/config";
import YAML from "yaml";
import { codeBlock, codeTheme } from "./src/utils/code-block";
import { headingAnchors } from "./src/utils/heading-anchors";
import { readingTime } from "./src/utils/reading-time";

// Each post's last change (updatedDate, else pubDate) by slug, for the
// sitemap's lastmod. The config can't use astro:content, so it reads the
// frontmatter itself. File names are the post ids: the vault sync writes
// them as slugs and strips any `slug` field.
const postsUrl = new URL(`${postsDir}/`, import.meta.url);
const lastmod = new Map(
  readdirSync(postsUrl)
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => {
      const text = readFileSync(new URL(name, postsUrl), "utf8");
      const data = YAML.parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "") ?? {};
      return [name.replace(/\.mdx?$/, ""), new Date(data.updatedDate ?? data.pubDate)];
    }),
);

export default defineConfig({
  site: "https://blog.marcelramos.com",
  output: "static",
  // Inline the CSS so the fonts start downloading sooner (LCP budget, docs/technology.md)
  build: { inlineStylesheets: "always" },
  markdown: {
    processor: satteri({ mdastPlugins: [readingTime], hastPlugins: [headingAnchors] }),
    // Code blocks: theme from the code tokens, figure with a caption row
    syntaxHighlight: "shiki",
    shikiConfig: { theme: codeTheme, transformers: [codeBlock] },
  },
  integrations: [
    mdx(),
    headersFile(),
    sitemap({
      // Tag pages copy the index; thin ones are noindex (see tags/[tag].astro)
      filter: (page) => !new URL(page).pathname.startsWith("/tags/"),
      serialize(item) {
        const date = lastmod.get(new URL(item.url).pathname.replaceAll("/", ""));
        return date ? { ...item, lastmod: date.toISOString() } : item;
      },
    }),
  ],
});
