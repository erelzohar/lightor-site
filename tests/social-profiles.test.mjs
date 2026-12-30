import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../src/i18n/index.ts';
import { LANGS } from '../src/i18n/languages.ts';
import { localizeHtml } from '../src/i18n/seo.ts';
import Footer from '../src/components/Footer.tsx';
import { ENGLISH_PROFILES, HEBREW_PROFILES, NETWORKS, profileUrls } from '../src/lib/socialProfiles.mjs';
import { articleHead, landingHead, publisherFor } from '../scripts/blog/template.mjs';
import { BLOG_LANGS } from '../scripts/blog/languages.mjs';

/**
 * LT-773: Erel 2026-12-12: a Hebrew page links Lightor's Hebrew accounts,
 * every other language the English ones (LinkedIn is one page for both). The
 * footer, the home's Organization sameAs and the blog's publisher agree.
 */

const HE = Object.values(HEBREW_PROFILES);
const EN = Object.values(ENGLISH_PROFILES);
/** The URLs that belong to one set only. */
const HE_ONLY = HE.filter((url) => !EN.includes(url));
const EN_ONLY = EN.filter((url) => !HE.includes(url));
const STORES = ['https://play.google.com/store/apps/details?id=app.lightor.dashboard', 'https://apps.apple.com/app/lightor/id6819305092'];

const expected = (lang) => (lang === 'he' ? HE : EN);
const others = (lang) => (lang === 'he' ? EN_ONLY : HE_ONLY);

test('the two sets are the accounts Erel named', () => {
  assert.deepEqual(NETWORKS, ['instagram', 'facebook', 'linkedin', 'tiktok']);
  assert.deepEqual(HEBREW_PROFILES, {
    instagram: 'https://www.instagram.com/lightor.ai/',
    facebook: 'https://www.facebook.com/profile.php?id=61590494095586',
    linkedin: 'https://www.linkedin.com/company/lightor/',
    tiktok: 'https://www.tiktok.com/@lightor.ai',
  });
  assert.deepEqual(ENGLISH_PROFILES, {
    instagram: 'https://www.instagram.com/lightor_ai/',
    facebook: 'https://www.facebook.com/profile.php?id=61596628140165',
    linkedin: 'https://www.linkedin.com/company/lightor/',
    tiktok: 'https://www.tiktok.com/@lightor.app',
  });
  assert.equal(HE_ONLY.length, 3);
  assert.equal(EN_ONLY.length, 3);
});

test('every language page lists its own profiles, then the apps, in the Organization sameAs', () => {
  const source = readFileSync('index.html', 'utf8');
  for (const url of [...HE_ONLY, ...EN_ONLY]) assert.ok(!source.includes(url), `index.html holds no profile itself (${url})`);
  for (const lang of LANGS) {
    const html = localizeHtml(source, lang);
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
      const data = JSON.parse(json);
      return data['@graph'] ?? [data];
    });
    const org = nodes.find((n) => n['@type'] === 'Organization');
    assert.deepEqual(org.sameAs, [...expected(lang), ...STORES], lang);
    for (const url of others(lang)) assert.ok(!html.includes(url), `${lang}: no ${url}`);
  }
});

test('the footer links the profiles of the page language', async () => {
  for (const lang of LANGS) {
    await i18n.changeLanguage(lang);
    const html = renderToString(createElement(Footer));
    const hrefs = [...html.matchAll(/<a href="([^"]+)"[^>]*rel="me noopener noreferrer"/g)].map(([, href]) => href.replace(/&amp;/g, '&'));
    assert.deepEqual(hrefs, expected(lang), lang);
    for (const url of others(lang)) assert.ok(!html.replace(/&amp;/g, '&').includes(url), `${lang}: no ${url}`);
  }
});

test("the blog's publisher carries the profiles of the post's language", () => {
  for (const L of BLOG_LANGS) {
    assert.deepEqual(publisherFor(L).sameAs, [...profileUrls(L.code), ...STORES], L.code);
    const post = { path: `${L.base}x/`, title: 'T', description: 'D', date: '2026-12-12', words: 1000, subject: 'site' };
    const head = articleHead(post, L) + landingHead({ ...post, path: `${L.home}x/` }, L);
    for (const url of expected(L.code)) assert.ok(head.includes(JSON.stringify(url)), `${L.code}: ${url}`);
    for (const url of others(L.code)) assert.ok(!head.includes(url), `${L.code}: no ${url}`);
  }
});

test('LT-793: the Russian page links the English profiles, in its footer and in its data', async () => {
  assert.ok(LANGS.includes('ru'));
  assert.deepEqual(profileUrls('ru'), EN);
  await i18n.changeLanguage('ru');
  const html = renderToString(createElement(Footer)).replace(/&amp;/g, '&');
  for (const url of EN) assert.ok(html.includes(url), url);
  for (const url of HE_ONLY) assert.ok(!html.includes(url), `no ${url}`);
});
