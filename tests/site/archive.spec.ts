import { expect, test } from "@playwright/test";

test("archive marks its nav item current and lists every project newest first", async ({
  page,
}) => {
  await page.goto("/archive/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Every project so far");
  await expect(
    page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Archive" }),
  ).toHaveAttribute("aria-current", "page");

  const table = page.getByRole("table", { name: "Every project, newest first" });
  await expect(table.getByRole("columnheader")).toHaveText([
    "Year",
    "Project",
    "Made at",
    "Built with",
  ]);
  const years = (await table.locator("tbody td.year").allTextContents()).map(Number);
  expect(years.length).toBeGreaterThan(0);
  expect(years).toEqual([...years].sort((a, b) => b - a));
});

test("each row is the target of its project link", async ({ page }) => {
  await page.goto("/archive/#ge-mri-remote-control");
  const row = page.locator("tr#ge-mri-remote-control");
  await expect(row.getByRole("rowheader")).toContainText("Remote control for MRI rooms");
  await expect(row).toContainText("FITec");
});

test("placeholder rows are muted", async ({ page }) => {
  await page.goto("/archive/");
  const color = (selector: string) =>
    page.locator(selector).evaluate((el) => getComputedStyle(el).color);
  // An idea's title takes the muted "Built with" color; a real project's doesn't
  expect(await color("tr#procrastinator .title")).toBe(await color("tr#procrastinator td.tech"));
  expect(await color("tr#ge-mri-remote-control .title")).not.toBe(
    await color("tr#ge-mri-remote-control td.tech"),
  );
  // Color isn't the only cue: screen readers hear it too
  await expect(page.locator("tr#procrastinator").getByRole("rowheader")).toHaveAccessibleName(
    /\(not built yet\)$/,
  );
  await expect(page.locator("tr#ge-mri-remote-control").getByRole("rowheader")).not.toContainText(
    "not built yet",
  );
});

test("on mobile, Made at folds under the title and Built with is hidden", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/archive/");
  const row = page.locator("tr#ge-mri-remote-control");
  await expect(row.locator(".made-at-sm")).toBeVisible();
  await expect(row.locator("td.made-at")).toBeHidden();
  await expect(row.locator("td.tech")).toBeHidden();
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(scrollWidth).toBeLessThanOrEqual(375);
});
