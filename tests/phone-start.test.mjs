import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { LANGS, pathFor } from '../src/i18n/languages.ts';
import { aboutUrl, agentUrl, helpUrl, pricingUrl, registerUrl } from '../src/lib/crossLinks.ts';
import { BLOG_LANGS, pagesDir, postsDir, registerUrlFor } from '../scripts/blog/languages.mjs';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-976: the start button in the phone's top bar. Its words fit a phone, and
 * it opens what the page's own start button opens. A page whose opening has a
 * start button (the home, the landing pages, the WhatsApp agent's page) is
 * built with the bar's one waiting for it to leave the screen; on any other
 * page the bar's one is there from the start, without a script. The dist/
 * checks run after `npm run build`.
 */
const LOCALES = { he, en, ar, fr, es, ru };

test('the short words are at most 14 characters, and are the full ones or their beginning', () => {
  for (const lang of LANGS) {
    const { start, startShort } = LOCALES[lang].nav;
    assert.ok([...startShort].length <= 14, `${lang}: "${startShort}" is ${[...startShort].length} characters`);
    assert.ok(start === startShort || start.startsWith(`${startShort} `), `${lang}: "${start}" does not begin with "${startShort}"`);
  }
});

const skip = !existsSync('dist/index.html') && 'no dist/: run `npm run build` first';
/** The built file of an address: /en/ and /pricing.html alike. */
const fileOf = (path) => join('dist', path.endsWith('/') ? `${path}index.html` : path);

/** The start buttons of a built page: in its top bar (the page's first <header>), and the one its opening has. */
const startsOf = (path) => {
  const html = readFileSync(fileOf(path), 'utf8');
  const links = (part, mark) =>
    [...part.matchAll(/<a\b[^>]*>/g)]
      .filter(([tag]) => mark.test(tag))
      .map(([tag]) => ({ href: tag.match(/ href="([^"]*)"/)[1].replace(/&amp;/g, '&'), waiting: tag.match(/ data-waiting="([^"]*)"/)?.[1] }));
  return {
    bar: links(html.match(/<header\b[\s\S]*?<\/header>/)[0], / class="(?:[^"]* )?nav-start[ "]/),
    opening: links(html, / id="opening-start"/),
    ids: html.split(' id="opening-start"').length - 1,
  };
};
const waits = (href) => ({ bar: [{ href, waiting: 'true' }], opening: [{ href, waiting: undefined }], ids: 1 });
const isThere = (href) => ({ bar: [{ href, waiting: undefined }], opening: [], ids: 0 });

test('each home, and each page of the agent, has one start button in its bar, waiting, to the same address as the one in its opening', { skip }, () => {
  for (const lang of LANGS) for (const path of [pathFor(lang), agentUrl(lang)]) assert.deepEqual(startsOf(path), waits(registerUrl(lang)), path);
});

/** The pages the build makes from a folder of Markdown files: all but the drafts. */
const published = (dir) =>
  (existsSync(dir) ? readdirSync(dir) : [])
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => ({ slug: name.replace(/\.md$/, ''), front: readFileSync(join(dir, name), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1] }))
    .filter(({ front }) => !/^draft:\s*true\s*$/m.test(front));

test('each landing page the same, both buttons on the entry the page names', { skip }, () => {
  const pages = BLOG_LANGS.flatMap((L) =>
    published(pagesDir('.', L)).map(({ slug, front }) => ({ path: `${L.home}${slug}/`, href: registerUrlFor(L, front.match(/^for:\s*(\w+)\s*$/m)?.[1]) })),
  );
  assert.ok(pages.some(({ href }) => href.includes('&for=')) && pages.some(({ href }) => !href.includes('&for=')), `${pages.length} landing pages, with an entry and without`);
  for (const { path, href } of pages) assert.deepEqual(startsOf(path), waits(href), path);
});

test('pricing, help, about, the blog and its articles have the button in the bar from the start', { skip }, () => {
  for (const lang of LANGS) for (const path of [pricingUrl(lang), helpUrl(lang), aboutUrl(lang)]) assert.deepEqual(startsOf(path), isThere(registerUrl(lang)), path);
  for (const L of BLOG_LANGS) {
    const [article] = published(postsDir('.', L));
    for (const path of [L.base, `${L.base}${article.slug}/`]) assert.deepEqual(startsOf(path), isThere(L.registerUrl), path);
  }
});
