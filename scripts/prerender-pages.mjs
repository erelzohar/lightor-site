/**
 * LT-1012: the inner pages ("Help and contact", "About us") drawn into HTML,
 * one page per language, like the pricing page (prerender-pricing.mjs): a
 * reader that runs no script gets every word. Runs inside `npm run build`
 * right after it, on the shell Vite built from page.html and the server-side
 * build of src/pages/entry-server.ts in dist-ssr-pages/. Writes
 * dist/support.html (Hebrew, the address the support page always had),
 * dist/<lang>/support/index.html and dist/[<lang>/]about/index.html, and
 * takes the shell out of dist/. Fails, and writes nothing, when a page came
 * out without something a reader needs.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { keepMail } from './keep-mail.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SHELL = join(DIST, 'page.html');
const ENTRY = join(ROOT, 'dist-ssr-pages', 'entry-server.js');
const MARKS = { html: /<html lang="[^"]*" dir="[^"]*">/, head: '<!--lt-page-head-->', app: '<!--lt-page-app-->', data: '<!--lt-page-data-->' };
const DASHES = /[\u2014\u2015]/; // em-dash, horizontal bar: never in what a reader sees
/** As React writes text into HTML. */
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

const fail = (message) => {
  console.error(`✗ pages: ${message}`);
  process.exit(1);
};

if (!existsSync(ENTRY)) fail('dist-ssr-pages/entry-server.js is missing - run `npm run build`.');
if (!existsSync(SHELL)) fail('dist/page.html is missing - run `npm run build` (vite first).');
const shell = readFileSync(SHELL, 'utf8');
for (const mark of Object.values(MARKS)) if (shell.split(mark).length !== 2) fail(`dist/page.html has no single ${mark}.`);

const { render, pageData, headOf, isRtl, DATA_ID, DEFAULT_LANG, ENGLISH_REDIRECT, LANGS, PAGE_IDS, URL_OF } = await import(pathToFileURL(ENTRY).href);

/** Every text in a part of a page's words. `links` holds an answer's links by name, not words. */
const wordsOf = (part) => (typeof part === 'string' ? [part] : Object.entries(part).flatMap(([key, value]) => (key === 'links' ? [] : wordsOf(value))));

/** What a page must show, as [what it is, how React writes it]: every word it has (`seo` is for search engines), the ways to reach us, and its guides and sites. */
const needs = ({ text: { seo: _seo, ...text }, guides, sites }) => {
  // An answer names its photo guide in every language; the link is on the page that has the guides.
  const linked = (text.faq?.items ?? []).flatMap(({ links = [] }) => links).filter((key) => guides || !key.startsWith('guide'));
  const words = [...wordsOf(text), ...linked.map((key) => text.links[key]), ...(guides ? [guides.title, guides.more] : [])];
  return [
    ['its navbar', '<nav'],
    ['its main content', 'id="main-content"'],
    ['its footer', '<footer'],
    ['our address', '<a href="mailto:support@lightor.app"'],
    ...words.map((said) => [`"${said.slice(0, 40)}"`, `>${esc(said)}<`]),
    ...(guides ? [...guides.cards, ...guides.links].map(({ name, slug }) => [`the guide "${name}"`, `<a href="/blog/${slug}/"`]) : []),
    ...(sites ?? []).map(({ sub }) => [`the site ${sub}`, `<a href="https://${sub}.lightor.app"`]),
  ];
};

const pages = [];
for (const id of PAGE_IDS) {
  for (const lang of LANGS) {
    const data = pageData(id, lang);
    const body = await render(data);
    const page = `the ${lang} ${id} page`;
    for (const [what, html] of needs(data)) if (!body.includes(html)) fail(`${page} does not show ${what}`);
    if (body.split('<h1').length !== 2) fail(`${page} has no single h1`);
    const main = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
    const words = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
    if (words < 1000) fail(`${page} has only ${words} characters of text`);
    let html = shell
      .replace(MARKS.html, () => `<html lang="${lang}" dir="${isRtl(lang) ? 'rtl' : 'ltr'}">`)
      .replace(MARKS.head, () => headOf(data))
      .replace(MARKS.app, () => body)
      // Beside the page, for the browser to take it over (src/pages/data.ts).
      .replace(MARKS.data, () => `<script id="${DATA_ID}" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
    // Old links to the English part the support page had open the English page.
    if (id === 'help' && lang === DEFAULT_LANG) html = html.replace('<head>', () => `<head>\n    ${ENGLISH_REDIRECT}`);
    if (DASHES.test(html)) fail(`${page} contains an em-dash (LT-350)`);
    // A page's address is its place in dist: /en/support/ is a folder's index.html.
    const rel = URL_OF[id](lang).slice(1).replace(/\/$/, '/index.html');
    pages.push([rel, keepMail(html), words]);
  }
}
for (const [rel, html, words] of pages) {
  mkdirSync(dirname(join(DIST, rel)), { recursive: true });
  writeFileSync(join(DIST, rel), html);
  console.log(`  ${rel.padEnd(24)} ${words} characters drawn`);
}
// The empty shell is no page of the site.
rmSync(SHELL);
