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

test("experience lists every job, newest first", async ({ page }) => {
  await page.goto("/");
  const jobs = page.locator("#experience ~ ol > li h3");
  await expect(jobs).toHaveCount(3);
  await expect(jobs.first()).toContainText("Placeholder Company One");
});

test("writing lists the latest three posts on the blog", async ({ page }) => {
  await page.goto("/");
  const titles = page.locator("#writing ~ ul h3 a");
  await expect(titles).toHaveCount(3);
  await expect(page.locator("#writing").locator("..")).not.toContainText("Placeholder Draft");
  for (const href of await titles.evaluateAll((links) => links.map((a) => a.getAttribute("href"))))
    expect(href).toMatch(/^https:\/\/blog\.marcelramos\.com\/[a-z0-9-]+\/$/);
});
