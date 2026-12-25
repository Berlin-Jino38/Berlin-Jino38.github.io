import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const inputPath = process.argv[2];

if (!inputPath) {
  throw new Error('Pass the path to the approved source PNG: npm run assets:portrait -- <path>');
}

const source = await readFile(inputPath);
const sourceHash = createHash('sha256').update(source).digest('hex');

if (sourceHash !== '414557f2c118dac36b6546e2aeb8fbe39d2ef997b76f9623a5736899b72a2897') {
  throw new Error(
    'The source does not match the approved portrait. Review a new source before conversion.',
  );
}

const output = await sharp(source).webp({ lossless: true, effort: 6 }).toBuffer();
const originalPixels = await sharp(source).toColourspace('srgb').ensureAlpha().raw().toBuffer();
const convertedPixels = await sharp(output).toColourspace('srgb').ensureAlpha().raw().toBuffer();
const metadata = await sharp(output).metadata();

if (
  metadata.width !== 1091 ||
  metadata.height !== 1154 ||
  !originalPixels.equals(convertedPixels) ||
  metadata.exif ||
  metadata.icc ||
  metadata.xmp
) {
  throw new Error('Portrait conversion failed the dimension, pixel equality or metadata check.');
}

const outputUrl = new URL('../public/images/berlin-jino.webp', import.meta.url);
await mkdir(new URL('../public/images/', import.meta.url), { recursive: true });
await writeFile(outputUrl, output);

console.log(
  JSON.stringify({
    output: fileURLToPath(outputUrl),
    width: metadata.width,
    height: metadata.height,
    sourceBytes: source.length,
    outputBytes: output.length,
    identicalDecodedPixels: true,
    sha256: createHash('sha256').update(output).digest('hex'),
  }),
);
