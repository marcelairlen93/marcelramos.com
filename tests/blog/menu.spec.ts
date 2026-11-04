import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The blog shares the site's header and menu (packages/ui); these check it
// on the blog's own pages, at phone width.
test.use({ viewport: { width: 390, height: 844 } });

test("menu opens with Blog current, traps Tab and closes on Esc", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu.getByRole("link", { name: "Experience" })).toBeFocused();
  await expect(menu.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText([
    "Experience",
    "Archive",
    "Blog",
  ]);
  await expect(menu.getByRole("link", { name: "Blog" })).toHaveAttribute("aria-current", "page");
  await expect(menu.getByRole("link", { name: "Archive" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/archive/",
  );
  await expect(page.locator("main")).toHaveJSProperty("inert", true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  const github = menu.getByRole("link", { name: "GitHub" });
  await github.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Marcel Ramos, home" })).toBeFocused();

  await page.keyboard.press("Escape");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toBeFocused();
  await expect(menu).toBeHidden();
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
});

test("without JavaScript the header links stay and the menu button is hidden", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeHidden();
  await expect(
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Blog" }),
  ).toBeVisible();
  await context.close();
});

for (const path of ["/", "/placeholder-first-post/", "/tags/placeholder/", "/404"]) {
  test(`${path} fits a 320px screen without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(path);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(320);
  });
}
