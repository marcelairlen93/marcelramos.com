// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { headersFile } from "@marcelramos/config/headers";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://marcelramos.com",
  output: "static",
  // Inline the CSS so the fonts start downloading sooner (LCP budget, docs/technology.md)
  build: { inlineStylesheets: "always" },
  // MDX so the posts collection includes .mdx posts (the Writing section lists them)
  integrations: [mdx(), sitemap(), headersFile()],
});
