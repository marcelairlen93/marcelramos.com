import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// One project per app, served from its built dist/ with `astro preview`, plus
// site-posts and blog-posts: the same apps built from the fake test posts into
// dist-fixtures/ (pnpm build:fixtures). Only built apps are tested, so CI
// tests exactly the apps it built.
const apps = [
  { name: "wip", app: "wip", dist: "dist", port: 4320 },
  { name: "site", app: "site", dist: "dist", port: 4321 },
  { name: "blog", app: "blog", dist: "dist", port: 4322 },
  { name: "site-posts", app: "site", dist: "dist-fixtures", port: 4323 },
  { name: "blog-posts", app: "blog", dist: "dist-fixtures", port: 4324 },
].filter(({ app, dist }) => existsSync(`apps/${app}/${dist}`));

export default defineConfig({
  testDir: "tests",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // The JSON report feeds the CI job summary (.github/scripts/checks-summary.sh)
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }], ["json", { outputFile: "reports/playwright.json" }]]
    : "list",
  projects: apps.map(({ name, port }) => ({
    name,
    testMatch: `${name}/**/*.spec.ts`,
    use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${port}` },
  })),
  webServer: apps.map(({ app, dist, port }) => ({
    // --ignore-lock keeps every server in the foreground, owned by Playwright:
    // Astro allows one tracked preview per app (site and site-posts run side
    // by side), and run by an AI agent it moves tracked previews to the
    // background, which Playwright reads as the server exiting early
    command: `pnpm --filter ${app} exec astro preview --outDir ${dist} --port ${port} --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  })),
});
