/**
 * Regenerates public/og-default.png from og-default.svg.
 *
 * Run this only when the OG card design changes — the PNG is committed, so
 * neither the normal build nor CI needs `sharp` installed.
 *
 *   npm install --no-save sharp
 *   node design/make-og.mjs
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const svg = readFileSync(new URL('./og-default.svg', import.meta.url));
const out = fileURLToPath(new URL('../public/og-default.png', import.meta.url));

await sharp(svg, { density: 144 })
  .resize(1200, 630, { fit: 'fill' })
  // Truecolour, not palette — the dark radial glow bands badly when quantised.
  .png({ compressionLevel: 9, palette: false })
  .toFile(out);

const { width, height } = await sharp(out).metadata();
console.log(`wrote ${out} — ${width}x${height}`);
