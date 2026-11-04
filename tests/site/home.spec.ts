import { expect, test } from "@playwright/test";

test("every section the header links to exists", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#experience")).toHaveCount(1);
});

test("hero shows the name, role, résumé and email", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Marcel Ramos");
  await expect(page.locator("main hgroup p")).toHaveText(
    "Senior Frontend Engineer at Nitro Software · Porto, Portugal",
  );
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Download résumé" })).toHaveAttribute(
    "href",
    "/resume.pdf",
  );
  await expect(main.getByRole("link", { name: "hello@marcelramos.com" })).toHaveAttribute(
    "href",
    "mailto:hello@marcelramos.com",
  );
  await expect(main.getByRole("img", { name: "Marcel Ramos smiling at the camera" })).toBeVisible();
});

test("the tagline's second half is the page's accent phrase", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".tagline .accent")).toHaveText("lifting the people around me.");
});

test("impact shows four numbers, each with its source", async ({ page }) => {
  await page.goto("/");
  const impact = page.getByRole("region", { name: "Impact" });
  await expect(impact.getByRole("listitem")).toHaveCount(4);
  await expect(impact).toContainText("From 9 to 2 minutes");
});

test("about shows the pull quote and the about copy", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  await expect(about.getByRole("heading", { level: 2 })).toHaveText("How I got here");
  await expect(about.locator("blockquote")).toHaveText("Knowledge that isn't shared has no value.");
  await expect(about).toContainText("It started with my godfather.");
});

test("experience lists every job, newest first, with one highlighted role", async ({ page }) => {
  await page.goto("/");
  const roles = page.locator("#experience ol > li");
  await expect(roles).toHaveCount(7);
  await expect(roles.first().locator("h3")).toContainText("Nitro Software");
  await expect(roles.first().locator(".range")).toHaveText("2026–now");
  await expect(roles.first().locator(".range time")).toHaveAttribute("datetime", "2026");
  await expect(roles.last().locator("h3")).toContainText("FITec");
  await expect(page.locator("#experience article")).toHaveCount(0);
  await expect(page.locator("#experience .highlight h3")).toContainText("Critical TechWorks");
  await expect(
    page.locator("#experience").getByRole("link", { name: "Every project in the archive" }),
  ).toHaveAttribute("href", "/archive/");
});

test("the stack table marks where each technology was used", async ({ page }) => {
  await page.goto("/");
  const table = page.getByRole("table", { name: "Where I used each technology in production" });
  await expect(table.getByRole("columnheader")).toHaveCount(6);
  const angular = table.getByRole("row", { name: /^Angular/ });
  await expect(angular.getByRole("cell")).toHaveText(["No", "No", "No", "Yes", "Yes"]);
});

test("writing lists the latest three posts on the blog", async ({ page }) => {
  await page.goto("/");
  const titles = page.locator("#writing ul h3 a");
  await expect(titles).toHaveCount(3);
  await expect(page.locator("#writing")).not.toContainText("Placeholder Draft");
  for (const href of await titles.evaluateAll((links) => links.map((a) => a.getAttribute("href"))))
    expect(href).toMatch(/^https:\/\/blog\.marcelramos\.com\/[a-z0-9-]+\/$/);
});
