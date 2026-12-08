/**
 * LT-748: the Google Analytics measurement id goes into dist/google-analytics.js
 * at build time, from VITE_GA_MEASUREMENT_ID in .env.production (a public id;
 * every visitor's browser sees it), the same way scripts/meta-pixel.mjs fills
 * the pixel. No id in the build: the placeholder is emptied and the script
 * stays idle.
 *
 * The check at the end is the one that matters: every page of the built site
 * (the home page in every language, the blog, the landing pages, pricing and
 * the legal pages) loads it.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from 'vite';

const DIST = 'dist';
const FILE = join(DIST, 'google-analytics.js');
const PLACEHOLDER = '%VITE_GA_MEASUREMENT_ID%';
const TAG = '<script src="/google-analytics.js" defer></script>';

const id = (loadEnv('production', process.cwd(), '').VITE_GA_MEASUREMENT_ID ?? '').trim();
if (id && !/^G-[A-Z0-9]+$/.test(id)) {
  throw new Error(`LT-748: VITE_GA_MEASUREMENT_ID must look like G-XXXXXXX, got "${id}"`);
}

const source = readFileSync(FILE, 'utf8');
if (!source.includes(PLACEHOLDER)) {
  throw new Error(`LT-748: ${FILE} has no ${PLACEHOLDER} to fill`);
}
writeFileSync(FILE, source.replace(PLACEHOLDER, id));

/** Every .html file under dist/. */
const pagesIn = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return pagesIn(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });

const pages = pagesIn(DIST);
const missing = pages.filter((page) => !readFileSync(page, 'utf8').includes(TAG));
if (missing.length) {
  throw new Error(`LT-748: ${missing.length} page(s) do not load /google-analytics.js: ${missing.join(', ')}`);
}

console.log(
  id
    ? `google analytics: id set in ${FILE}, loaded by all ${pages.length} pages`
    : `google analytics: no id in this build, the script stays idle (${pages.length} pages carry it)`,
);
