import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home page shows the name, contact and social links", async ({ page }) => {
  await page.goto("/");
  // The decoder overlay is aria-hidden, so the accessible name is always the real one
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Marcel Ramos");
  await expect(page.getByRole("link", { name: "Say hello" })).toHaveAttribute(
    "href",
    "mailto:marcel.ramos.dev@gmail.com",
  );
  await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/marcelairlen93",
  );
  await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/marcelsoouza/",
  );
});

test("decoder resolves to the real name and replays on hover", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/decoding/);
  await expect(page.locator("[data-decoder-overlay]")).toBeEmpty();

  await page.getByRole("heading", { level: 1 }).hover();
  await expect(page.locator("html")).toHaveClass(/decoding/);
  await expect(page.locator("html")).not.toHaveClass(/decoding/);
});

test("decoder is skipped with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/decoding/);
});

test("theme toggle switches and remembers the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Switch to light theme" });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

for (const colorScheme of ["dark", "light"] as const) {
  test(`home page has no axe violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/");
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("unknown paths render the 404 page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toHaveAttribute(
    "href",
    "/",
  );
});
