import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../src/i18n/index.ts';
import { LANGS, DEFAULT_LANG, NATIVE_NAME, langFromPath, pathFor } from '../src/i18n/languages.ts';
import { localizeHtml, hreflangLinks } from '../src/i18n/seo.ts';
import { appStoreUrl } from '../src/lib/crossLinks.ts';
import { blogPath, otherBlogPath, sitesUrl } from '../src/lib/siteLinks.ts';
import { SITES } from '../src/components/showcaseSites.ts';
import { languagesScene } from '../src/components/ui/feature.tsx';
import { greetingBeats, greetingOrder } from '../src/lib/greetings.ts';
import tailwind from '../tailwind.config.js';
import { BLOG_LANGS } from '../scripts/blog/languages.mjs';
import { indexHead, landingAlternates } from '../scripts/blog/template.mjs';

/**
 * LT-793: Russian, the sixth language, at /ru/. LT-794: English first in
 * every list of languages a person sees, the rules unchanged (Hebrew is still
 * the root and the default). LT-921: x-default is English (/en/).
 */

const ORDER = ['en', 'he', 'ar', 'fr', 'es', 'ru'];
const BUILT_BLOGS = ['he', 'en', 'ar'];

test('one order everywhere: English first, Russian last; Hebrew stays the root', () => {
  assert.deepEqual([...LANGS], ORDER);
  assert.equal(DEFAULT_LANG, 'he');
  assert.equal(pathFor('he'), '/');
  assert.equal(pathFor('ru'), '/ru/');
  assert.equal(langFromPath('/ru/'), 'ru');
  assert.equal(langFromPath('/'), 'he');
  assert.equal(NATIVE_NAME.ru, 'Русский');
  assert.match(hreflangLinks(), /hreflang="x-default" href="https:\/\/lightor\.app\/en\/"/);
});

/** [hreflang, href] pairs of every alternate link in `text` (HTML or sitemap). */
const alternatesOf = (text) =>
  [...text.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([\w-]+)" href="([^"]+)" \/>/g)].map(([, l, h]) => [l, h]);

/** LT-921: x-default is the English version wherever there is one; Hebrew keeps "he". */
const assertEnglishDefault = (pairs, where) => {
  const map = new Map(pairs);
  assert.equal(map.size, pairs.length, `${where}: no hreflang twice`);
  assert.ok(map.has('x-default'), `${where}: has x-default`);
  if (map.has('en')) assert.equal(map.get('x-default'), map.get('en'), `${where}: x-default is the English page`);
  else if (map.has('he')) assert.equal(map.get('x-default'), map.get('he'), `${where}: no English page, x-default stays Hebrew`);
};

test('LT-921: x-default is English on the home pages, the landing twins, the blog indexes and the sitemap', () => {
  const src = readFileSync('index.html', 'utf8');
  const sets = LANGS.map((lang) => alternatesOf(localizeHtml(src, lang, BUILT_BLOGS)));
  for (const [i, pairs] of sets.entries()) {
    assertEnglishDefault(pairs, `home ${LANGS[i]}`);
    assert.equal(new Map(pairs).get('he'), 'https://lightor.app/', 'Hebrew stays the root');
    assert.deepEqual(pairs, sets[0], 'every version names the same set (reciprocal)');
  }
  const he = { lang: 'he', path: '/booking-system/' };
  const en = { lang: 'en', path: '/en/booking-system/' };
  const pair = landingAlternates(he, en);
  assert.deepEqual(pair, landingAlternates(en, he), 'both twins carry the same list');
  assertEnglishDefault(pair, 'landing twins');
  assert.equal(new Map(pair).get('he'), 'https://lightor.app/booking-system/');
  const ar = { lang: 'ar', path: '/ar/x/' };
  assert.equal(new Map(landingAlternates(he, ar)).get('x-default'), 'https://lightor.app/booking-system/', 'no English twin: Hebrew');
  const blogs = BLOG_LANGS.filter((L) => BUILT_BLOGS.includes(L.code));
  for (const L of blogs) assertEnglishDefault(alternatesOf(indexHead([], L, blogs)), `blog index ${L.code}`);
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  for (const [, body] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const pairs = alternatesOf(body);
    if (pairs.length) assertEnglishDefault(pairs, body.match(/<loc>([^<]+)/)[1]);
  }
});

test('the /ru/ page: Russian, left to right, its own title, share card and summary', () => {
  const html = localizeHtml(readFileSync('index.html', 'utf8'), 'ru', BUILT_BLOGS);
  assert.match(html, /<html lang="ru" dir="ltr">/);
  assert.match(html, /<title>Lightor \| Лайтор \| [^<]+<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/lightor\.app\/ru\/" \/>/);
  assert.match(html, /<meta property="og:locale" content="ru_RU" \/>/);
  assert.match(html, /<meta property="og:image" content="https:\/\/lightor\.app\/og-image-ru\.jpg" \/>/);
  assert.ok(existsSync('public/og-image-ru.jpg'), 'the share picture is in public/');
  // Every version names /ru/, and the summary's links to the others follow the order.
  for (const lang of LANGS) assert.match(localizeHtml(readFileSync('index.html', 'utf8'), lang), /hreflang="ru" href="https:\/\/lightor\.app\/ru\/"/, lang);
  const others = [...html.match(/<noscript>[\s\S]*<\/noscript>/)[0].matchAll(/hreflang="(\w+)" lang="\w+"/g)].map(([, l]) => l);
  assert.deepEqual(others, ['en', 'he', 'ar', 'fr', 'es']);
  const alternates = [...html.matchAll(/og:locale:alternate" content="(\w+)"/g)].map(([, l]) => l);
  assert.deepEqual(alternates, ['en_US', 'he_IL', 'ar_AR', 'fr_FR', 'es_ES']);
});

test('the summary on every page lists the other languages English first', () => {
  for (const lang of LANGS) {
    const html = localizeHtml(readFileSync('index.html', 'utf8'), lang, BUILT_BLOGS);
    const others = [...html.match(/<noscript>[\s\S]*<\/noscript>/)[0].matchAll(/hreflang="(\w+)" lang="\w+"/g)].map(([, l]) => l);
    assert.deepEqual(others, ORDER.filter((l) => l !== lang), lang);
  }
});

test('D6: no Russian blog - the bar links none, the footer and the summary the English one', () => {
  assert.equal(blogPath('ru', BUILT_BLOGS), null);
  assert.equal(otherBlogPath('ru', BUILT_BLOGS), '/en/blog/');
  // The others as before: their own, else the Hebrew one.
  assert.equal(otherBlogPath('fr', BUILT_BLOGS), '/blog/');
  assert.equal(otherBlogPath('es', BUILT_BLOGS), '/blog/');
  assert.equal(blogPath('en', BUILT_BLOGS), '/en/blog/');
  const html = localizeHtml(readFileSync('index.html', 'utf8'), 'ru', BUILT_BLOGS);
  assert.ok(html.includes('href="https://lightor.app/en/blog/">Блог (на английском)</a>'));
  assert.ok(!html.includes('/ru/blog/'));
});

test('D4: /ru/ shows the English sites and links Israel`s App Store page; LT-913: every language links its own sites page', () => {
  assert.deepEqual(SITES.ru, SITES.en);
  assert.equal(sitesUrl('ru'), 'https://lightor.app/ru/sites');
  assert.equal(sitesUrl('fr'), 'https://lightor.app/fr/sites');
  assert.equal(sitesUrl('es'), 'https://lightor.app/es/sites');
  assert.equal(sitesUrl('en'), 'https://lightor.app/en/sites');
  assert.equal(sitesUrl('ar'), 'https://lightor.app/ar/sites');
  assert.equal(sitesUrl('he'), 'https://lightor.app/sites');
  assert.equal(appStoreUrl('ru'), 'https://apps.apple.com/il/app/lightor/id6819305092');
});

test('a text missing in Russian reads English, never Hebrew; the others keep Hebrew', () => {
  // The booking card's landing-page link exists in Hebrew and English only.
  const hebrew = i18n.t('kinds.booking.more', { lng: 'he' });
  assert.equal(i18n.t('kinds.booking.more', { lng: 'ru' }), 'Online booking system');
  assert.equal(i18n.t('kinds.booking.more', { lng: 'fr' }), hebrew);
  assert.equal(i18n.t('kinds.booking.more', { lng: 'es' }), hebrew);
  // What the pages draw reads the language's own texts only: no English link on /ru/.
  assert.equal(i18n.getResource('ru', 'translation', 'kinds.booking.more'), undefined);
});

/* ---------- the languages card's animation ---------- */

test('LT-794: the greetings start with English and end on the page`s own language, every language reached', () => {
  for (const own of LANGS) {
    const order = greetingOrder(own);
    assert.equal(order[0], 'en', own);
    assert.equal(order.at(-1), own, own);
    assert.deepEqual([...new Set(order)].sort(), [...LANGS].sort(), `${own}: every language, Russian too`);
    // The card walks one beat per step after the first, so its last step is the page's own.
    assert.equal(greetingBeats(own).length, order.length - 1, own);
    assert.equal(greetingBeats(own), greetingBeats(own), `${own}: the same array each time (a new one restarts the story)`);
  }
  assert.deepEqual(greetingOrder('en'), ['en', 'he', 'ar', 'fr', 'es', 'ru', 'en']);
  assert.deepEqual(greetingOrder('he'), ['en', 'ar', 'fr', 'es', 'ru', 'he']);
  assert.deepEqual(greetingOrder('ru'), ['en', 'he', 'ar', 'fr', 'es', 'ru']);
  assert.equal(languagesScene.beats, greetingBeats);
});

test('the card draws each step: the greeting in its language, the chips English first', async () => {
  for (const own of LANGS) {
    await i18n.changeLanguage(own);
    const order = greetingOrder(own);
    for (const [step, lang] of order.entries()) {
      const html = renderToString(createElement(languagesScene.Scene, { step }));
      const shown = html.match(/<span lang="(\w+)" dir="auto"[^>]*>([^<]+)<\/span>/);
      assert.equal(shown?.[1], lang, `${own}, step ${step}`);
      const chips = [...html.matchAll(/<li lang="(\w+)"/g)].map(([, l]) => l);
      assert.deepEqual(chips, ORDER, `${own}, step ${step}`);
    }
    const last = renderToString(createElement(languagesScene.Scene, { step: order.length - 1 }));
    if (own === 'ru') assert.match(last, />Привет</);
  }
});

/* ---------- the Cyrillic face ---------- */

test('the site`s font stack reads Russian, and is valid CSS', () => {
  const stack = tailwind.theme.extend.fontFamily.sans;
  // Assistant has no Cyrillic: Source Sans 3, its Latin twin, right after it.
  assert.equal(stack[0], 'Assistant');
  assert.equal(stack[1].replace(/["']/g, ''), 'Source Sans 3');
  // An unquoted name is a run of identifiers; one that starts with a digit
  // ("3") makes the whole declaration invalid, and the page falls to serif.
  for (const family of stack) assert.ok(/^(["']).+\1$/.test(family) || family.split(' ').every((word) => /^-?[A-Za-z_][\w-]*$/.test(word)), family);
  for (const file of ['index.html', 'blog.html', 'product.html', 'pricing.html', 'page.html']) assert.match(readFileSync(file, 'utf8'), /family=Assistant:[^"]*&family=Source\+Sans\+3:/, file);
});

test('LT-1012: every page draws its headlines in the letters of the signup wizard\'s, and loads them', () => {
  const extra = /family=(?:Fredoka|Baloo\+Bhaijaan\+2|Nunito):wght@\d+/g;
  for (const file of ['index.html', 'page.html', 'blog.html', 'product.html', 'pricing.html']) {
    assert.deepEqual(readFileSync(file, 'utf8').match(extra), ['family=Fredoka:wght@700', 'family=Baloo+Bhaijaan+2:wght@800', 'family=Nunito:wght@900'], file);
  }
  const style = readFileSync('src/index.css', 'utf8');
  assert.match(style, /\nh1,\nh2 \{\n  font-family: Fredoka,/);
  assert.match(style, /\n:is\(h1, h2\):lang\(ar\) \{\n  font-family: 'Baloo Bhaijaan 2',/);
  assert.match(style, /\n:is\(h1, h2\):lang\(ru\) \{\n  font-family: Nunito,/);
  // They are wide letters as they are: no headline squeezes them.
  const files = readdirSync('src', { recursive: true }).filter((file) => file.endsWith('.tsx'));
  for (const file of files) for (const [tag] of readFileSync(`src/${file}`, 'utf8').matchAll(/<h[12]\b[^>]*>/g)) assert.doesNotMatch(tag, /tracking-/, `${file}: ${tag}`);
});

