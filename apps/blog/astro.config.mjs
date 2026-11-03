// @ts-check
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { readingTime } from "./src/utils/reading-time";

export default defineConfig({
  site: "https://blog.marcelramos.com",
  output: "static",
  // Inline the CSS so the fonts start downloading sooner (LCP budget, docs/technology.md)
  build: { inlineStylesheets: "always" },
  markdown: {
    processor: satteri({ mdastPlugins: [readingTime] }),
    // Plain <pre> until the Shiki theme from the code tokens lands with the
    // code block (build step 5.3); prose.css styles it meanwhile
    syntaxHighlight: false,
  },
  integrations: [mdx(), sitemap()],
});
