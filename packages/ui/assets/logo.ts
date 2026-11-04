// Logo concept A geometry, shared by Logo.astro and the OG images
// (og/og-image.ts). See docs/design-system/logo-and-identity.md#construction.
export const logo = {
  viewBox: "0 0 48 48",
  strokeWidth: 3,
  // The rounded square with one cut corner, then the M
  paths: [
    "M8 4H34L44 14V40A4 4 0 0 1 40 44H8A4 4 0 0 1 4 40V8A4 4 0 0 1 8 4Z",
    "M16 33V16L24 27L32 16V33",
  ],
} as const;
