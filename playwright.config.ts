import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// One project per app, served from its built dist/ with `astro preview`.
// Only built apps are tested, so CI tests exactly the apps it built.
const apps = [
  { name: "wip", port: 4320 },
  { name: "site", port: 4321 },
  { name: "blog", port: 4322 },
].filter(({ name }) => existsSync(`apps/${name}/dist`));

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
  webServer: apps.map(({ name, port }) => ({
    command: `pnpm --filter ${name} preview`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  })),
});
