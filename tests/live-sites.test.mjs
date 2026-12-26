import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { LIVE_SITES, liveBlurSrc, liveShotSrc } from '../src/components/liveSites.ts';
import { DEFAULT_LANG, LANGS } from '../src/i18n/languages.ts';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-969: the live sites on phones, right after the home page's opening.
 * Every language has its eight, a customer's own site first, each with a
 * picture in the shape of the phone's screen; the texts around them stay
 * short; and the built page holds the whole strip, names and links, with
 * nothing in it that waits for a script to show it. The dist/ checks run
 * after `npm run build`.
 */
const LOCALES = { he, en, ar, fr, es, ru };
const SHOTS = 'public/showcase/live';
/** A picture's most bytes. */
const MAX_BYTES = 90 * 1024;

test('every language has eight sites, none twice, each with an address, a name and what it does', () => {
  assert.deepEqual(Object.keys(LIVE_SITES).sort(), [...LANGS].sort());
  for (const lang of LANGS) {
    const sites = LIVE_SITES[lang];
    assert.equal(sites.length, 8, lang);
    assert.equal(new Set(sites.map((s) => s.sub)).size, 8, `${lang}: a site twice`);
    for (const { sub, name, about } of sites) {
      assert.match(sub, /^[a-z0-9-]+$/, `${lang}: ${sub}`);
      for (const text of [name, about]) {
        assert.notEqual(text.trim(), '', `${lang}: ${sub} has a blank text`);
        assert.doesNotMatch(text, /[—―…]/, `${lang}: ${sub}`);
      }
    }
  }
});

test("a customer's own site comes first; in Hebrew and English so are all that a wide screen shows at once", () => {
  for (const lang of LANGS) assert.ok(!LIVE_SITES[lang][0].example, `${lang}: ${LIVE_SITES[lang][0].sub} is an example`);
  for (const lang of ['he', 'en']) {
    assert.deepEqual(LIVE_SITES[lang].slice(0, 5).filter((s) => s.example).map((s) => s.sub), [], lang);
  }
});

test('Russian shows the English sites, in the same order', () => {
  const list = (lang) => LIVE_SITES[lang].map(({ sub, name, example }) => ({ sub, name, example: !!example }));
  assert.deepEqual(list('ru'), list('en'));
});

test('every site has its phone picture, 600 x 1298 and at most 90 KB, and no picture is left over', async () => {
  const shown = [...new Set(LANGS.flatMap((lang) => LIVE_SITES[lang].map((s) => s.sub)))].sort();
  const files = readdirSync(SHOTS).filter((n) => n.endsWith('.webp') && !n.endsWith('.blur.webp'));
  assert.deepEqual(files.map((n) => n.replace(/\.webp$/, '')).sort(), shown);
  for (const sub of shown) {
    const file = join(SHOTS, `${sub}.webp`);
    const { format, width, height } = await sharp(file).metadata();
    assert.deepEqual([format, width, height], ['webp', 600, 1298], file);
    assert.ok(statSync(file).size <= MAX_BYTES, `${file} is ${statSync(file).size} bytes`);
    assert.equal(join('public', liveShotSrc(sub).replace(/\?v=[\w-]+$/, '')), file);
    assert.equal(join('public', liveBlurSrc(sub).replace(/\?v=[\w-]+$/, '')), join(SHOTS, `${sub}.blur.webp`));
  }
});

test('the title is the short phrase alone, and the section has five texts', () => {
  const titles = Object.fromEntries(LANGS.map((lang) => [lang, LOCALES[lang].showcase.title]));
  assert.deepEqual(titles, {
    he: 'באוויר עכשיו',
    en: 'Live right now',
    ar: 'مواقع تعمل الآن',
    fr: 'En ligne en ce moment',
    es: 'En línea ahora mismo',
    ru: 'Работают прямо сейчас',
  });
  for (const lang of LANGS) assert.deepEqual(Object.keys(LOCALES[lang].showcase), ['title', 'all', 'example', 'prev', 'next'], lang);
});

test('the sites come right after the opening', () => {
  const page = readFileSync('src/App.tsx', 'utf8').match(/<SiteShell[^>]*>([\s\S]*?)<\/SiteShell>/)[1];
  assert.deepEqual([...page.matchAll(/<(\w+) \/>/g)].map(([, name]) => name).slice(0, 3), ['Hero', 'Showcase', 'SiteKinds']);
});

const built = existsSync('dist/index.html') && existsSync('dist/en/index.html');
const skip = !built && 'no dist/: run `npm run build` first';
/** As React writes text into HTML. */
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

test('the built home of every language holds the eight sites after the opening, linked, named and in view without a script', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(lang === DEFAULT_LANG ? 'dist/index.html' : `dist/${lang}/index.html`, 'utf8');
    const [home, showcase, kinds] = ['home', 'showcase', 'kinds'].map((id) => html.indexOf(`id="${id}"`));
    assert.ok(home > 0 && home < showcase && showcase < kinds, `${lang}: home ${home}, showcase ${showcase}, kinds ${kinds}`);
    const section = html.slice(showcase, html.indexOf('</section>', showcase));
    for (const { sub, name, about } of LIVE_SITES[lang]) {
      assert.ok(section.includes(`href="https://${sub}.lightor.app"`), `${lang}: no link to ${sub}`);
      assert.ok(section.includes(esc(name)), `${lang}: ${sub} is not named`);
      assert.ok(section.includes(esc(about)), `${lang}: ${sub} without what it does`);
      assert.ok(section.includes(`src="${liveShotSrc(sub)}"`), `${lang}: ${sub} without its picture`);
    }
    assert.doesNotMatch(section, /opacity:\s*0/, `${lang}: something in the section starts hidden`);
  }
});
