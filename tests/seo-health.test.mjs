import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS } from '../src/i18n/languages.ts';
import { SEO, localizeHtml, summaryHtml } from '../src/i18n/seo.ts';
import { BLOG_LANGS } from '../scripts/blog/languages.mjs';
import { TITLE_LIMIT, charCount, docTitle } from '../scripts/blog/template.mjs';

/**
 * LT-800: OpenSEO's site health on lightor.app. Every page has one h1, and a
 * <title> of at most 60 characters (Google cuts longer ones), counted as
 * characters, not bytes. The dist/ check runs after `npm run build`.
 */

const LIMIT = 60;
const unescape = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const titleOf = (html) => {
  const m = html.match(/<title>([^<]*)<\/title>/);
  return m ? unescape(m[1]) : null;
};
const h1Count = (html) => (html.match(/<h1[\s>]/g) || []).length;

test('the home titles are at most 60 characters and keep "Lightor | " first', () => {
  assert.equal(TITLE_LIMIT, LIMIT);
  for (const lang of LANGS) {
    const { title } = SEO[lang];
    assert.ok(charCount(title) <= LIMIT, `${lang}: "${title}" is ${charCount(title)} characters`);
    assert.match(title, /^Lightor \| /, lang);
    assert.doesNotMatch(title, /[—―]/, `${lang}: em-dash`);
    assert.doesNotMatch(title, /your business|לעסק שלך|לעסק שלכם/i, `${lang}: no "for your business" (LT-788)`);
  }
});

test('the home summary for crawlers adds no second h1 (the prerendered hero has the h1)', () => {
  for (const lang of LANGS) {
    assert.equal(h1Count(summaryHtml(lang, ['he', 'en', 'ar'])), 0, lang);
    assert.equal(h1Count(localizeHtml(readFileSync('index.html', 'utf8'), lang, ['he', 'en', 'ar'])), 0, lang);
  }
});

test('a blog title keeps the brand when it fits, drops it when not, and seo_title wins', () => {
  const he = BLOG_LANGS.find((L) => L.code === 'he');
  assert.equal(docTitle({ title: 'כותרת קצרה' }, he), 'כותרת קצרה | לייטור');
  const long = 'א'.repeat(55);
  assert.equal(docTitle({ title: long }, he), long);
  assert.equal(docTitle({ title: long, seoTitle: 'קצר' }, he), 'קצר');
  for (const L of BLOG_LANGS) assert.ok(charCount(L.indexTitle) <= LIMIT, `${L.code} blog index: "${L.indexTitle}"`);
});

test('the static pages: one h1 and a title of at most 60 characters', () => {
  for (const name of readdirSync('public').filter((n) => n.endsWith('.html'))) {
    const html = readFileSync(join('public', name), 'utf8');
    const title = titleOf(html);
    assert.ok(title, `${name}: no <title>`);
    assert.ok(charCount(title) <= LIMIT, `${name}: "${title}" is ${charCount(title)} characters`);
    assert.equal(h1Count(html), 1, `${name}: ${h1Count(html)} h1`);
  }
});

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
  });

test('every built page: one h1 and a title of at most 60 characters', { skip: !existsSync('dist/index.html') && 'no dist/: run `npm run build` first' }, () => {
  const pages = walk('dist');
  assert.ok(pages.length > 50, `only ${pages.length} pages in dist/`);
  const bad = [];
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const title = titleOf(html);
    if (!title) bad.push(`${file}: no <title>`);
    else if (charCount(title) > LIMIT) bad.push(`${file}: "${title}" is ${charCount(title)} characters`);
    if (h1Count(html) !== 1) bad.push(`${file}: ${h1Count(html)} h1`);
  }
  assert.deepEqual(bad, []);
});
