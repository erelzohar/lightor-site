import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGS } from '../src/i18n/languages.ts';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-793: every language of lightor.app carries every text, with Hebrew as
 * the reference (the site is written in it first). A text forgotten in one
 * language falls back to another one mid-page (Russian to English, the rest
 * to Hebrew), which no build step notices.
 *
 * The only texts a language may lack, or have alone, are the links to its own
 * landing pages (LT-698, LT-766): the Hebrew pages in Hebrew, the English
 * ones in English (`kinds.<card>.more`, and those footer links).
 */
const LOCALES = { he, en, ar, fr, es, ru };
const OWN_PAGE_LINKS = new Set([
  'freeSite', 'landingPage', 'bookingSystem', 'leadsSystem', 'onlineStore', 'websiteWithPayments',
  'aiWebsiteBuilder', 'smallBusinessWebsite', 'landingPageBuilder', 'freeOnlineStore', 'onlineBookingSystem',
  'websiteBuilderApp',
]);
const isOwnPageLink = (path) => /^kinds\.\w+\.more(\.|\[|$)/.test(path) || (path.startsWith('footer.links.') && OWN_PAGE_LINKS.has(path.split('.')[2]));

/** Every text of a locale as [path, string]; an array's length is part of its path. */
const textsOf = (value, path = '') => {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return [[`${path}[]`, String(value.length)], ...value.flatMap((item, i) => textsOf(item, `${path}.${i}`))];
  return Object.entries(value).flatMap(([key, item]) => textsOf(item, path ? `${path}.${key}` : key));
};
const shared = (lang) => new Map(textsOf(LOCALES[lang]).filter(([path]) => !isOwnPageLink(path)));
const reference = shared('he');

test('the site has a locale for each of its six languages, and no other', () => {
  assert.deepEqual([...LANGS].sort(), Object.keys(LOCALES).sort());
  assert.equal(LANGS.length, 6);
});

for (const lang of LANGS.filter((l) => l !== 'he')) {
  test(`${lang} has every text Hebrew has, and none Hebrew lacks (its own landing-page links apart)`, () => {
    const texts = shared(lang);
    assert.deepEqual([...reference.keys()].filter((path) => !texts.has(path)), [], 'missing');
    assert.deepEqual([...texts.keys()].filter((path) => !reference.has(path)), [], 'extra');
    const lengths = [...reference].filter(([path]) => path.endsWith('[]')).filter(([path, n]) => texts.get(path) !== n);
    assert.deepEqual(lengths.map(([path]) => path), [], 'lists of another length');
  });
}

test('no text is blank, and every text keeps the placeholders Hebrew has', () => {
  const holes = (text) => (text.match(/\{\{\s*\w+\s*\}\}/g) ?? []).sort().join(' ');
  for (const lang of LANGS) {
    for (const [path, text] of shared(lang)) {
      if (path.endsWith('[]')) continue;
      assert.notEqual(text.trim(), '', `${lang}: ${path} is blank`);
      assert.equal(holes(text), holes(reference.get(path) ?? ''), `${lang}: ${path}`);
    }
  }
});

test('no em-dash, horizontal bar or ellipsis character in any language (LT-350)', () => {
  for (const lang of LANGS) {
    const bad = textsOf(LOCALES[lang]).filter(([, text]) => /[—―…]/.test(text)).map(([path]) => path);
    assert.deepEqual(bad, [], lang);
  }
});

test('Russian is written in Russian, not left in English', () => {
  // The same in every language: names, store names, the address.
  const SAME = new Set(['Lighty', 'Google Play', 'App Store', 'support@lightor.app', 'Studio Ora']);
  const english = new Map(textsOf(en));
  // `faq.items.<n>.links` name links by code ("pricing", "play"), not words.
  const words = ([path]) => !path.endsWith('[]') && !/^faq\.items\.\d+\.links\./.test(path);
  const left = textsOf(ru).filter(([path, text]) => words([path]) && text === english.get(path) && !SAME.has(text)).map(([path]) => path);
  assert.deepEqual(left, []);
});

/** Six, as each language writes it in the title of its list of languages. */
const SIX = { he: 'שש', en: 'Six', ar: 'ست', fr: 'Six', es: 'Seis', ru: 'Шесть' };
/** Each language's words for English and for Russian, as its lists of languages write them. */
const ENGLISH = { he: 'אנגלית', en: 'English', ar: 'الإنجليزية', fr: 'Anglais', es: 'Inglés', ru: 'Английский' };
const RUSSIAN = { he: 'רוסית', en: 'Russian', ar: 'والروسية', fr: 'russe', es: 'ruso', ru: 'русский' };

test('LT-793/794: every language says six languages, English first and Russian included', () => {
  for (const lang of LANGS) {
    const locale = LOCALES[lang];
    const { title } = locale.features.items.languages;
    assert.ok(title.split(' ').includes(SIX[lang]), `${lang}: features.items.languages.title: "${title}"`);
    const lists = {
      'features.items.languages.text': locale.features.items.languages.text,
      // The answer to "which languages", the one that opens with a language.
      'the FAQ answer about languages': locale.faq.items.find((item) => item.a.startsWith(ENGLISH[lang]))?.a ?? '(none starts with English)',
    };
    for (const [where, text] of Object.entries(lists)) {
      assert.ok(text.startsWith(ENGLISH[lang]), `${lang}: ${where} starts with English: "${text}"`);
      assert.ok(text.includes(RUSSIAN[lang]), `${lang}: ${where} names Russian: "${text}"`);
    }
  }
});
