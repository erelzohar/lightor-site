/**
 * LT-1012: the inner pages drawn into HTML, like the pricing page
 * (prerender-pricing.mjs): a reader that runs no script gets every word. Runs
 * inside `npm run build` right after it, on the shell Vite built from
 * page.html and the server-side build of src/pages/entry-server.ts in
 * dist-ssr-pages/. Writes, one page per language:
 *   - "Help and contact", "About us" and the WhatsApp agent's (LT-1020):
 *     dist/support.html (Hebrew, the address the support page always had),
 *     dist/<lang>/support/index.html, dist/[<lang>/]about/index.html,
 *     dist/[<lang>/]whatsapp-agent/index.html;
 *   - the documents (terms, privacy), with the words of public/<name>.html:
 *     dist/<name>.html, over the copy Vite made of that file, and
 *     dist/<lang>/<name>/index.html;
 * and dist/404.html, one file with the page for an address we do not have in
 * all six. Takes the shell out of dist/. Fails, and writes nothing, when a page
 * came out without something a reader needs.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { keepMail } from './keep-mail.mjs';
import { plainNames } from './plain-names.mjs';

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

const site = await import(pathToFileURL(ENTRY).href);
const { render, isRtl, englishRedirect, legalUrl, DATA_ID, DEFAULT_LANG, DOCUMENTS, LANGS } = site;
const dirOf = (lang) => (isRtl(lang) ? 'rtl' : 'ltr');

const pages = [];

/** What every page must show, as [what it is, how React writes it]. */
const FRAME = [
  ['its navbar', '<nav'],
  ['its main content', 'id="main-content"'],
  ['its footer', '<footer class="lt-foot '],
  ['our address', '<a href="mailto:support@lightor.app"'],
];

/** The page's body, once it is known to show all it must (`needs`) and to have at least so many characters of text (`least`). */
const draw = async (page, { data, words, needs, least }) => {
  const body = await render(data, words);
  const drawn = plainNames(body);
  for (const [what, html] of [...FRAME, ...needs]) if (!drawn.includes(html)) fail(`${page} does not show ${what}`);
  if (body.split('<h1').length !== 2) fail(`${page} has no single h1`);
  const main = body.slice(body.indexOf('<main'), body.indexOf('</main>'));
  const count = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  if (count < least) fail(`${page} has only ${count} characters of text`);
  return { body, count };
};

/** A page's words beside it, for the browser to take it over (src/pages/data.ts). */
const beside = (data) => `<script id="${DATA_ID}" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/**
 * The page in the shell, to be written at `path`: a page's address is its place
 * in dist, /en/support/ a folder's index.html. `english`: the English page that
 * old links to the English part of this one open (pageHead.ts, englishRedirect).
 */
const add = (page, { path, lang, head, english, body, after, count }) => {
  const html = shell
    .replace(MARKS.html, () => `<html lang="${lang}" dir="${dirOf(lang)}">`)
    .replace('<head>', () => (english ? `<head>\n    ${englishRedirect(english)}` : '<head>'))
    .replace(MARKS.head, () => head)
    .replace(MARKS.app, () => body)
    .replace(MARKS.data, () => after);
  if (DASHES.test(html)) fail(`${page} contains an em-dash (LT-350)`);
  pages.push([path.slice(1).replace(/\/$/, '/index.html'), keepMail(html), count]);
};

/* ---------- "Help and contact", "About us" and the WhatsApp agent ---------- */

/** Not words of the page: an answer's links by name, the language of a customer's message, and what only a Canadian is told, in the browser. */
const NOT_WORDS = new Set(['links', 'lang', 'cad']);
/** Every text in a part of a page's words. */
const wordsOf = (part) => (typeof part === 'string' ? [part] : Object.entries(part).flatMap(([key, value]) => (NOT_WORDS.has(key) ? [] : wordsOf(value))));

/** What the agent's page has beside its words: the price of the country it is drawn for, the times the agent offers and the one picked, and where its two links lead. */
const agentNeeds = ({ lang, text, plans }) => [
  ['the price', `<b class="lt-amount">${esc(site.priceText(site.agentPrice(plans), lang))}</b>`],
  ...text.chat.times.map((time) => [`the time ${time}`, `<span>${esc(time)}</span>`]),
  ['the time picked', `<p class="ag-customer">${esc(text.chat.times[1])}</p>`],
  ['the way to a site', `href="${esc(site.registerUrl(lang))}" class="ag-go">${esc(text.start)}</a>`],
  ['the way to add the agent', `<a href="${esc(site.agentAddUrl(lang))}" class="ag-have">${esc(text.have)}</a>`],
];

/** Every word the page has (`seo` is for search engines), its guides and sites, and what the agent's page has beside. */
const needsOf = (data) => {
  const { text: { seo: _seo, ...text }, guides, sites } = data;
  // An answer names its photo guide in every language; the link is on the page that has the guides.
  const linked = (text.faq?.items ?? []).flatMap(({ links = [] }) => links).filter((key) => guides || !key.startsWith('guide'));
  const words = [...wordsOf(text), ...linked.map((key) => text.links[key]), ...(guides ? [guides.title, guides.more] : [])];
  return [
    ...words.map((said) => [`"${said.slice(0, 40)}"`, `>${esc(said)}<`]),
    ...(guides ? [...guides.cards, ...guides.links].map(({ name, slug }) => [`the guide "${name}"`, `<a href="/blog/${slug}/"`]) : []),
    ...(sites ?? []).map(({ sub }) => [`the site ${sub}`, `<a href="https://${sub}.lightor.app"`]),
    ...(data.page === 'agent' ? agentNeeds(data) : []),
  ];
};

for (const id of site.PAGE_IDS) {
  for (const lang of LANGS) {
    const page = `the ${lang} ${id} page`;
    const data = site.pageData(id, lang);
    const { body, count } = await draw(page, { data, needs: needsOf(data), least: 1000 });
    // The Hebrew support page had an English part of its own.
    const english = id === 'help' && lang === DEFAULT_LANG ? site.URL_OF.help('en') : undefined;
    add(page, { path: site.URL_OF[id](lang), lang, head: site.headOf(data), english, body, after: beside(data), count });
  }
}

/* ---------- the documents ---------- */

for (const name of DOCUMENTS) {
  const source = site.readDocument(readFileSync(join(ROOT, 'public', `${name}.html`), 'utf8'));
  for (const lang of LANGS) {
    const page = `the ${lang} ${name} document`;
    const { data, words } = site.documentPage(name, lang, source);
    const needs = [
      ['its name', `<span>${esc(data.title)}</span></h1>`],
      ['its date', `>${esc(data.updated)}</p>`],
      ...Object.entries(words).map(([of, html]) => [`its text (${of})`, `>${html}</div>`]),
    ];
    const { body, count } = await draw(page, { data, words, needs, least: 1000 });
    const english = lang === DEFAULT_LANG ? legalUrl(name, 'en') : undefined;
    add(page, { path: legalUrl(name, lang), lang, head: site.documentHead(data, source), english, body, after: beside(data), count });
  }
}

/* ---------- the page for an address we do not have (src/pages/missing.ts) ---------- */

const drawings = [];
for (const lang of LANGS) {
  const data = site.missingData(lang);
  const { h1, lead, home } = data.text;
  const { body, count } = await draw(`the ${lang} 404 page`, { data, needs: [h1, lead, home].map((said) => [`"${said}"`, `>${esc(said)}<`]), least: 60 });
  drawings.push({ lang, data, body, count });
}
const inPlace = drawings.find(({ lang }) => lang === DEFAULT_LANG);
const waiting = drawings
  .filter((drawing) => drawing !== inPlace)
  .map(({ lang, data, body }) => `<template lang="${lang}" dir="${dirOf(lang)}" title="${esc(site.missingTitle(lang))}"><div id="root">${body}</div>${beside(data)}</template>`);
add('the 404 page', {
  path: '/404.html',
  lang: DEFAULT_LANG,
  head: site.MISSING_HEAD,
  body: inPlace.body,
  after: [beside(inPlace.data), ...waiting, site.SWAP].join('\n    '),
  count: inPlace.count,
});

for (const [rel, html, count] of pages) {
  mkdirSync(dirname(join(DIST, rel)), { recursive: true });
  writeFileSync(join(DIST, rel), html);
  console.log(`  ${rel.padEnd(32)} ${count} characters drawn`);
}
// The empty shell is no page of the site.
rmSync(SHELL);
