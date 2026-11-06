// @ts-check
import { headersFile } from "@marcelramos/config/headers";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://marcelramos.com",
  output: "static",
  // Inline the CSS so the fonts start downloading sooner (LCP budget, docs/technology.md)
  build: { inlineStylesheets: "always" },
  integrations: [headersFile()],
});
