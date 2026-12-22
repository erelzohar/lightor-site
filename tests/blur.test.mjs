import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { BLUR_MAX_SIDE, BLUR_PREFIX, BLUR_SCRIPT, BLUR_WIDTH, blurDataUrl, blurSize, blurWebp } from '../scripts/blur.mjs';

/**
 * LT-898: blur-up pictures. A blog cover, a guide's screenshot and a showcase
 * phone are drawn first as a tiny blurred copy of themselves; the copy stays
 * small (it is inlined in the blog's pages), and the head script that
 * sharpens them is the same in both page shells. The dist/ checks run after
 * `npm run build`.
 */

/** Each inlined preview is at most this many characters of HTML. */
const MAX_DATA_URL = 350;
const COVER = { width: 1200, height: 675 };
const IMAGES = 'blog/images';
const SHOTS = 'blog/shots';
const SHOWCASE = 'public/showcase';

test('the preview size: about 24 wide, never taller than its cap', () => {
  assert.deepEqual(blurSize(1200, 675), { width: BLUR_WIDTH, height: 14 });
  assert.deepEqual(blurSize(1600, 1600), { width: BLUR_WIDTH, height: BLUR_WIDTH });
  const tall = blurSize(520, 1125);
  assert.equal(tall.height, BLUR_MAX_SIDE);
  assert.ok(tall.width >= 1 && tall.width < BLUR_WIDTH);
  assert.deepEqual(blurSize(10, 5000), { width: 1, height: BLUR_MAX_SIDE });
});

test("every blog cover's preview is a small data:image/webp address, cut 16:9", async () => {
  const photos = readdirSync(IMAGES).filter((name) => name.endsWith('.jpg'));
  assert.ok(photos.length > 0);
  for (const name of photos) {
    const url = await blurDataUrl(join(IMAGES, name), COVER);
    assert.ok(url.startsWith(BLUR_PREFIX), name);
    assert.match(url.slice(BLUR_PREFIX.length), /^[A-Za-z0-9+/]+=*$/, `${name}: plain base64, safe in an unquoted CSS url()`);
    assert.ok(url.length <= MAX_DATA_URL, `${name}: ${url.length} characters`);
    const meta = await sharp(Buffer.from(url.slice(BLUR_PREFIX.length), 'base64')).metadata();
    assert.equal(meta.format, 'webp');
    assert.deepEqual([meta.width, meta.height], [BLUR_WIDTH, 14], name);
  }
});

test("every guide screenshot's preview stays small", async () => {
  for (const dir of readdirSync(SHOTS)) {
    for (const name of readdirSync(join(SHOTS, dir)).filter((n) => n.endsWith('.png'))) {
      const url = await blurDataUrl(join(SHOTS, dir, name));
      assert.ok(url.startsWith(BLUR_PREFIX));
      assert.ok(url.length <= MAX_DATA_URL, `${dir}/${name}: ${url.length} characters`);
    }
  }
});

test("every showcase phone's preview file is a few hundred bytes", async () => {
  const shots = readdirSync(SHOWCASE).filter((n) => n.endsWith('.webp') && !n.endsWith('.blur.webp'));
  assert.ok(shots.length > 0);
  for (const name of shots) {
    const buf = await blurWebp(join(SHOWCASE, name));
    assert.ok(buf.length <= 400, `${name}: ${buf.length} bytes`);
  }
});

test('the sharpen script is small and the same in both page shells', () => {
  assert.ok(Buffer.byteLength(BLUR_SCRIPT) <= 500, `${Buffer.byteLength(BLUR_SCRIPT)} bytes`);
  for (const shell of ['index.html', 'blog.html']) {
    const html = readFileSync(shell, 'utf8');
    const head = html.slice(0, html.indexOf('</head>'));
    assert.ok(head.includes(`<script>${BLUR_SCRIPT}</script>`), `${shell}: the head lost the LT-898 script or it differs from scripts/blur.mjs`);
  }
});

test('the sharpen animation is in the stylesheet both pages load, and stops for reduced motion', () => {
  const css = readFileSync('src/index.css', 'utf8');
  assert.match(css, /:where\(img\[data-lt-blur="in"\]\) \{ animation: lt-blur-in/);
  assert.match(css, /@keyframes lt-blur-in \{ from \{ filter: blur\([\d.]+vmin\); \} \}/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{ :where\(img\[data-lt-blur="in"\]\) \{ animation: none; \} \}/);
});

const built = existsSync('dist/index.html') && existsSync('dist/blog/index.html');
const skip = !built && 'no dist/: run `npm run build` first';

/** A built page's <img> tags. */
const imgs = (html) => html.match(/<img\b[^>]*>/g) || [];
const blurred = (tag) => /\sdata-lt-blur="wait"/.test(tag) && tag.includes(`background-image:url(${BLUR_PREFIX}`);

test("a built post shows its cover blurred first, a guide's screenshot too", { skip }, () => {
  const posts = readdirSync('dist/blog', { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join('dist/blog', d.name, 'index.html')));
  let covers = 0;
  let screenshots = 0;
  for (const d of posts) {
    const html = readFileSync(join('dist/blog', d.name, 'index.html'), 'utf8');
    assert.doesNotMatch(html, /__LT_SHOT_BLUR_/, `${d.name}: a placeholder was left`);
    const tags = imgs(html);
    const cover = tags.find((t) => t.includes('/blog/img/') && t.includes('fetchpriority="high"'));
    if (cover) {
      assert.ok(blurred(cover), `${d.name}: the cover has no blur preview: ${cover.slice(0, 200)}`);
      covers++;
    }
    for (const shot of tags.filter((t) => t.includes('/blog/shots/'))) {
      assert.ok(blurred(shot), `${d.name}: a screenshot has no blur preview: ${shot.slice(0, 200)}`);
      screenshots++;
    }
  }
  assert.ok(covers > 10, `${covers} covers`);
  assert.ok(screenshots > 10, `${screenshots} screenshots`);
});

test('the built pages carry the sharpen script, and every showcase phone has its preview file', { skip }, () => {
  for (const page of ['dist/index.html', 'dist/en/index.html', 'dist/blog/index.html']) {
    assert.ok(readFileSync(page, 'utf8').includes(`<script>${BLUR_SCRIPT}</script>`), page);
  }
  const shots = readdirSync('dist/showcase').filter((n) => n.endsWith('.webp') && !n.endsWith('.blur.webp'));
  for (const name of shots) assert.ok(existsSync(join('dist/showcase', name.replace(/\.webp$/, '.blur.webp'))), `no preview for ${name}`);
});
