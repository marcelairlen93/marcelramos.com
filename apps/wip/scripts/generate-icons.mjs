// Generates the raster icons in public/ from the logo (concept A):
// favicon.ico (32×32), apple-touch-icon.png (180×180) and the manifest icons
// (192×192, 512×512): the amber mark on the dark background, with padding.
// Run with `pnpm --filter wip icons` after changing the logo.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const BG = "#111111";
const ACCENT = "#FFB547";
const LOGO_PATHS =
  '<path d="M8 4H34L44 14V40a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/><path d="M15 33V15l9 11 9-11v18"/>';

// `padding` is the share of the icon left empty around the logo
function iconSvg(size, padding, strokeWidth) {
  const logo = size * (1 - padding * 2);
  const offset = (size - logo) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="${BG}"/>
    <svg x="${offset}" y="${offset}" width="${logo}" height="${logo}" viewBox="0 0 48 48" fill="none"
      stroke="${ACCENT}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${LOGO_PATHS}</svg>
  </svg>`;
}

const png = (size, padding, strokeWidth) =>
  sharp(Buffer.from(iconSvg(size, padding, strokeWidth)))
    .png()
    .toBuffer();

// An .ico file is a small header plus the PNG image as is
function ico(pngBuffer, size) {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  header.writeUInt8(size, 6); // width
  header.writeUInt8(size, 7); // height
  header.writeUInt8(0, 8); // no palette
  header.writeUInt8(0, 9); // reserved
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(32, 12); // bits per pixel
  header.writeUInt32LE(pngBuffer.length, 14); // image size
  header.writeUInt32LE(22, 18); // image offset
  return Buffer.concat([header, pngBuffer]);
}

const out = new URL("../public/", import.meta.url);
await writeFile(new URL("favicon.ico", out), ico(await png(32, 0.06, 4), 32));
await writeFile(new URL("apple-touch-icon.png", out), await png(180, 0.18, 3));
await writeFile(new URL("icon-192.png", out), await png(192, 0.18, 3));
await writeFile(new URL("icon-512.png", out), await png(512, 0.18, 3));
console.log("Icons written to public/");
