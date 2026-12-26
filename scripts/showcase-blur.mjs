/**
 * LT-898: the phones' blur previews. For every screenshot <sub>.webp in
 * public/showcase (the landing pages' and the pricing page's phones) and in
 * public/showcase/live (the home page's, LT-969) it writes <sub>.blur.webp
 * beside it (scripts/blur.mjs: 128 pixels on its long side, strongly blurred,
 * a few hundred bytes), which the phone draws until the screenshot arrives
 * (shotBlurSrc in src/components/showcaseSites.ts, liveBlurSrc in
 * src/components/liveSites.ts). Run by `npm run build` before `vite build`,
 * which copies public/ into dist/; the files are not committed (.gitignore).
 */
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blurWebp } from './blur.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

let count = 0;
let bytes = 0;
for (const folder of ['public/showcase', 'public/showcase/live']) {
  const dir = join(ROOT, folder);
  const shots = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith('.webp') && !name.endsWith('.blur.webp')) : [];
  if (!shots.length) {
    console.error(`✗ showcase-blur: no screenshots in ${folder}`);
    process.exit(1);
  }
  for (const name of shots) {
    const blur = await blurWebp(join(dir, name));
    writeFileSync(join(dir, name.replace(/\.webp$/, '.blur.webp')), blur);
    bytes += blur.length;
  }
  count += shots.length;
}
console.log(`✓ showcase-blur: ${count} previews, ${bytes} bytes in all`);
