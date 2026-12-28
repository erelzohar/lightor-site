/**
 * LT-944: the pricing page drawn into HTML, one page per language, so a
 * reader that runs no script (most AI tools) gets every price, limit and
 * answer. Runs inside `npm run build` right after the home's
 * (scripts/prerender-home.mjs), on the shell Vite built from pricing.html and
 * the server-side build of src/pricing/entry-server.ts in dist-ssr-pricing/.
 * Writes dist/pricing.html (Hebrew, the address it always had) and
 * dist/<lang>/pricing/index.html. Fails, and writes nothing, when a page came
 * out without something a reader needs.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { keepMail } from './keep-mail.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SHELL = join(DIST, 'pricing.html');
const ENTRY = join(ROOT, 'dist-ssr-pricing', 'entry-server.js');
const MARKS = { html: /<html lang="[^"]*" dir="[^"]*">/, head: '<!--lt-pricing-head-->', app: '<!--lt-pricing-app-->', data: '<!--lt-pricing-data-->' };
const DASHES = /[\u2014\u2015]/; // em-dash, horizontal bar: never in what a reader sees
/** As React writes text into HTML. */
const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');

const fail = (message) => {
  console.error(`✗ pricing: ${message}`);
  process.exit(1);
};

if (!existsSync(ENTRY)) fail('dist-ssr-pricing/entry-server.js is missing - run `npm run build`.');
if (!existsSync(SHELL)) fail('dist/pricing.html is missing - run `npm run build` (vite first).');
const shell = readFileSync(SHELL, 'utf8');
for (const mark of Object.values(MARKS)) if (shell.split(mark).length !== 2) fail(`dist/pricing.html has no single ${mark} (drawn already? run \`npm run build\`).`);

const { render, pricingData, pricingHead, pricingUrl, registerUrl, accountUrl, agentPrice, cardPrice, isRtl, priceText, DATA_ID, DEFAULT_LANG, ENGLISH_REDIRECT, LANGS, PLAN_IDS } = await import(pathToFileURL(ENTRY).href);

/** What the page must show, as [what it is, how React writes it]. */
const needs = ({ lang, text, plans }) => [
  ['its navbar', '<nav'],
  ['its main content', 'id="main-content"'],
  ...PLAN_IDS.flatMap((id) => {
    const { month, year } = cardPrice(id, plans, lang);
    return [
      [`the monthly price of ${id}`, `<b>${esc(month)}</b>`],
      ...(id === 'free' ? [] : [[`the yearly price of ${id}`, `<b>${esc(year)}</b>`]]),
      [`the button of ${id}`, `<a href="${registerUrl(lang)}" class="pr-button">${esc(text.plans[id].button)}</a>`],
    ];
  }),
  ['the account link', `<a href="${accountUrl(lang)}">`],
  ...text.addons.flatMap(({ id, price, note }) => [
    // The WhatsApp agent has no price in words: its band shows the one of the country the page is drawn for.
    [`the price of ${id}`, price ? esc(price) : `<b><bdi>${esc(priceText(agentPrice(plans), lang))}</bdi> `],
    [`the note under the price of ${id}`, `>${esc(note)}</p>`],
  ]),
  ...text.faq.items.flatMap(({ q, a }) => [q, ...a].map((words) => [`"${words.slice(0, 40)}"`, `>${esc(words)}<`])),
];

const pages = [];
for (const lang of LANGS) {
  const data = pricingData(lang);
  const body = await render(data);
  for (const [what, html] of needs(data)) if (!body.includes(html)) fail(`the ${lang} page does not show ${what}`);
  if (body.split('<h1').length !== 2) fail(`the ${lang} page has no single h1`);
  const words = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  if (words < 6000) fail(`the ${lang} page has only ${words} characters of text`);
  let html = shell
    .replace(MARKS.html, () => `<html lang="${lang}" dir="${isRtl(lang) ? 'rtl' : 'ltr'}">`)
    .replace(MARKS.head, () => pricingHead(data))
    .replace(MARKS.app, () => body)
    // Beside the page, for the browser to take it over (src/pricing/data.ts).
    .replace(MARKS.data, () => `<script id="${DATA_ID}" type="application/json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  if (lang === DEFAULT_LANG) html = html.replace('<head>', () => `<head>\n    ${ENGLISH_REDIRECT}`);
  if (DASHES.test(html)) fail(`the ${lang} page contains an em-dash (LT-350)`);
  const unfilled = html.match(/\{[a-z]+\.[A-Za-z]+\}/);
  if (unfilled) fail(`the ${lang} page prints ${unfilled[0]} and not a price`);
  // The page's own address is its place in dist: /en/pricing/ is a folder's index.html.
  const rel = pricingUrl(lang).slice(1).replace(/\/$/, '/index.html');
  pages.push([rel, keepMail(html), words]);
}
for (const [rel, html, words] of pages) {
  mkdirSync(dirname(join(DIST, rel)), { recursive: true });
  writeFileSync(join(DIST, rel), html);
  console.log(`  ${rel.padEnd(24)} ${words} characters drawn`);
}
