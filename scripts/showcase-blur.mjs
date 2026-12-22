/**
 * LT-898: the showcase phones' blur previews. For every public/showcase/<sub>.webp
 * it writes <sub>.blur.webp beside it (scripts/blur.mjs: 128 pixels on its long
 * side, strongly blurred, a few hundred bytes), which the ring on the home page and the
 * landing pages' phones draw until the screenshot arrives (shotBlurSrc in
 * src/components/showcaseSites.ts). Run by `npm run build` before `vite build`,
 * which copies public/ into dist/; the files are not committed (.gitignore).
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blurWebp } from './blur.mjs';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'showcase');

const shots = readdirSync(DIR).filter((name) => name.endsWith('.webp') && !name.endsWith('.blur.webp'));
if (!shots.length) {
  console.error('✗ showcase-blur: no screenshots in public/showcase');
  process.exit(1);
}
let bytes = 0;
for (const name of shots) {
  const blur = await blurWebp(join(DIR, name));
  writeFileSync(join(DIR, name.replace(/\.webp$/, '.blur.webp')), blur);
  bytes += blur.length;
}
console.log(`✓ showcase-blur: ${shots.length} previews, ${bytes} bytes in all`);
