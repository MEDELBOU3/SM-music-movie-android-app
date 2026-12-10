// Makes 640px and 1080px WebP copies of every screenshot in images/.
// Works on Windows, macOS and Linux.
// One-time setup:  npm install sharp
// Run:             node optimize-images.mjs
import { readdir } from 'node:fs/promises';
import { join, parse, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'images');
const files = (await readdir(dir)).filter(f =>
  /\.(png|jpe?g)$/i.test(f) && !/^(logo|og-image)/i.test(f));

if (!files.length) console.log('No screenshots found in', dir);

for (const f of files) {
  const { name } = parse(f);
  for (const [width, quality] of [[640, 80], [1080, 82]]) {
    await sharp(join(dir, f))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toFile(join(dir, `${name}-${width}.webp`));
  }
  console.log('done:', f);
}