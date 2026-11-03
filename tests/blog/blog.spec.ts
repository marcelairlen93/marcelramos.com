import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("header is the shared one, with Blog as the current item", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Marcel Ramos, home" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/",
  );
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Blog" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("banner").getByRole("link", { name: /Résumé/ })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
});

test("index shows the newest post as a card, then the others, then RSS", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Writing");
  const latest = page.getByRole("region", { name: "Latest" });
  await expect(latest.getByRole("heading", { level: 3 })).toHaveText("Placeholder Second Post");
  await expect(latest).toContainText("min read");
  const all = page.getByRole("region", { name: "All posts" });
  // Newest first; the draft is left out of production builds
  await expect(all.getByRole("heading", { level: 3 })).toHaveText([
    "Placeholder First Post",
    "Placeholder Third Post",
  ]);
  await expect(page.getByRole("link", { name: "Subscribe via RSS" })).toHaveAttribute(
    "href",
    "/rss.xml",
  );
});

test("a post has the back link, title, byline and body", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Placeholder First Post" }).click();
  await expect(page).toHaveURL("/placeholder-first-post/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Placeholder First Post");
  await expect(page.getByRole("link", { name: "All posts" })).toHaveAttribute("href", "/");
  const article = page.getByRole("article");
  await expect(article).toContainText("Sep 1, 2026 · 1 min read");
  await expect(article.getByRole("heading", { level: 2 }).first()).toHaveText(
    "A placeholder heading",
  );
});

test("an updated post shows both dates", async ({ page }) => {
  await page.goto("/placeholder-second-post/");
  await expect(page.getByRole("article")).toContainText(
    "Oct 1, 2026 · updated Oct 15, 2026 · 1 min read",
  );
});

test("tag filter shows all plus the most used tags, all current on the index", async ({ page }) => {
  await page.goto("/");
  const filter = page.getByRole("navigation", { name: "Filter by tag" });
  // Most used first, then alphabetical; drafts' tags are left out
  await expect(filter.getByRole("link")).toHaveText(["all", "placeholder", "css", "typescript"]);
  await expect(filter.getByRole("link", { name: "all" })).toHaveAttribute("aria-current", "page");
  await filter.getByRole("link", { name: "css" }).click();
  await expect(page).toHaveURL("/tags/css/");
});

test("a tag page lists only its posts, with its chip current", async ({ page }) => {
  await page.goto("/tags/css/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Posts tagged css");
  await expect(page.getByText("1 post, newest first.")).toBeVisible();
  const filter = page.getByRole("navigation", { name: "Filter by tag" });
  await expect(filter.getByRole("link", { name: "css" })).toHaveAttribute("aria-current", "page");
  await expect(filter.getByRole("link", { name: "all" })).not.toHaveAttribute("aria-current");
  const posts = page.getByRole("region", { name: "Posts tagged css" });
  await expect(posts.getByRole("heading", { level: 3 })).toHaveText(["Placeholder First Post"]);
  await expect(page.getByRole("link", { name: "All posts" })).toHaveAttribute("href", "/");
});

test("a post lists its tags as links to the tag pages", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  const tags = page.getByRole("list", { name: "Tags" });
  await expect(tags.getByRole("link")).toHaveText(["placeholder", "css"]);
  await expect(tags.getByRole("link", { name: "css" })).toHaveAttribute("href", "/tags/css/");
});

test("drafts are not built", async ({ page }) => {
  const response = await page.goto("/placeholder-draft-post/");
  expect(response?.status()).toBe(404);
});

test("RSS feed lists the published posts with absolute links", async ({ request }) => {
  const response = await request.get("/rss.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  expect(xml).toContain("<link>https://blog.marcelramos.com/placeholder-first-post/</link>");
  expect(xml).not.toContain("Placeholder Draft Post");
});

test("pages link the RSS feed in the head and the footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
    "href",
    "https://blog.marcelramos.com/rss.xml",
  );
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "RSS" })).toHaveAttribute(
    "href",
    "https://blog.marcelramos.com/rss.xml",
  );
});

test("unknown paths render the 404 page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Download résumé" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
});

for (const path of [
  "/",
  "/placeholder-first-post/",
  "/placeholder-second-post/",
  "/tags/placeholder/",
  "/404",
]) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
