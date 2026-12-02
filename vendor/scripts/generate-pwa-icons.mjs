// One-off dev tool: rasterizes public/servicehub-icon.svg into the PNG sizes
// vite-plugin-pwa's manifest references. Not part of the app bundle — run via
// `npm run generate-icons` whenever the source SVG changes.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');
const sourceSvg = readFileSync(path.join(publicDir, 'servicehub-icon.svg'), 'utf-8');

const BRAND_GREEN = '#16A34A';

// The glyph (circles + lines), stripped of the rounded-rect background — reused for
// the maskable variants, composited onto a full-bleed square so nothing gets
// clipped when the OS crops to its own mask shape.
const glyphOnly = sourceSvg
  .replace(/<rect[^>]*fill="#16A34A"\s*\/>/, '')
  .replace(/<\?xml[^>]*\?>\s*/, '');

async function generateFlatIcon(size, filename) {
  const buffer = await sharp(Buffer.from(sourceSvg)).resize(size, size).png().toBuffer();
  writeFileSync(path.join(publicDir, filename), buffer);
  console.log(`wrote ${filename} (${size}x${size})`);
}

async function generateMaskableIcon(size, filename) {
  // Maskable icons get cropped to an arbitrary shape (circle, squircle, etc.) by the
  // OS — keep the glyph inside the center ~70% "safe zone" so nothing important is
  // clipped, with the brand green filling the full canvas edge-to-edge.
  const glyphSize = Math.round(size * 0.7);
  const glyphBuffer = await sharp(Buffer.from(glyphOnly)).resize(glyphSize, glyphSize).png().toBuffer();

  const buffer = await sharp({
    create: { width: size, height: size, channels: 4, background: BRAND_GREEN },
  })
    .composite([{ input: glyphBuffer, gravity: 'center' }])
    .png()
    .toBuffer();

  writeFileSync(path.join(publicDir, filename), buffer);
  console.log(`wrote ${filename} (${size}x${size}, maskable)`);
}

await generateFlatIcon(192, 'pwa-192x192.png');
await generateFlatIcon(512, 'pwa-512x512.png');
await generateMaskableIcon(192, 'pwa-maskable-192x192.png');
await generateMaskableIcon(512, 'pwa-maskable-512x512.png');
