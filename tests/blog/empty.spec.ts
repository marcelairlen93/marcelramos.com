import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The real blog, built from content/posts. Until the first post is published
// it has only the index and the 404; every post feature is tested on the fake
// posts in tests/blog-posts/.

test("with no posts, the index shows the blog's note instead of lists", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Blog · Marcel Ramos");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Blog");
  await expect(page.locator(".writing-note")).toContainText("First post in");
  await expect(page.locator(".writing-note")).not.toContainText("on the blog");
  await expect(page.getByRole("navigation", { name: "Filter by tag" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "Latest" })).toHaveCount(0);
  await expect(page.getByRole("region", { name: "All posts" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Subscribe via RSS" })).toHaveAttribute(
    "href",
    "/rss.xml",
  );
});

test("the RSS feed exists with no items", async ({ request }) => {
  const response = await request.get("/rss.xml");
  expect(response.ok()).toBe(true);
  expect(await response.text()).not.toContain("<item>");
});

for (const path of ["/", "/404"]) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test(`${path} fits a 320px screen without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(320);
  });
}
