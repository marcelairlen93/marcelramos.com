// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { codeBlock, codeTheme } from "./src/utils/code-block";
import { headingAnchors } from "./src/utils/heading-anchors";
import { readingTime } from "./src/utils/reading-time";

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
  integrations: [mdx(), sitemap()],
});
