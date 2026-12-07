import { createHash } from 'node:crypto';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { optimizedImageKeys } from '../src/site/optimized-image-keys.mjs';

const original = JSON.parse(await readFile('src/site/assets.json', 'utf8'));
const outputDirectory = 'public/assets/optimized-v1';
await mkdir(outputDirectory, { recursive: true });
const optimized = {};
const placeholders = {};
const jobs = [];
for (const key of optimizedImageKeys) {
  if (!original[key]) throw new Error(`Missing artwork: ${key}`);
  const thumbnail = await sharp(path.join('public', original[key][0].src))
    .resize({ width: 32 }).blur(1).webp({ quality: 30 }).toBuffer();
  placeholders[key] = `data:image/webp;base64,${thumbnail.toString('base64')}`;
  optimized[key] = [];
  for (const image of original[key]) {
    const input = path.join('public', image.src);
    const bytes = await readFile(input);
    const hash = createHash('sha256').update('avif-q65-effort3-v1').update(bytes).digest('hex').slice(0, 12);
    const name = `${path.basename(image.src, path.extname(image.src))}-${hash}.avif`;
    const output = path.join(outputDirectory, name);
    optimized[key].push({ src: `/assets/optimized-v1/${name}`, width: image.width, height: image.height });
    jobs.push({ input, output, originalBytes: bytes.length });
  }
}

let next = 0;
let before = 0;
let after = 0;
async function convert() {
  while (next < jobs.length) {
    const job = jobs[next++];
    if (!await stat(job.output).catch(() => null)) {
      await sharp(job.input).avif({ quality: 65, effort: 3, chromaSubsampling: '4:2:0' }).toFile(job.output);
    }
    before += job.originalBytes;
    const outputSize = (await stat(job.output)).size;
    after += outputSize;
  }
}
await Promise.all([convert(), convert()]);
await writeFile('src/site/optimized-images.json', JSON.stringify(optimized, null, 2) + '\n');
await writeFile('src/site/image-placeholders.json', JSON.stringify(placeholders, null, 2) + '\n');
console.log(`Prepared ${jobs.length} AVIF variants: ${(before / 1e6).toFixed(2)} MB → ${(after / 1e6).toFixed(2)} MB (WebP fallback retained).`);
