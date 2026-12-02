import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const outDir = path.join(root, 'public', 'images');

const jobs = [
  {
    name: 'james-hero',
    source: 'src/assets/images/james-hero.jpg',
    widths: [480, 720, 896],
  },
  {
    name: 'james-about',
    source: 'src/assets/images/james-about.jpg',
    widths: [480, 720, 896],
  },
  {
    name: 'program-foundation',
    source: 'src/assets/images/program-foundation.jpg',
    widths: [480, 720, 896],
  },
  {
    name: 'program-build',
    source: 'src/assets/images/program-build.jpg',
    widths: [480, 720, 896],
  },
  {
    name: 'program-perform',
    source: 'src/assets/images/program-perform.jpg',
    widths: [480, 720, 896],
  },
  {
    name: 'philosophy-gym',
    source: 'src/assets/images/philosophy-gym.jpg',
    widths: [720, 1100, 1376],
    avifQuality: 42,
    webpQuality: 64,
  },
];

await mkdir(outDir, { recursive: true });

let total = 0;

for (const job of jobs) {
  const input = path.join(root, job.source);
  const metadata = await sharp(input).metadata();
  const sourceWidth = metadata.width ?? 0;
  const avifQuality = job.avifQuality ?? 50;
  const webpQuality = job.webpQuality ?? 74;

  for (const width of job.widths) {
    if (width > sourceWidth) {
      throw new Error(`Refusing to upscale ${job.name} from ${sourceWidth} to ${width}`);
    }

    const pipeline = () =>
      sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true });

    const avifPath = path.join(outDir, `${job.name}-${width}.avif`);
    const webpPath = path.join(outDir, `${job.name}-${width}.webp`);

    await pipeline().avif({ quality: avifQuality, effort: 6 }).toFile(avifPath);
    await pipeline().webp({ quality: webpQuality, effort: 5 }).toFile(webpPath);

    const avifSize = (await stat(avifPath)).size;
    const webpSize = (await stat(webpPath)).size;
    total += avifSize + webpSize;
    console.log(
      `${job.name}-${width}  avif ${Math.round(avifSize / 1024)}KB  webp ${Math.round(webpSize / 1024)}KB`,
    );
  }
}

console.log(`combined encoded bytes ${Math.round(total / 1024)}KB`);
