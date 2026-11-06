// Response headers for every app, as one Workers static assets `_headers` file
// written into each build (docs/infrastructure.md#cloudflare-workers).
import { writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";

// `/_astro/*` files have content hashes in their names, so they never change
// and can be cached for a year.
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/_astro/*
  Cache-Control: public, max-age=31536000, immutable
`;

export function headersFile(): AstroIntegration {
  return {
    name: "@marcelramos/config/headers",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        await writeFile(new URL("_headers", dir), headers);
      },
    },
  };
}
