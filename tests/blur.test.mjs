import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { BLUR_SCRIPT, BLUR_SIDE, blurSize, blurStyle, blurWebp } from '../scripts/blur.mjs';

/**
 * LT-898: blur-up pictures. A blog cover, a guide's screenshot and a showcase
 * phone are drawn first as a small blurred copy of themselves, a webp file
 * beside the real one (128 px on its long side: smaller copies show as a
 * mosaic in WebKit), referenced by address in the <img>'s style; the head
 * script that sharpens them is the same in every page shell. The dist/ checks
 * run after `npm run build`.
 */

/** A preview file's most bytes. */
const MAX_BYTES = 2048;
/** LT-1027: and those of the small picture of a post's row, 264x198. */
const MAX_THUMB_BYTES = 14 * 1024;
const COVER = { width: 1200, height: 675 };

test('the preview keeps the picture shape, its long side 128', () => {
  assert.equal(BLUR_SIDE, 128);
  assert.deepEqual(blurSize(1200, 675), { width: 128, height: 72 });
  assert.deepEqual(blurSize(520, 1125), { width: 59, height: 128 });
  assert.deepEqual(blurSize(1600, 1600), { width: 128, height: 128 });
  assert.deepEqual(blurSize(10, 5000), { width: 1, height: 128 });
});

test("a cover's preview is a webp cut 16:9, a showcase phone's keeps its shape, both under 2 KB", async () => {
  const photo = readdirSync('blog/images').find((n) => n.endsWith('.jpg'));
  const cover = await blurWebp(join('blog/images', photo), COVER);
  const meta = await sharp(cover).metadata();
  assert.equal(meta.format, 'webp');
  assert.deepEqual([meta.width, meta.height], [128, 72]);
  assert.ok(cover.length <= MAX_BYTES, `${cover.length} bytes`);
  const phone = readdirSync('public/showcase').find((n) => n.endsWith('.webp') && !n.endsWith('.blur.webp'));
  const pm = await sharp(await blurWebp(join('public/showcase', phone))).metadata();
  assert.deepEqual([pm.width, pm.height], [59, 128]);
});

test('the inline style draws the preview by its address', () => {
  assert.equal(blurStyle('/blog/img/a-12345678-blur.webp'), 'background-image:url(/blog/img/a-12345678-blur.webp);background-size:cover;background-position:center');
});

test('the sharpen script is small and the same in every page shell', () => {
  assert.ok(Buffer.byteLength(BLUR_SCRIPT) <= 500, `${Buffer.byteLength(BLUR_SCRIPT)} bytes`);
  for (const shell of ['index.html', 'blog.html', 'product.html', 'pricing.html', 'page.html']) {
    const html = readFileSync(shell, 'utf8');
    const head = html.slice(0, html.indexOf('</head>'));
    assert.ok(head.includes(`<script>${BLUR_SCRIPT}</script>`), `${shell}: the head lost the LT-898 script or it differs from scripts/blur.mjs`);
  }
});

test('the sharpen animation is in the stylesheet every page loads, and stops for reduced motion', () => {
  const css = readFileSync('src/index.css', 'utf8');
  assert.match(css, /:where\(img\[data-lt-blur="in"\]\) \{ animation: lt-blur-in/);
  assert.match(css, /@keyframes lt-blur-in \{ from \{ filter: blur\([\d.]+vmin\); \} \}/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{ :where\(img\[data-lt-blur="in"\]\) \{ animation: none; \} \}/);
});

const built = existsSync('dist/index.html') && existsSync('dist/blog/index.html');
const skip = !built && 'no dist/: run `npm run build` first';

/** A built page's <img> tags. */
const imgs = (html) => html.match(/<img\b[^>]*>/g) || [];
/** The preview address an <img> draws, or null. */
const previewOf = (tag) => (/\sdata-lt-blur="wait"/.test(tag) ? (tag.match(/background-image:url\(([^)]*)\)/) || [])[1] || null : null);

/** A built preview file: there, a webp with long side 128, under 2 KB. */
const checkFile = async (address, where) => {
  const file = join('dist', address.replace(/\?.*$/, ''));
  assert.ok(existsSync(file), `${where}: no ${file}`);
  assert.ok(statSync(file).size <= MAX_BYTES, `${where}: ${file} is ${statSync(file).size} bytes`);
  const meta = await sharp(file).metadata();
  assert.equal(meta.format, 'webp', file);
  assert.equal(Math.max(meta.width, meta.height), BLUR_SIDE, file);
};

/** Every built page of the blog (posts and indexes of each language) and the landing pages. */
const blogPages = () => {
  const out = [];
  const walk = (dir) => {
    for (const d of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, d.name);
      if (d.isDirectory()) walk(path);
      else if (d.name === 'index.html' && readFileSync(path, 'utf8').includes('id="lt-blog-data"')) out.push(path);
    }
  };
  walk('dist');
  return out;
};

test("a built post draws its cover and a guide's screenshots from preview files", { skip }, async () => {
  let covers = 0;
  let screenshots = 0;
  let thumbs = 0;
  for (const page of blogPages()) {
    const html = readFileSync(page, 'utf8');
    for (const tag of imgs(html)) {
      assert.doesNotMatch(tag, /data:image/, `${page}: a data address in an <img>`);
      // LT-1027: a row's small picture is light enough to need no preview: a soft colour keeps its place.
      const thumb = tag.match(/ src="(\/blog\/img\/[^"]+-thumb\.webp)"/)?.[1];
      if (thumb) {
        const file = join('dist', thumb);
        assert.ok(existsSync(file), `${page}: no ${file}`);
        assert.ok(statSync(file).size < MAX_THUMB_BYTES, `${file} is ${statSync(file).size} bytes`);
        thumbs++;
      } else if (tag.includes('src="/blog/img/')) {
        const preview = previewOf(tag);
        assert.match(preview || '', /^\/blog\/img\/[a-z0-9-]+-[0-9a-f]{8}-blur\.webp$/, `${page}: a cover without its preview: ${tag.slice(0, 200)}`);
        await checkFile(preview, page);
        covers++;
      }
      if (tag.includes('src="/blog/shots/')) {
        const preview = previewOf(tag);
        assert.match(preview || '', /^\/blog\/shots\/[a-z0-9-]+-[0-9a-f]{8}\/[a-z0-9-]+\.blur\.webp$/, `${page}: a screenshot without its preview: ${tag.slice(0, 200)}`);
        await checkFile(preview, page);
        screenshots++;
      }
    }
  }
  assert.ok(covers > 50, `${covers} covers`);
  assert.ok(thumbs > 50, `${thumbs} small pictures`);
  assert.ok(screenshots > 10, `${screenshots} screenshots`);
});

test('the built pages carry the sharpen script, and every showcase phone has its preview file', { skip }, async () => {
  for (const page of ['dist/index.html', 'dist/en/index.html', 'dist/blog/index.html', 'dist/pricing.html', 'dist/en/pricing/index.html', 'dist/support.html', 'dist/en/about/index.html']) {
    assert.ok(readFileSync(page, 'utf8').includes(`<script>${BLUR_SCRIPT}</script>`), page);
  }
  // The landing pages' and the pricing page's phones, and those of the home and the about page (LT-969, LT-1012).
  for (const folder of ['showcase', 'showcase/live']) {
    const shots = readdirSync(join('dist', folder)).filter((n) => n.endsWith('.webp') && !n.endsWith('.blur.webp'));
    assert.ok(shots.length > 0, `no screenshots in dist/${folder}`);
    for (const name of shots) await checkFile(`/${folder}/${name.replace(/\.webp$/, '.blur.webp')}`, `${folder}/${name}`);
  }
});
