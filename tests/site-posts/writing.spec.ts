import { expect, test } from "@playwright/test";

// The portfolio built from the fake posts in tests/fixtures/posts/: the
// Writing section once posts exist. tests/site/ covers the real, empty state.

test("writing lists the latest three posts on the blog", async ({ page }) => {
  await page.goto("/");
  const titles = page.locator("#writing ul h3 a");
  await expect(titles).toHaveCount(3);
  await expect(page.locator("#writing")).not.toContainText("Placeholder Draft");
  for (const href of await titles.evaluateAll((links) => links.map((a) => a.getAttribute("href"))))
    expect(href).toMatch(/^https:\/\/blog\.marcelramos\.com\/[a-z0-9-]+\/$/);
});
