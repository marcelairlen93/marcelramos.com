import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("header is the shared one, with Blog as the current item", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Marcel Ramos, home" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/",
  );
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav.getByRole("link", { name: "Blog" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("banner").getByRole("link", { name: /Résumé/ })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
});

test("first Tab focuses the skip link, which targets the main content", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main");
  await expect(page.locator("main#main")).toHaveCount(1);
});

test("index shows the newest post as a card, then the others, then RSS", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Writing");
  const latest = page.getByRole("region", { name: "Latest" });
  await expect(latest.getByRole("heading", { level: 3 })).toHaveText("Placeholder Second Post");
  await expect(latest).toContainText("min read");
  const all = page.getByRole("region", { name: "All posts" });
  // Newest first; the draft is left out of production builds
  await expect(all.getByRole("heading", { level: 3 })).toHaveText([
    "Placeholder First Post",
    "Placeholder Third Post",
  ]);
  await expect(page.getByRole("link", { name: "Subscribe via RSS" })).toHaveAttribute(
    "href",
    "/rss.xml",
  );
});

test("a post has the back link, title, byline and body", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Placeholder First Post" }).click();
  await expect(page).toHaveURL("/placeholder-first-post/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Placeholder First Post");
  await expect(page.getByRole("link", { name: "All posts" })).toHaveAttribute("href", "/");
  const article = page.getByRole("article");
  // The byline is a description list with visually hidden terms
  await expect(article.getByRole("term")).toHaveText(["Author", "Published", "Reading time"]);
  await expect(article.getByRole("definition")).toHaveText([
    "Marcel Ramos",
    "Sep 1, 2026",
    "· 1 min read",
  ]);
  await expect(article.getByRole("heading", { level: 2 }).first()).toHaveText(
    "A placeholder heading",
  );
});

test("an updated post shows both dates", async ({ page }) => {
  await page.goto("/placeholder-second-post/");
  await expect(page.getByRole("article").getByRole("definition")).toHaveText([
    "Marcel Ramos",
    "Oct 1, 2026",
    "· updated Oct 15, 2026",
    "· 1 min read",
  ]);
});

test("tag filter shows all plus the most used tags, all current on the index", async ({ page }) => {
  await page.goto("/");
  const filter = page.getByRole("navigation", { name: "Filter by tag" });
  // Most used first, then alphabetical; drafts' tags are left out
  await expect(filter.getByRole("link")).toHaveText(["all", "placeholder", "css", "typescript"]);
  await expect(filter.getByRole("link", { name: "all" })).toHaveAttribute("aria-current", "page");
  await filter.getByRole("link", { name: "css" }).click();
  await expect(page).toHaveURL("/tags/css/");
});

test("a tag page lists only its posts, with its chip current", async ({ page }) => {
  await page.goto("/tags/css/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Posts tagged css");
  await expect(page.getByText("1 post, newest first.")).toBeVisible();
  const filter = page.getByRole("navigation", { name: "Filter by tag" });
  await expect(filter.getByRole("link", { name: "css" })).toHaveAttribute("aria-current", "page");
  await expect(filter.getByRole("link", { name: "all" })).not.toHaveAttribute("aria-current");
  const posts = page.getByRole("region", { name: "Posts", exact: true });
  await expect(posts.getByRole("heading", { level: 3 })).toHaveText(["Placeholder First Post"]);
  await expect(page.getByRole("link", { name: "All posts" })).toHaveAttribute("href", "/");
});

test("a post lists its tags as links to the tag pages", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  const tags = page.getByRole("list", { name: "Tags" });
  await expect(tags.getByRole("link")).toHaveText(["placeholder", "css"]);
  await expect(tags.getByRole("link", { name: "css" })).toHaveAttribute("href", "/tags/css/");
});

test("code blocks have a caption with file name and language, and a copy button", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/placeholder-first-post/");
  const block = page.locator(".code-block");
  await expect(block.locator("figcaption")).toContainText("placeholder.css");
  await expect(block.locator("figcaption")).toContainText("CSS");
  const copy = block.getByRole("button", { name: "Copy code" });
  await copy.click();
  await expect(block.getByRole("button", { name: "Code copied" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "Copied" })).toHaveCount(1);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain(".placeholder {");
});

test("without JS, code blocks have no copy button", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/placeholder-first-post/");
  await expect(page.locator(".code-block figcaption")).toContainText("placeholder.css");
  await expect(page.getByRole("button", { name: "Copy code" })).toHaveCount(0);
  await context.close();
});

test("post h2s link to themselves", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  const heading = page.getByRole("heading", { level: 2, name: "A placeholder heading" });
  await expect(heading).toHaveAttribute("id", "a-placeholder-heading");
  await expect(heading.getByRole("link")).toHaveAttribute("href", "#a-placeholder-heading");
});

test("a post with 3+ sections has a TOC that marks the current one", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  const toc = page.getByRole("navigation", { name: "On this page" });
  await expect(toc.getByRole("link")).toHaveText([
    "A placeholder heading",
    "Another placeholder heading",
    "A third placeholder heading",
  ]);
  await toc.getByRole("link", { name: "A third placeholder heading" }).click();
  await expect(toc.getByRole("link", { name: "A third placeholder heading" })).toHaveAttribute(
    "aria-current",
    "location",
  );
  // A jump back to the top, past every heading at once, clears it
  await page.keyboard.press("Home");
  await expect(toc.locator("[aria-current]")).toHaveCount(0);
  // Posts with fewer sections have none
  await page.goto("/placeholder-second-post/");
  await expect(page.getByRole("navigation", { name: "On this page" })).toHaveCount(0);
});

test("a post ends with the author box and links to the older and newer posts", async ({ page }) => {
  await page.goto("/placeholder-first-post/");
  const author = page.getByRole("complementary", { name: "About the author" });
  await expect(author).toContainText("Written by Marcel Ramos");
  await expect(author.getByRole("link", { name: "Résumé (PDF)" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
  const more = page.getByRole("navigation", { name: "More posts" });
  await expect(more.getByRole("link", { name: /Previous/ })).toHaveAttribute(
    "href",
    "/placeholder-third-post/",
  );
  await expect(more.getByRole("link", { name: /Next/ })).toHaveAttribute(
    "href",
    "/placeholder-second-post/",
  );
  // The newest post has no next one
  await page.goto("/placeholder-second-post/");
  await expect(page.getByRole("navigation", { name: "More posts" }).getByRole("link")).toHaveCount(
    1,
  );
});

test("blog home has Blog JSON-LD and the portfolio's OG image", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://marcelramos.com/og/default.png",
  );
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(ld["@graph"]).toMatchObject([
    { "@type": "WebSite", url: "https://blog.marcelramos.com/" },
    { "@type": "Blog", author: { "@id": "https://marcelramos.com/#person" } },
  ]);
});

test("a post has its own OG image and BlogPosting JSON-LD", async ({ page, request }) => {
  await page.goto("/placeholder-first-post/");
  const image = "https://blog.marcelramos.com/og/placeholder-first-post.png";
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", image);
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(ld["@graph"][0]).toMatchObject({
    "@type": "BlogPosting",
    headline: "Placeholder First Post",
    datePublished: "2026-09-01",
    image,
    author: { "@id": "https://marcelramos.com/#person", url: "https://marcelramos.com" },
  });
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  await expect(page.locator('meta[property="article:published_time"]')).toHaveAttribute(
    "content",
    "2026-09-01T00:00:00.000Z",
  );
  await expect(page.locator('meta[property="article:tag"]')).toHaveCount(2);

  const png = await request.get("/og/placeholder-first-post.png");
  expect(png.headers()["content-type"]).toBe("image/png");
});

test("tag pages with fewer than 3 posts are noindex; the 404 is too", async ({ page }) => {
  await page.goto("/tags/css/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await page.goto("/tags/placeholder/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await page.goto("/404");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("the sitemap lists posts with lastmod and leaves out tag pages", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).toContain(
    "<loc>https://blog.marcelramos.com/placeholder-first-post/</loc><lastmod>2026-09-01T00:00:00.000Z</lastmod>",
  );
  expect(sitemap).not.toContain("/tags/");
});

test("drafts are not built", async ({ page }) => {
  const response = await page.goto("/placeholder-draft-post/");
  expect(response?.status()).toBe(404);
});

test("RSS feed lists the published posts with absolute links", async ({ request }) => {
  const response = await request.get("/rss.xml");
  expect(response.ok()).toBe(true);
  const xml = await response.text();
  expect(xml).toContain("<link>https://blog.marcelramos.com/placeholder-first-post/</link>");
  expect(xml).not.toContain("Placeholder Draft Post");
});

test("pages link the RSS feed in the head and the footer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
    "href",
    "https://blog.marcelramos.com/rss.xml",
  );
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "RSS" })).toHaveAttribute(
    "href",
    "https://blog.marcelramos.com/rss.xml",
  );
});

test("unknown paths render the 404 page", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.getByRole("link", { name: "Go home" })).toHaveAttribute("href", "/");
  await expect(page.getByRole("link", { name: "Download résumé" })).toHaveAttribute(
    "href",
    "https://marcelramos.com/resume.pdf",
  );
});

for (const path of [
  "/",
  "/placeholder-first-post/",
  "/placeholder-second-post/",
  "/tags/placeholder/",
  "/404",
]) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
