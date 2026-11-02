import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("home page shows the name, role and the contact card", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Marcel Ramos");
  await expect(page.getByText("Senior Frontend Engineer at Nitro Software")).toBeVisible();
  const card = page.getByRole("region", { name: "Write to me. I answer." });
  await expect(card.getByRole("link", { name: "hello@marcelramos.com" })).toHaveAttribute(
    "href",
    "mailto:hello@marcelramos.com",
  );
  await expect(card.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/marcelairlen93",
  );
  await expect(card.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/marcelsoouza/",
  );
  // The WIP site has no résumé yet
  await expect(page.getByRole("link", { name: /Résumé/ })).toHaveCount(0);
});

test("home page has no axe violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("unknown paths render the 404 page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: /résumé/i })).toHaveCount(0);
});
