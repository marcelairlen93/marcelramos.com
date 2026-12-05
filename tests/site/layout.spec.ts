import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("first Tab focuses the skip link, which targets the main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main");
  await expect(page.locator("main#main")).toHaveCount(1);
});

test("header links go to the experience, archive and résumé", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Marcel Ramos, home" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/",
  );
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link")).toHaveText(["Experience", "Archive"]);
  for (const [name, href] of [
    ["Experience", "https://marcelramos.com/#experience"],
    ["Archive", "https://marcelramos.com/archive/"],
  ]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute("href", href);
  }
  // No current nav item on the home page
  await expect(nav.locator("[aria-current]")).toHaveCount(0);
  const resume = page.getByRole("banner").getByRole("link", { name: /Résumé/ });
  await expect(resume).toHaveAttribute("href", "https://marcelramos.com/resume.pdf");
  await expect(resume).not.toHaveAttribute("target");
});

test("contact card offers the email, LinkedIn, GitHub and the résumé", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("region", { name: "Write to me. I answer." });
  await expect(card.getByRole("link", { name: "hello@marcelramos.com" })).toHaveAttribute(
    "href",
    "mailto:hello@marcelramos.com",
  );
  const elsewhere = card.getByRole("navigation", { name: "Elsewhere" });
  await expect(elsewhere.getByRole("link")).toHaveText(["LinkedIn", "GitHub", "Résumé (PDF)"]);
});

test("copy button copies the email and announces it", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const card = page.getByRole("region", { name: "Write to me. I answer." });
  await card.getByRole("button", { name: "Copy email address" }).click();
  await expect(card.getByRole("button", { name: "Email address copied" })).toBeVisible();
  await expect(card.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("hello@marcelramos.com");
});

test("copied state draws the check, at once with reduced motion", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const card = page.getByRole("region", { name: "Write to me. I answer." });
  await card.getByRole("button", { name: "Copy email address" }).click();
  // The "copied" icon's third path is the check (motion.md#authored-moments)
  const check = card.locator(".done path:nth-child(3)");
  expect(await check.evaluate((path) => getComputedStyle(path).strokeDashoffset)).toBe("0px");
});

test("copy button stays hidden without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Copy email address" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "hello@marcelramos.com" }).first()).toBeVisible();
  await context.close();
});

// Until the blog launches with its first post (L.8), so no link points at a
// domain that doesn't resolve. The Writing section links to posts once they
// exist (site-posts)
for (const path of ["/", "/archive/", "/404"]) {
  test(`${path} doesn't link to the blog or its feed`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('a[href*="blog.marcelramos.com"]')).toHaveCount(0);
    await expect(page.locator('link[type="application/rss+xml"]')).toHaveCount(0);
    await expect(page.getByRole("contentinfo").getByRole("link")).toHaveText(["Archive"]);
  });
}

test("footer shows the location line and no design credit", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("© Marcel Ramos · Based in Porto, Portugal");
  await expect(footer).not.toContainText("Inspired by");
});

test("unknown paths render the 404 page with the requested path", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
  await expect(page.getByText("GET /does-not-exist · 404 Not Found")).toBeVisible();
  // The 404's own actions offer the résumé, so the contact card leaves it out
  await expect(page.getByRole("navigation", { name: "Elsewhere" }).getByRole("link")).toHaveText([
    "LinkedIn",
    "GitHub",
  ]);
});

for (const path of ["/", "/archive/", "/404"]) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test("home has the default OG image and Person JSON-LD", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://marcelramos.com/og/default.png",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    "content",
    "Marcel Ramos, Senior Frontend Engineer",
  );
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(ld["@graph"]).toMatchObject([
    { "@type": "WebSite", publisher: { "@id": "https://marcelramos.com/#person" } },
    {
      "@type": "Person",
      "@id": "https://marcelramos.com/#person",
      name: "Marcel Ramos",
      url: "https://marcelramos.com",
      image: expect.stringMatching(/^https:\/\/marcelramos\.com\/_astro\/.+\.webp$/),
    },
  ]);

  const image = await request.get("/og/default.png");
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("the 404 is noindex and has no canonical URL", async ({ page }) => {
  await page.goto("/404");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("indexed pages have a canonical URL with a trailing slash", async ({ page }) => {
  await page.goto("/archive/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://marcelramos.com/archive/",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

// The fold is a reflection across the cut-corner diagonal: matrix(0, 1, 1, 0)
for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`the 404 mark folds its corner (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/does-not-exist");
    const flap = page.locator(".not-found .flap");
    if (reducedMotion === "no-preference") {
      await flap.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    }
    const { a, b, c, d } = await flap.evaluate((el) => {
      const m = new DOMMatrix(getComputedStyle(el).transform);
      return { a: m.a, b: m.b, c: m.c, d: m.d };
    });
    expect([a, b, c, d].map((n) => Math.round(n * 1000) / 1000 + 0)).toEqual([0, 1, 1, 0]);
  });
}
