// Page budgets that Lighthouse can't check (docs/technology.md#quality-targets).
// Lighthouse leaves out the inline scripts Astro writes into the HTML, so
// total JS is measured here: every script on the page, inline or external,
// gzipped as one file.
import { gzipSync } from "node:zlib";
import type { Page } from "@playwright/test";

export const JS_BUDGET_BYTES = 5_000;

export async function gzippedJsBytes(page: Page): Promise<number> {
  const scripts = await page
    .locator('script:not([type="application/ld+json"])')
    .evaluateAll((elements) =>
      elements.map((script) => ({
        src: (script as HTMLScriptElement).src,
        text: script.textContent ?? "",
      })),
    );
  const sources = await Promise.all(
    scripts.map(async ({ src, text }) => (src ? (await page.request.get(src)).text() : text)),
  );
  return gzipSync(sources.join("\n")).length;
}
