// Build-time Open Graph images (1200×630 PNG) for both sites: Satori lays out
// the Paper frame as SVG, sharp turns it into a PNG. Colors come from
// tokens.css and the fonts from the static Fontsource packages (Satori reads
// woff, not woff2 or variable fonts).
// See docs/design-system/logo-and-identity.md#open-graph-images.
import displayLatin from "@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff?inline";
import displayLatinExt from "@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-ext-700-normal.woff?inline";
import monoLatin from "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff?inline";
import monoLatinExt from "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-ext-400-normal.woff?inline";
import { site } from "@marcelramos/config";
import satori from "satori";
import sharp from "sharp";
import { logo } from "../assets/logo";
import tokens from "../styles/tokens.css?raw";
import { OG_HEIGHT, OG_WIDTH } from "./size";

interface OgImage {
  // Tagline or post title
  headline: string;
  // The end of the headline drawn in the accent color (the default image)
  accent?: string;
  // Mono line under the headline: date and reading time on posts
  meta?: string;
}

function token(name: string): string {
  const value = tokens.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`tokens.css has no --${name}`);
  return value.trim();
}

// Vite inlines the font files as data URLs
function fontData(dataUrl: string): Buffer {
  return Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
}

const fonts = [
  ...[displayLatin, displayLatinExt].map((data) => ({
    name: "Bricolage Grotesque",
    data: fontData(data),
    weight: 700 as const,
  })),
  ...[monoLatin, monoLatinExt].map((data) => ({
    name: "JetBrains Mono",
    data: fontData(data),
    weight: 400 as const,
  })),
];

// The logo (assets/logo.ts) as an SVG data URL, in the given color
function logoSrc(color: string): string {
  const paths = logo.paths.map((d) => `<path d="${d}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logo.viewBox}" fill="none" stroke="${color}" stroke-width="${logo.strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// Satori takes React-like element objects; no JSX runtime needed
type Node = string | { type: string; props: Record<string, unknown> };
function h(type: string, style: Record<string, unknown>, ...children: Node[]): Node {
  return { type, props: { style, children } };
}

// Long post titles get a smaller size so they fit in four lines
function headlineSize(text: string): number {
  if (text.length <= 40) return 76;
  if (text.length <= 80) return 64;
  return 52;
}

export async function renderOgImage({ headline, accent = "", meta }: OgImage): Promise<Buffer> {
  const colors = {
    bg: token("color-bg"),
    strong: token("color-text-strong"),
    muted: token("color-text-muted"),
    border: token("color-border"),
    accent: token("color-accent"),
  };
  const lead = accent && headline.endsWith(accent) ? headline.slice(0, -accent.length) : headline;
  const accentEnd = lead === headline ? "" : accent;
  const letterSpacing = token("letter-spacing-display");
  const mono = { fontFamily: "JetBrains Mono", fontSize: 26, color: colors.muted };

  const tree = h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      padding: "64px 72px",
      // Satori sizes boxes as content-box by default
      boxSizing: "border-box",
      backgroundColor: colors.bg,
      fontFamily: "Bricolage Grotesque",
      color: colors.strong,
    },
    h(
      "div",
      { display: "flex", alignItems: "center", gap: 18, fontSize: 34, letterSpacing },
      { type: "img", props: { src: logoSrc(colors.accent), width: 56, height: 56 } },
      site.name,
    ),
    h(
      "div",
      { display: "flex", flexDirection: "column", gap: 28 },
      h(
        "div",
        {
          display: "block",
          fontSize: headlineSize(headline),
          lineHeight: 1.04,
          letterSpacing,
          lineClamp: 4,
        },
        lead,
        ...(accentEnd ? [h("span", { color: colors.accent }, accentEnd)] : []),
      ),
      ...(meta ? [h("div", { display: "flex", ...mono }, meta)] : []),
    ),
    h(
      "div",
      { display: "flex", paddingTop: 28, borderTop: `1px solid ${colors.border}`, ...mono },
      `${site.role} · ${new URL(site.url).host}`,
    ),
  );

  const svg = await satori(tree, { width: OG_WIDTH, height: OG_HEIGHT, fonts });
  return sharp(Buffer.from(svg)).png().toBuffer();
}

// An endpoint Response for the PNG
export function pngResponse(png: Buffer): Response {
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
