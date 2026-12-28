import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS } from '../src/i18n/languages.ts';
import { SEO, localizeHtml, summaryHtml } from '../src/i18n/seo.ts';
import { BLOG_LANGS } from '../scripts/blog/languages.mjs';
import { TITLE_LIMIT, charCount, docTitle, esc, inlineCta } from '../scripts/blog/template.mjs';

/**
 * LT-800: OpenSEO's site health on lightor.app. Every page has one h1, and a
 * <title> of at most 60 characters (Google cuts longer ones), counted as
 * characters, not bytes. LT-1012: and no page shows the code of a character
 * instead of the character. The dist/ checks run after `npm run build`.
 */

const LIMIT = 60;
const unescape = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const titleOf = (html) => {
  const m = html.match(/<title>([^<]*)<\/title>/);
  return m ? unescape(m[1]) : null;
};
/** LT-1012: the page for an address we do not have carries itself in the other languages too, each in a <template>: they are no part of it. */
const h1Count = (html) => (html.replace(/<template\b[\s\S]*?<\/template>/g, '').match(/<h1[\s>]/g) || []).length;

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

test("LT-1012: a post's own words over the start button are escaped once: Marked has written them as HTML already", () => {
  const en = BLOG_LANGS.find((L) => L.code === 'en');
  assert.match(inlineCta('Your business&#39;s site, &amp; more', en), /<p>Your business&#39;s site, &amp; more<\/p>/);
  assert.ok(inlineCta(undefined, en).includes(`<p>${esc(en.ctaText)}</p>`), 'the usual words when a post has none of its own');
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

const skip = !existsSync('dist/index.html') && 'no dist/: run `npm run build` first';

test('LT-1012: no built page shows the code of a character, like &#39;, to a reader', { skip }, () => {
  const twice = walk('dist').filter((file) => /&amp;(?:#\d+|#x[\da-f]+|[a-z]+);/i.test(readFileSync(file, 'utf8')));
  assert.deepEqual(twice, []);
});

test('every built page: one h1 and a title of at most 60 characters', { skip }, () => {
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
