import { expect, test } from "@playwright/test";

test("every header link has a matching section", async ({ page }) => {
  await page.goto("/");
  for (const id of ["about", "experience", "work", "contact"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("hero shows the name from content/site/hero.md and links to the work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Marcel Ramos");
  await expect(page.getByRole("link", { name: "See my work" })).toHaveAttribute("href", "#work");
});

// The numbers come from a CSS counter, so check which headings increment it
test("section headings are numbered in order, More projects is not", async ({ page }) => {
  await page.goto("/");
  const headings = await page
    .locator("main h2")
    .evaluateAll((list) => list.map((h) => [h.textContent, getComputedStyle(h).counterIncrement]));
  expect(headings).toEqual([
    ["About", "section 1"],
    ["Experience", "section 1"],
    ["Selected work", "section 1"],
    ["More projects", "none"],
    ["Writing", "section 1"],
    ["Contact", "section 1"],
  ]);
});

test("experience lists every job, newest first", async ({ page }) => {
  await page.goto("/");
  const jobs = page.locator("#experience ~ ol > li h3");
  await expect(jobs).toHaveCount(3);
  await expect(jobs.first()).toContainText("Placeholder Company One");
});

test("work shows the featured projects in order, without drafts", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#work ~ ol h3")).toHaveText([
    "Placeholder Project Alpha",
    "Placeholder Project Beta",
    "Placeholder Project Gamma",
  ]);
  // Alpha's case study is a blog post
  await expect(
    page.locator("#work ~ ol li").first().getByRole("link", { name: "View project" }),
  ).toHaveAttribute("href", "https://blog.marcelramos.com/placeholder-first-post/");
});

test("more projects shows the home cards and links to the archive", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(6);
  await expect(page.locator("#projects")).not.toContainText("Placeholder Draft Project");
  await expect(page.getByRole("link", { name: "view the archive" })).toHaveAttribute(
    "href",
    "/archive",
  );
});

test("writing lists the latest three posts on the blog", async ({ page }) => {
  await page.goto("/");
  const titles = page.locator("#writing ~ ul h3 a");
  await expect(titles).toHaveCount(3);
  await expect(page.locator("#writing").locator("..")).not.toContainText("Placeholder Draft");
  for (const href of await titles.evaluateAll((links) => links.map((a) => a.getAttribute("href"))))
    expect(href).toMatch(/^https:\/\/blog\.marcelramos\.com\/[a-z0-9-]+\/$/);
});

test("contact button opens an email", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Say hello" })).toHaveAttribute(
    "href",
    "mailto:marcel.ramos.dev@gmail.com",
  );
});
