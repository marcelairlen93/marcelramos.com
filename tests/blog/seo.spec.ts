import { expect, test } from "@playwright/test";

async function jsonLd(page: import("@playwright/test").Page) {
  return JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "");
}

test("blog home has the default Open Graph image and Blog JSON-LD", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://blog.marcelramos.com/og/default.png",
  );
  expect((await request.get("/og/default.png")).headers()["content-type"]).toBe("image/png");
  expect(await jsonLd(page)).toMatchObject({ "@type": "Blog" });
});

test("a post has its own Open Graph image and BlogPosting JSON-LD", async ({ page, request }) => {
  await page.goto("/placeholder-second-post/");
  const image = "https://blog.marcelramos.com/og/placeholder-second-post.png";
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", image);
  const png = await request.get("/og/placeholder-second-post.png");
  expect(png.headers()["content-type"]).toBe("image/png");
  expect(await jsonLd(page)).toMatchObject({
    "@type": "BlogPosting",
    headline: "Placeholder Second Post",
    image,
    datePublished: "2026-10-01",
    dateModified: "2026-10-15",
    author: { url: "https://marcelramos.com" },
  });
});
