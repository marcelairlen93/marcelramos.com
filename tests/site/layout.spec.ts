import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("first Tab focuses the skip link, which targets the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#content");
  await expect(page.locator("main#content")).toHaveCount(1);
});

test("header links point at the home sections, the blog and the resume", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [name, href] of [
    ["About", "/#about"],
    ["Experience", "/#experience"],
    ["Work", "/#work"],
    ["Writing", "https://blog.marcelramos.com"],
    ["Contact", "/#contact"],
  ]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
  const resume = nav.getByRole("link", { name: /Resume/ });
  await expect(resume).toHaveAttribute("href", "/resume.pdf");
  await expect(resume).toHaveAttribute("target", "_blank");
});

test("side rails show the socials and the email on wide screens", async ({ page }) => {
  await page.goto("/");
  const socials = page.getByRole("complementary", { name: "Social profiles" });
  await expect(socials.getByRole("link", { name: "GitHub" })).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Email" }).getByRole("link"),
  ).toHaveAttribute("href", "mailto:marcel.ramos.dev@gmail.com");
});

test("unknown paths render the 404 page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toHaveAttribute(
    "href",
    "/",
  );
});

for (const path of ["/", "/404"]) {
  for (const colorScheme of ["dark", "light"] as const) {
    test(`${path} has no axe violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
}
