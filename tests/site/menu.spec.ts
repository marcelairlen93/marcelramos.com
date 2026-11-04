import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("menu button opens the panel and moves focus into it", async ({ page }) => {
  await page.goto("/archive/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  // The header nav moves into the menu
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await toggle.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  const menu = page.locator("#mobile-menu");
  await expect(menu.getByRole("link", { name: "Experience" })).toBeFocused();
  await expect(menu.getByRole("navigation", { name: "Main" }).getByRole("link")).toHaveText([
    "Experience",
    "Archive",
    "Blog",
  ]);
  await expect(menu.getByRole("link", { name: "Archive" })).toHaveAttribute("aria-current", "page");
  await expect(menu.getByRole("link", { name: "Download résumé" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
  await expect(menu.getByRole("link", { name: "hello@marcelramos.com" })).toBeVisible();
  await expect(page.locator("main")).toHaveJSProperty("inert", true);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("Tab stays in the header while the menu is open", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const github = page.locator("#mobile-menu").getByRole("link", { name: "GitHub" });
  await github.focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Marcel Ramos, home" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(github).toBeFocused();
});

test("Esc closes the menu and returns focus to the button", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.locator("main")).toHaveJSProperty("inert", false);
});

test("a link click and a resize above 768px close the menu", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  // Same-page anchor: the page stays, the menu closes
  await page.evaluate(() =>
    document
      .querySelector<HTMLAnchorElement>("#mobile-menu a")
      ?.addEventListener("click", (e) => e.preventDefault()),
  );
  await page.locator("#mobile-menu").getByRole("link", { name: "Experience" }).click();
  await expect(page.locator("#mobile-menu")).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.setViewportSize({ width: 1024, height: 844 });
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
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
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Archive" }),
  ).toBeVisible();
  await context.close();
});
