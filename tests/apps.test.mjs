import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import i18n from '../src/i18n/index.ts';
import { LANGS } from '../src/i18n/languages.ts';
import { localizeHtml } from '../src/i18n/seo.ts';
import { appStoreUrl } from '../src/lib/crossLinks.ts';
import { faqItems } from '../src/lib/faqItems.ts';

/**
 * LT-745: an answer engine said Lightor had no Android app. The home's data,
 * its answer about the apps and public/llms.txt name both phone apps, in
 * words a machine reads.
 */

const PLAY = 'https://play.google.com/store/apps/details?id=app.lightor.dashboard';
const APP_STORE = 'https://apps.apple.com/app/lightor/id6819305092';

/** Every node of a page's JSON-LD, each script parsed with a real JSON parser, @graph flattened. */
const nodesOf = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data['@graph'] ?? [data];
  });

test('every language page names the Android and the iPhone app in its structured data', () => {
  const source = readFileSync('index.html', 'utf8');
  for (const lang of LANGS) {
    const html = localizeHtml(source, lang);
    const nodes = nodesOf(html);
    const app = nodes.find((n) => n['@id'] === 'https://lightor.app/#app');
    assert.equal(app.operatingSystem, 'Web, Android, iOS', lang);
    const mobile = nodes.filter((n) => n['@type'] === 'MobileApplication');
    assert.deepEqual(mobile.map((n) => n.operatingSystem), ['Android', 'iOS'], lang);
    assert.deepEqual(mobile.map((n) => n.installUrl), [PLAY, APP_STORE], lang);
    for (const node of mobile) {
      assert.equal(node.applicationCategory, 'BusinessApplication');
      assert.equal(node.publisher['@id'], 'https://lightor.app/#organization');
      assert.equal(node.offers.price, '0');
      assert.ok(app.hasPart.some((part) => part['@id'] === node['@id']), `${node['@id']} is linked from #app`);
    }
    assert.doesNotMatch(html, /aggregateRating|"review"/, 'no ratings or reviews');
  }
});

/** How each language writes the two systems. */
const SYSTEMS = {
  he: ['אנדרואיד', 'אייפון'],
  en: ['Android', 'iPhone'],
  ar: ['أندرويد', 'آيفون'],
  fr: ['Android', 'iPhone'],
  es: ['Android', 'iPhone'],
  ru: ['Android', 'iPhone'],
};

test('the answer about the apps names Android and iPhone in every language', async () => {
  for (const lang of LANGS) {
    await i18n.changeLanguage(lang);
    const apps = faqItems(i18n.t, lang).find((item) => item.links?.includes('appStore'));
    for (const word of SYSTEMS[lang]) assert.ok(apps.a.includes(word), `${lang}: "${apps.a}" names ${word}`);
  }
  // blog/FACTS.md: the US stores were not checked; the English answer promises no country.
  await i18n.changeLanguage('en');
  assert.doesNotMatch(faqItems(i18n.t, 'en').find((item) => item.links?.includes('appStore')).a, /\bUS\b|United States|America/);
});

test('the App Store page follows the page language: Israel for Hebrew, Arabic and Russian, the US for the rest', () => {
  const country = Object.fromEntries(LANGS.map((lang) => [lang, appStoreUrl(lang).split('/')[3]]));
  // LT-793 (D10): Russian links Israel's page, as its prices are shekels.
  assert.deepEqual(country, { he: 'il', en: 'us', ar: 'il', fr: 'us', es: 'us', ru: 'il' });
  for (const lang of LANGS) assert.match(appStoreUrl(lang), /^https:\/\/apps\.apple\.com\/(il|us)\/app\/lightor\/id6819305092$/);
});

test('llms.txt has the llmstxt.org shape, both store links and plain ASCII', () => {
  const text = readFileSync('public/llms.txt', 'utf8');
  assert.match(text, /^# Lightor\n\n> \S/, 'a "# Lightor" heading, then a one-line summary in a blockquote');
  assert.ok(text.includes(PLAY) && text.includes(APP_STORE), 'both store links');
  assert.match(text, /Android/);
  assert.match(text, /iPhone/);
  // nginx sends it as text/plain with no charset: ASCII reads right everywhere, and has no em-dash (LT-350).
  assert.doesNotMatch(text, /[^\x09\x0a\x20-\x7e]/);
  for (const [, url] of text.matchAll(/\]\(([^)]+)\)/g)) assert.match(url, /^https:\/\//, url);
});
