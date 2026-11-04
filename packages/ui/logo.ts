// Logo concept A as path data on a 48×48 artboard, for every place that draws
// it: Logo.astro, NotFound.astro (container only), the OG image and the icon
// script in apps/wip. See docs/design-system/logo-and-identity.md#construction.
export const logoPaths = {
  // 40×40 rounded square with the top-right corner cut
  container: "M8 4H34L44 14V40A4 4 0 0 1 40 44H8A4 4 0 0 1 4 40V8A4 4 0 0 1 8 4Z",
  m: "M16 33V16L24 27L32 16V33",
} as const;

// Both paths as SVG markup, for standalone SVG strings
export const logoSvgPaths = Object.values(logoPaths)
  .map((d) => `<path d="${d}"/>`)
  .join("");
