// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://marcelramos.com",
  output: "static",
  // MDX so the posts collection includes .mdx posts (the Writing section lists them)
  integrations: [mdx(), sitemap()],
});
