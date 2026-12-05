// Generates the raster icons in each app's public/ from the logo (concept A):
// favicon.ico (32×32), apple-touch-icon.png (180×180) and the manifest icons
// (192×192, 512×512): the amber mark on the Paper background, with padding.
// Run with `pnpm --filter @marcelramos/ui icons` after changing the logo.
import { writeFile } from "node:fs/promises";
import { logoSvgPaths } from "../logo.ts";
import sharp from "sharp";

const BG = "#F2F2F2";
const ACCENT = "#9A4507";

// `padding` is the share of the icon left empty around the logo
function iconSvg(size, padding, strokeWidth) {
  const logo = size * (1 - padding * 2);
  const offset = (size - logo) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
    <rect width="${size}" height="${size}" fill="${BG}"/>
    <svg x="${offset}" y="${offset}" width="${logo}" height="${logo}" viewBox="0 0 48 48" fill="none"
      stroke="${ACCENT}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${logoSvgPaths}</svg>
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

const icons = {
  "favicon.ico": ico(await png(32, 0.06, 4), 32),
  "apple-touch-icon.png": await png(180, 0.18, 3),
  "icon-192.png": await png(192, 0.18, 3),
  "icon-512.png": await png(512, 0.18, 3),
};
for (const app of ["site", "blog"]) {
  const out = new URL(`../../../apps/${app}/public/`, import.meta.url);
  for (const [name, data] of Object.entries(icons)) {
    await writeFile(new URL(name, out), data);
  }
  console.log(`Icons written to apps/${app}/public/`);
}
