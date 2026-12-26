import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const [markSource, socialSource] = process.argv.slice(2);
if (!markSource || !socialSource) {
  throw new Error('Pass the generated BJ master PNG and social-sharing master PNG paths.');
}

await mkdir('public/icons', { recursive: true });
await mkdir('public/images', { recursive: true });
const mark = await readFile(markSource);
const sizes = [16, 32, 48, 180, 192, 512];
const pngs = new Map();
for (const size of sizes) {
  const png = await sharp(mark).resize(size, size, { fit: 'contain' }).png().toBuffer();
  pngs.set(size, png);
  const filename = size === 180 ? 'apple-touch-icon.png' : `bj-${size}.png`;
  await writeFile(`public/icons/${filename}`, png);
}

// Modern ICO containers accept PNG entries; keep three native browser sizes.
const icoSizes = [16, 32, 48];
const header = Buffer.alloc(6 + icoSizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
for (const [index, size] of icoSizes.entries()) {
  const entry = 6 + index * 16;
  const image = pngs.get(size);
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
}
await writeFile(
  'public/favicon.ico',
  Buffer.concat([header, ...icoSizes.map((size) => pngs.get(size))]),
);
await sharp(await readFile(socialSource))
  .resize(1200, 630, { fit: 'contain', background: '#101019' })
  .png()
  .toFile('public/images/berlin-jino-social.png');
console.log(
  'Exported local browser/Apple icons and 1200 × 630 social image. Artwork unchanged apart from proportional raster sizing.',
);
