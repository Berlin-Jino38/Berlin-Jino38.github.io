import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Keep the approved lossless master; derive smaller delivery files without cropping.
const portrait = await readFile('public/images/berlin-jino.webp');
const source = await sharp(portrait).metadata();
const sizes = [320, 400, 640, 800, 1091];
const results = [];
for (const width of sizes) {
  const output = await sharp(portrait)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 90, effort: 6, smartSubsample: true })
    .toBuffer();
  const metadata = await sharp(output).metadata();
  if (
    metadata.width !== width ||
    metadata.height !== Math.round((width * source.height) / source.width) ||
    metadata.exif ||
    metadata.xmp
  )
    throw new Error('Responsive portrait failed its dimension/metadata check.');
  const path = `public/images/berlin-jino-${width}.webp`;
  await writeFile(path, output);
  results.push({ path, width, height: metadata.height, bytes: output.length });
}

// Preserve the existing artwork and every decoded pixel with lossless PNG recompression.
const socialPath = 'public/images/berlin-jino-social.png';
const social = await readFile(socialPath);
const compressed = await sharp(social).png({ compressionLevel: 9, palette: false }).toBuffer();
const pixels = async (bytes) => sharp(bytes).ensureAlpha().raw().toBuffer();
if (!(await pixels(social)).equals(await pixels(compressed)))
  throw new Error('Social image pixels changed.');
if (compressed.length < social.length) await writeFile(socialPath, compressed);
results.push({
  path: socialPath,
  beforeBytes: social.length,
  bytes: Math.min(compressed.length, social.length),
  identicalDecodedPixels: true,
});
await mkdir('.cache/phase4', { recursive: true });
await writeFile('.cache/phase4/asset-sizes.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
