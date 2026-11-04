// Builds the apps that list posts (site, blog) a second time, from the fake
// posts in tests/fixtures/posts/, into apps/<app>/dist-fixtures/. Only the
// Playwright projects site-posts and blog-posts and the blog's post-page
// Lighthouse run use it; dist/ (real content) is what deploys.
// Usage: node scripts/build-fixtures.mjs [app...] (default: site blog).
// See docs/infrastructure.md#cicd-github-actions.
import { spawnSync } from "node:child_process";

const apps = process.argv.length > 2 ? process.argv.slice(2) : ["site", "blog"];

for (const app of apps) {
  // One command string: the shell finds pnpm on Windows too (pnpm.cmd)
  const { status } = spawnSync(`pnpm --filter ${app} exec astro build --outDir dist-fixtures`, {
    // Relative to the app folder, like the default content/posts
    env: { ...process.env, POSTS_DIR: "../../tests/fixtures/posts" },
    stdio: "inherit",
    shell: true,
  });
  if (status !== 0) process.exit(status ?? 1);
}
