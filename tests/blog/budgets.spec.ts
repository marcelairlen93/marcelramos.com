import { expect, test } from "@playwright/test";
import { JS_BUDGET_BYTES, gzippedJsBytes } from "../budgets";

test("home ships under 5 KB of JS, gzipped", async ({ page }) => {
  await page.goto("/");
  expect(await gzippedJsBytes(page)).toBeLessThan(JS_BUDGET_BYTES);
});
