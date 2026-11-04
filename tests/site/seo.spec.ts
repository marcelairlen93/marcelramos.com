import { expect, test } from "@playwright/test";

test("pages share the default Open Graph image, and it is a PNG", async ({ page, request }) => {
  for (const path of ["/", "/archive"]) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://marcelramos.com/og/default.png",
    );
  }
  const image = await request.get("/og/default.png");
  expect(image.ok()).toBe(true);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("home has Person JSON-LD", async ({ page }) => {
  await page.goto("/");
  const jsonLd = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "",
  );
  expect(jsonLd).toMatchObject({ "@type": "Person", url: "https://marcelramos.com" });
});
