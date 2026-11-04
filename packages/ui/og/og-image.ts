// Build-time Open Graph images for both sites: a 1200×630 PNG in the Paper
// palette with the logo and name, a title (optionally followed by an accent part) and
// a mono line under a rule. Satori lays it out as SVG (text as paths), sharp
// turns it into a PNG. Colors and tracking come from tokens.css, so they
// never drift from the site.
// See docs/design-system/logo-and-identity.md#open-graph-images.
import satori from "satori";
import sharp from "sharp";
import { site } from "@marcelramos/config";
import { logoSvgPaths } from "../logo.ts";
// Satori reads WOFF but not WOFF2 or variable fonts, hence the static files
import displayFont from "@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff?inline";
import monoFont from "@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff?inline";
import tokens from "../styles/tokens.css?raw";

const OG_SIZE = { width: 1200, height: 630 } as const;

interface Props {
  title: string;
  // Shown after the title in the accent color
  accent?: string;
  // Mono line at the bottom
  meta: string;
}

function token(name: string): string {
  const value = new RegExp(`--${name}:\\s*([^;]+);`).exec(tokens)?.[1];
  if (!value) throw new Error(`--${name} is missing from tokens.css`);
  return value.trim();
}

// ?inline gives a base64 data URL
function fontData(dataUrl: string): Buffer {
  return Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
}

const fonts = [
  { name: "Bricolage Grotesque", data: fontData(displayFont), weight: 700 as const },
  { name: "JetBrains Mono", data: fontData(monoFont), weight: 400 as const },
];

// The logo, drawn in the accent
function logo(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${logoSvgPaths}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// A minimal element tree for Satori, which takes React-like objects
type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: object, children?: unknown, props: object = {}): Node => ({
  type,
  props: { style, children, ...props },
});

const words = (text: string) => text.split(/\s+/).filter(Boolean);

// Long post titles get a smaller size so they fit in three lines
const titleSize = (title: string) => (title.length > 60 ? 60 : 76);

export async function ogImage({ title, accent = "", meta }: Props): Promise<Response> {
  const colors = {
    bg: token("color-bg"),
    border: token("color-border"),
    strong: token("color-text-strong"),
    muted: token("color-text-muted"),
    accent: token("color-accent"),
  };

  const tree = el(
    "div",
    {
      ...OG_SIZE,
      // Satori's default is content-box, which pushes the padding off the canvas
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: 72,
      backgroundColor: colors.bg,
    },
    [
      el("div", { display: "flex", alignItems: "center", gap: 20 }, [
        el("img", { width: 64, height: 64 }, undefined, {
          src: logo(colors.accent),
          width: 64,
          height: 64,
        }),
        el(
          "span",
          { fontFamily: "Bricolage Grotesque", fontSize: 32, color: colors.strong },
          site.name,
        ),
      ]),
      // Satori has no inline text runs, so each word is its own box
      el(
        "div",
        {
          display: "flex",
          flexWrap: "wrap",
          columnGap: "0.25em",
          fontFamily: "Bricolage Grotesque",
          fontSize: titleSize(title),
          lineHeight: 1.1,
          letterSpacing: token("letter-spacing-display"),
          color: colors.strong,
        },
        [
          ...words(title).map((word) => el("span", {}, word)),
          ...words(accent).map((word) => el("span", { color: colors.accent }, word)),
        ],
      ),
      el(
        "div",
        {
          display: "flex",
          paddingTop: 28,
          borderTop: `1px solid ${colors.border}`,
          fontFamily: "JetBrains Mono",
          fontSize: 24,
          color: colors.muted,
        },
        meta,
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], { ...OG_SIZE, fonts });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
