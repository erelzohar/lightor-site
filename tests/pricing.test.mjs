import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { plainNames } from '../scripts/plain-names.mjs';
import Navbar from '../src/components/Navbar.tsx';
import i18n from '../src/i18n/index.ts';
import { LANGS } from '../src/i18n/languages.ts';
import { SUPPORT_MAIL, accountUrl, agentUrl, pricingUrl, registerUrl } from '../src/lib/crossLinks.ts';
import { STORAGE_KEY, loadPrices, readPrices } from '../src/lib/localPrices.ts';
import { priceWait } from '../src/lib/priceWait.ts';
import { render as drawPage } from '../src/pricing/entry-server.ts';
import { ENGLISH_REDIRECT, TEXTS, alternates, pricingData, pricingHead } from '../src/pricing/page.ts';
import { PRICES, agentPrice, cardPrice, fillText, plain, priceText } from '../src/pricing/prices.ts';
import { FIRST_QUESTIONS, PAID_PLAN_IDS, PLAN_IDS } from '../src/pricing/types.ts';

/** The page as React draws it, with the plans' names back in their texts (tests/whole.test.mjs has their spans). */
const render = async (data) => plainNames(await drawPage(data));

/**
 * LT-944: the pricing page in six languages. The amounts here are written by
 * hand and not taken from src/pricing/prices.ts: a price that changes there
 * by mistake fails here. The dist/ checks run after `npm run build`.
 */

/** Prices as the cards print them: free, then Lightor+, Lightor Pro and Lightor Max (LT-886), each by the month and by the year. */
const NB = '\u00a0';
const SHEKELS = {
  he: ['₪0', '₪89', '₪890', '₪119', '₪1,190', '₪209', '₪2,090'],
  en: ['₪0', '₪89', '₪890', '₪119', '₪1,190', '₪209', '₪2,090'],
  ar: [`0${NB}₪`, `89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1,190${NB}₪`, `209${NB}₪`, `2,090${NB}₪`],
  fr: [`0${NB}₪`, `89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1${NB}190${NB}₪`, `209${NB}₪`, `2${NB}090${NB}₪`],
  es: [`0${NB}₪`, `89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1.190${NB}₪`, `209${NB}₪`, `2.090${NB}₪`],
  ru: [`0${NB}₪`, `89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1${NB}190${NB}₪`, `209${NB}₪`, `2${NB}090${NB}₪`],
};
const DOLLARS = ['$0', '$29', '$290', '$49', '$490', '$89', '$890'];
const CANADIAN = ['$0', '$39', '$389', '$52', '$519', '$92', '$919'];
/** The WhatsApp agent's month in shekels, as each language writes it; in dollars it is the same in all of them. */
const AGENT = { he: '₪64.90', en: '₪64.90', ar: `64.90${NB}₪`, fr: `64,90${NB}₪`, es: `64,90${NB}₪`, ru: `64,90${NB}₪` };
/** What each page is drawn with: shekels, or US dollars. */
const DRAWN = { he: SHEKELS.he, ar: SHEKELS.ar, ru: SHEKELS.ru, en: DOLLARS, fr: DOLLARS, es: DOLLARS };
/** The free plan's name; the paid ones are called the same in every language. */
const FREE = { en: 'Free', he: 'חינם', ar: 'مجاني', fr: 'Gratuit', es: 'Gratis', ru: 'Бесплатный' };

/** The API's answer for a country (lightor-back GET /api/paddle/prices). */
const answered = (country, currency, local, [plusMonth, plusYear, proMonth, proYear, maxMonth, maxYear, extra, floor]) => {
  const money = (amount) => ({ amount, currency });
  return {
    country,
    pricedAs: country,
    local,
    plans: {
      plus: { month: money(plusMonth), year: money(plusYear) },
      pro: { month: money(proMonth), year: money(proYear) },
      max: { month: money(maxMonth), year: money(maxYear) },
    },
    extraBooking: money(extra),
    extraBookingFloor: money(floor),
    included: 500,
    plusIncluded: 200,
    maxIncluded: 800,
  };
};
const ISRAEL = answered('IL', 'ILS', false, [8900, 89000, 11900, 119000, 20900, 209000, 35, 1000]);
const US = answered('US', 'USD', true, [2900, 29000, 4900, 49000, 8900, 89000, 17, 300]);
const CANADA = answered('CA', 'CAD', true, [3900, 38900, 5200, 51900, 9200, 91900, 15, 440]);
/** LT-886: the answer while Lightor Max is not on sale in this currency: no `plans.max`, no `maxIncluded`. */
const withoutMax = ({ maxIncluded: _maxIncluded, ...data }) => ({ ...data, plans: { plus: data.plans.plus, pro: data.plans.pro } });

/** Every text of a value: a text by itself, or all those inside a list or an object. */
const wordsOf = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(wordsOf) : []);

/** HTML as a reader sees it: no tags, entities as characters, no invisible isolating marks. */
const decode = (html) => html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const shown = (html) => plain(decode(html.replace(/<[^>]+>/g, '')));

/** The drawn plan cards: the name, the sizes, the prices, the button and all the words of each. */
const cardsOf = (html) =>
  [...html.matchAll(/<section class="pr-card [^>]*>([\s\S]*?)<\/section>/g)].map(([, card]) => ({
    html: card,
    name: shown(card.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)[1]),
    sizes: [...card.matchAll(/<span class="pr-count">([^<]*)</g)].map(([, count]) => count),
    prices: [...card.matchAll(/<b\b[^>]*>([^<]*)<\/b>/g)].map(([, price]) => price),
    href: card.match(/<a href="([^"]+)" class="pr-button">/)?.[1],
    words: shown(card.replace(/></g, '> <')),
  }));
const pricesOf = (html) => cardsOf(html).flatMap(({ prices }) => prices);
const withoutCards = (html) => html.replace(/<section class="pr-card [\s\S]*?<\/section>/g, '');
/** The band of an extra: 'payments' or 'whatsapp'. */
const bandOf = (html, id) => html.match(new RegExp(`<section class="pr-band pr-band-${id}"[\\s\\S]*?</section>`))[0];
/** The line that says which dollars the prices are in, as often as it is on the page. */
const DOLLARS_LINE = /<p class="pr-dollars">([^<]*)<\/p>/g;
const dollarsOf = (html) => [...html.matchAll(DOLLARS_LINE)].map(([, words]) => decode(words));
/** The questions with their answers, as they are drawn. The plans, the table's groups and "8 more questions" are <details> too, and are not among them. */
const questionsOf = (html) =>
  [...html.matchAll(/<details class="group [^>]*>([\s\S]*?)<\/details>/g)].map(([, card]) => ({
    name: shown(card.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)[1]),
    // The answer's paragraphs, not the line of links after them.
    text: [...card.matchAll(/<p class="(?:mt-3 )?leading-relaxed">([\s\S]*?)<\/p>/g)].map(([, paragraph]) => shown(paragraph)).join(' '),
  }));
/** Words without the space that keeps "Lightor Max" on one line (`keepNames`): the page's own, never the head's. */
const loose = (words) => words.replace(/Lightor\u00a0(?=Max|Pro)/g, 'Lightor ');

/* ---------- the words ---------- */

test('the six languages have the same plans, extras, table and number of questions', () => {
  // Words become "text", and ✓, - and every name stay as they are.
  const shape = (value) => {
    if (typeof value === 'string') return 'text';
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]));
    return value;
  };
  // The page about payments is in Hebrew only, and so are the words of the link to it.
  const comparable = ({ addons: { title, items: [agent, { link: _link, ...payments }] }, ...text }) => shape({ ...text, addons: { title, items: [agent, payments] } });
  for (const lang of LANGS) {
    const { plans, addons, table, faq } = TEXTS[lang];
    assert.deepEqual(comparable(TEXTS[lang]), comparable(TEXTS.en), lang);
    assert.deepEqual(addons.items.map(({ id, link }) => [id, Boolean(link)]), [['whatsapp', true], ['payments', lang === 'he']], `${lang}: the extras' links`);
    assert.deepEqual(Object.keys(plans), [...PLAN_IDS], `${lang}: a card for every plan`);
    for (const { rows } of table.groups) for (const { label, cells } of rows) assert.deepEqual(Object.keys(cells), [...PLAN_IDS], `${lang}, "${label}": a cell for every plan`);
    assert.deepEqual(faq.items.map(({ links }) => links), TEXTS.en.faq.items.map(({ links }) => links), `${lang}: the answers' links`);
    assert.equal(new Set(faq.items.map(({ q }) => q)).size, faq.items.length, `${lang}: no question twice`);
  }
});

test('every price name in a text is filled, and no text has a long dash or three dots in one', () => {
  for (const lang of LANGS) {
    for (const words of wordsOf(pricingData(lang).text)) {
      assert.doesNotMatch(words, /[{}]/, lang);
      assert.doesNotMatch(words, /[\u2014\u2015\u2026]/, `${lang}: ${words}`);
      assert.ok(words.trim(), `${lang}: an empty text`);
    }
  }
  assert.throws(() => fillText('{us.nothing} a month', 'en'), /no price is called \{us\.nothing\}/);
});

test('LT-1020: the short words agree with the long ones: how much a plan has, and how many questions wait', () => {
  for (const lang of LANGS) {
    const { h1, plans, table, faq } = TEXTS[lang];
    // Beside a plan's name, and again in the table: bookings a month and products.
    const [bookings, products] = [table.groups[0].rows[0], table.groups[1].rows[1]];
    for (const id of PLAN_IDS) assert.deepEqual(plans[id].sizes.map(({ count }) => count), [bookings.cells[id], products.cells[id]], `${lang}, ${id}`);
    assert.deepEqual(faq.more.match(/\d+/g), [String(faq.items.length - FIRST_QUESTIONS)], `${lang}: "${faq.more}"`);
    // Its two parts stand on two lines: no comma where the first one ends.
    assert.match(h1[0], /[\p{L}\p{N}]$/u, `${lang}: "${h1[0]}"`);
  }
});

test('the title fits a search result, and so does the description', () => {
  for (const lang of LANGS) {
    const { title, description } = pricingData(lang).text.seo;
    assert.ok(plain(title).length <= 60, `${lang}: a title of ${plain(title).length}`);
    assert.ok(plain(description).length >= 70 && plain(description).length <= 170, `${lang}: a description of ${plain(description).length}`);
    assert.match(plain(title), /Lightor/, lang);
  }
});

/* ---------- the amounts ---------- */

test('the amounts are the ones sold: Israel, the United States and Canada', () => {
  const amounts = ({ plans, ...rest }) => [...PAID_PLAN_IDS.flatMap((id) => [plans[id].month, plans[id].year]).map(({ amount }) => amount), ...Object.values(rest)];
  assert.deepEqual(amounts(PRICES.il), [8900, 89000, 11900, 119000, 20900, 209000, 35, 1000, 6490, 3900, 14900]);
  assert.deepEqual(amounts(PRICES.us), [2900, 29000, 4900, 49000, 8900, 89000, 17, 300, 2090]);
  assert.deepEqual(amounts(PRICES.ca), [3900, 38900, 5200, 51900, 9200, 91900, 15, 440, 2860]);
  // The page's own prices are the API's: a card does not change when the answer for the same country comes.
  for (const [prices, api] of [[PRICES.il, ISRAEL], [PRICES.us, US], [PRICES.ca, CANADA]]) assert.deepEqual(prices.plans, readPrices(api).plans);
});

test('each language writes a price its own way, and dollars as "$29" in all of them', () => {
  const ils = (amount, lang) => priceText({ amount, currency: 'ILS' }, lang);
  for (const lang of LANGS) {
    assert.deepEqual([0, 8900, 89000, 11900, 119000, 20900, 209000].map((amount) => ils(amount, lang)), SHEKELS[lang], lang);
    for (const currency of ['USD', 'CAD']) {
      assert.deepEqual([0, 2900, 119000, 17, 300, 440].map((amount) => priceText({ amount, currency }, lang)), ['$0', '$29', '$1,190', '$0.17', '$3', '$4.40'], `${lang}, ${currency}`);
    }
  }
  assert.deepEqual(LANGS.map((lang) => [lang, ils(35, lang)]), [
    ['en', '₪0.35'],
    ['he', '₪0.35'],
    ['ar', `0.35${NB}₪`],
    ['fr', `0,35${NB}₪`],
    ['es', `0,35${NB}₪`],
    ['ru', `0,35${NB}₪`],
  ]);
});

test('the answers name the prices of all three countries, the extra bookings, the payments and the WhatsApp agent', () => {
  for (const lang of LANGS) {
    const { text } = pricingData(lang);
    const answers = plain(wordsOf(text.faq).join('\n'));
    const ils = (amount) => priceText({ amount, currency: 'ILS' }, lang);
    const [, ...israel] = SHEKELS[lang];
    const [, ...us] = DOLLARS;
    // Canada's stand as numbers: the sentence says "Canadian dollars".
    const canada = ['39', '389', '52', '519', '92', '919', '15', ...(['fr', 'es', 'ru'].includes(lang) ? ['4,40', '28,60'] : ['4.40', '28.60'])];
    for (const price of [...israel, ...us, ...canada, ils(35), '17', ils(1000), '$3', ils(3900), ils(14900), AGENT[lang], '$20.90']) {
      assert.ok(answers.includes(price), `${lang}: no ${price} in the answers`);
    }
    const [agent, payments] = text.addons.items;
    assert.ok(payments.price.includes(ils(3900)), `${lang}: ₪39 a month in the band`);
    assert.ok(payments.note.includes(ils(14900)), `${lang}: ₪149 once in the band`);
    // Sold in three countries: the band takes its price from the visitor's own.
    assert.equal(agent.price, undefined, lang);
    assert.match(loose(agent.note), /Lightor Max/, `${lang}: the plan that includes it`);
  }
});

/* ---------- the drawn page ---------- */

test('the drawn page of each language: one heading, every price, the buttons and the links', async () => {
  for (const lang of LANGS) {
    const data = pricingData(lang);
    const { text } = data;
    const html = await render(data);
    assert.equal(html.match(/<h1\b/g).length, 1, lang);
    assert.equal(shown(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]), plain(text.h1.join(' ')), lang);

    // Month and year are both in the page; the free plan has one price.
    assert.deepEqual(pricesOf(html), DRAWN[lang], lang);
    const cards = cardsOf(html);
    assert.equal(cards.length, 4, lang);
    assert.deepEqual(cards.map(({ name }) => name), [FREE[lang], 'Lightor+', 'Lightor Pro', 'Lightor Max'], lang);
    for (const { href } of cards) assert.equal(href, registerUrl(lang), lang);
    assert.deepEqual(cards.map(({ sizes }) => sizes), PLAN_IDS.map((id) => text.plans[id].sizes.map(({ count }) => count)), `${lang}: how much of it, on each card`);
    assert.deepEqual(dollarsOf(html), [], `${lang}: no line about Canadian dollars`);
    assert.equal(html.split(`<a href="${registerUrl(lang)}" class="pr-button">`).length - 1, PLAN_IDS.length + 1, `${lang}: a button for each plan and one at the end`);
    assert.ok(html.includes(`<a href="${accountUrl(lang)}">`), `${lang}: the account link`);

    // The switch is two radio buttons with their labels, the month chosen.
    assert.deepEqual([...html.matchAll(/<input type="radio"[^>]*>/g)].map(([input]) => [input.match(/ id="([^"]+)"/)[1], / checked=""/.test(input)]), [['pr-month', true], ['pr-year', false]], lang);
    for (const id of ['pr-month', 'pr-year']) assert.ok(html.includes(`<label for="${id}">`), `${lang}: ${id}`);

    // The setup fee, and the plan that includes the agent, are said as clearly as the monthly price: a paragraph of their own.
    for (const { id, note } of text.addons.items) assert.ok(decode(bandOf(html, id)).includes(`>${note}</p>`), `${lang}: ${note}`);
    assert.ok(shown(bandOf(html, 'whatsapp')).includes(`${priceText(agentPrice(data.plans), lang)} ${text.per.month}`), `${lang}: the agent's month`);

    // Every text is on the page; the title is in its head, and "Canadian dollars" is for a visitor from there.
    const page = shown(html);
    const { h1, lead, calm, billing, per, plans, account, addons, table, faq, end, operator } = text;
    const questions = faq.items.map(({ q, a }) => [q, a]);
    const extras = [addons.title, addons.items.map(({ id, ...words }) => words)];
    for (const words of wordsOf([h1, lead, calm, billing, per, plans, account, extras, table, faq.title, questions, faq.more, faq.ask, faq.answer, end, operator])) {
      assert.ok(page.includes(plain(words)), `${lang}: "${words}" is not on the page`);
    }
    // LT-1020: each sentence of the lead is a piece of its own, so a narrow screen ends the line between the two.
    assert.deepEqual([...html.match(/<p class="pr-lead">([\s\S]*?)<\/p>/)[1].matchAll(/<span>([\s\S]*?)<\/span>/g)].map(([, sentence]) => shown(sentence)), plain(lead).split(/(?<=\.) /), lang);
    // Our address closes the questions, between the words that lead to it and the ones that say when we answer.
    assert.equal(shown(html.match(/<p class="pr-write">([\s\S]*?)<\/p>/)[1]), plain(`${faq.ask}${SUPPORT_MAIL} ${faq.answer}`), lang);
  }
});

test('LT-1020: closed drawers keep the page short: only Lightor+ is open, and eight questions wait behind one line', async () => {
  for (const lang of LANGS) {
    const { text } = pricingData(lang);
    const html = await render(pricingData(lang));
    const main = html.slice(html.indexOf('id="main-content"'));
    const drawers = [...main.matchAll(/<details\b[^>]*>/g)].map(([tag]) => tag);
    assert.equal(drawers.length, PLAN_IDS.length + text.table.groups.length + 1 + text.faq.items.length, `${lang}: a drawer for each plan, group and question, and one for the questions that wait`);
    assert.equal(drawers.filter((tag) => tag.includes(' open=""')).length, 1, `${lang}: one is open`);
    assert.deepEqual(cardsOf(html).map((card) => / open=""/.test(card.html.match(/<details\b[^>]*>/)[0])), PLAN_IDS.map((id) => id === 'plus'), `${lang}: Lightor+'s`);

    const [first, rest] = main.split('<details class="pr-rest">');
    const asked = (part) => questionsOf(part).map(({ name }) => name);
    const questions = text.faq.items.map(({ q }) => plain(q));
    assert.deepEqual(asked(first), questions.slice(0, FIRST_QUESTIONS), lang);
    assert.deepEqual(asked(rest), questions.slice(FIRST_QUESTIONS), lang);
    // They are inside the drawer, and the line with our address is not.
    assert.ok(rest.lastIndexOf('<details class="group ') < rest.indexOf('<p class="pr-write">'), lang);
    assert.ok(rest.startsWith(`<summary>${text.faq.more}<`), `${lang}: ${text.faq.more}`);
  }
});

test('LT-1020: an amount that follows the country waits for its price, and no other does', async () => {
  for (const lang of LANGS) {
    const html = await render(pricingData(lang));
    const waits = '<b class="lt-amount">';
    const all = html.split(waits).length - 1;
    for (const { html: card } of cardsOf(html)) assert.equal(card.split(waits).length, card.split(/<b\b/).length, `${lang}: every price of a card`);
    assert.equal(all, pricesOf(html).length + 1, `${lang}: the cards' and the agent's`);
    assert.ok(bandOf(html, 'whatsapp').includes(waits), `${lang}: the agent's`);
    // Payments are sold in Israel only: their price is the same for everyone.
    assert.ok(bandOf(html, 'payments').includes('<p class="pr-band-price"><b>'), `${lang}: the payments'`);
    assert.equal(pricingHead(pricingData(lang)).split(priceWait(lang)).length, 2, `${lang}: the head has the line that covers them`);
  }
});

test('LT-1020: no line ends inside "Lightor Max", and the marks that see to it stay out of names, title and search data', () => {
  for (const lang of LANGS) {
    const { seo, plans, ...text } = pricingData(lang).text;
    const inCards = PLAN_IDS.map((id) => ({ ...plans[id], name: '' }));
    for (const words of wordsOf([text, inCards])) assert.doesNotMatch(words, /Lightor (?:Max|Pro)|rendez-vous/, `${lang}: ${words}`);
    for (const id of PLAN_IDS) assert.equal(plans[id].name, fillText(TEXTS[lang].plans[id].name, lang), `${lang}, ${id}`);
    assert.deepEqual(seo, fillText(TEXTS[lang].seo, lang), lang);
    assert.doesNotMatch(pricingHead(pricingData(lang)), /Lightor\u00a0(?:Max|Pro)|[\u2060\u2066\u2069]/, `${lang}: the head`);
  }
});

test('LT-886: the card of Lightor Max has no word about free days before its last line', async () => {
  // "60", or a day or something free in the page's language.
  const freeDays = {
    en: /60|\bfree\b|\bdays?\b/i,
    he: /60|חינם|חינמי|ניסיון|ימים|\sיום/,
    ar: /60|مجان|يوم|أيام|تجرب/,
    fr: /60|offert|gratuit|\bjours?\b|essai/i,
    es: /60|gratis|gratuit|\bdías?\b|prueba/i,
    ru: /60|бесплатн|\sдн|\sдень|пробн/i,
  };
  for (const lang of LANGS) {
    // The line under the button says that one signs up free and moves to Lightor Max from there (LT-1020).
    const html = (await render(pricingData(lang))).replace(/<p class="pr-next">[\s\S]*?<\/p>/g, '');
    const cards = new Map(cardsOf(html).map(({ name, words }) => [name, words]));
    assert.match(cards.get('Lightor+'), freeDays[lang], `${lang}: these words are found where they are`);
    assert.doesNotMatch(cards.get('Lightor Max'), freeDays[lang], lang);
    assert.equal(pricingData(lang).text.plans.max.tag, undefined, `${lang}: no yellow tag`);
  }
});

test("each group is a table of its own, a real one for a screen reader too: a name, heads, and words behind ✓ and -", async () => {
  for (const lang of LANGS) {
    const { text } = pricingData(lang);
    const drawers = [...(await render(pricingData(lang))).matchAll(/<details class="pr-drawer">([\s\S]*?)<\/details>/g)].map(([, drawer]) => drawer);
    assert.equal(drawers.length, 3, lang);
    assert.equal(drawers.length, text.table.groups.length, lang);
    text.table.groups.forEach(({ name, hint, rows }, at) => {
      const where = `${lang}, "${name}"`;
      const [summary, body] = drawers[at].split('</summary>');
      assert.equal(decode(summary.match(/<h3>([^<]*)<\/h3>/)[1]), name, where);
      assert.equal(decode(summary.match(/<span class="pr-hint">([^<]*)<\/span>/)[1]), hint, where);
      const tables = body.match(/<table[\s\S]*?<\/table>/g);
      assert.equal(tables.length, 1, where);
      const [table] = tables;
      const count = (part) => table.split(part).length - 1;
      const cells = rows.flatMap((row) => Object.values(row.cells));
      assert.equal(count('<caption'), 1, where);
      assert.equal(decode(table.match(/<caption class="sr-only">([^<]*)<\/caption>/)[1]), name, where);
      assert.equal(count('role="table"'), 1, where);
      assert.equal(count('role="rowgroup"'), 2, where);
      assert.equal(count('role="row"'), 1 + rows.length, where);
      assert.equal(count('role="columnheader" scope="col"'), PLAN_IDS.length + 1, where);
      assert.equal(count('role="rowheader" scope="row"'), rows.length, where);
      assert.equal(count('role="cell"'), rows.length * PLAN_IDS.length, where);
      // A row that is not clear by its name says more in its own head.
      const heads = [...table.matchAll(/<th role="rowheader" scope="row">([\s\S]*?)<\/th>/g)].map(([, head]) => head);
      assert.deepEqual(heads.map(shown), rows.map(({ label, why }) => plain(why ? `${label} ${why}` : label)), where);
      assert.deepEqual(heads.map((head) => head.includes('<span class="pr-why">')), rows.map(({ why }) => Boolean(why)), where);
      // The narrowest layout writes each value's plan from here.
      for (const id of PLAN_IDS) assert.equal(count(`data-plan="${text.plans[id].short ?? text.plans[id].name}"`), rows.length, `${where}, ${id}`);
      assert.equal(count(`<span class="sr-only">${text.table.yes}</span>`), cells.filter((cell) => cell === true).length, where);
      assert.equal(count(`<span class="sr-only">${text.table.no}</span>`), cells.filter((cell) => cell === false).length, where);
    });
  }
});

test('LT-1020: the WhatsApp agent, then the payments, then the table, on every page; the payments have a picture where they are sold', async () => {
  for (const lang of LANGS) {
    const html = await render(pricingData(lang));
    const order = ['pr-card', 'pr-band-whatsapp', 'pr-band-payments', 'pr-table'].map((name) => [name, html.search(new RegExp(`class="[^"]*\\b${name}\\b`))]);
    for (const [name, at] of order) assert.ok(at > 0, `${lang}: ${name}`);
    assert.deepEqual([...order].sort(([, a], [, b]) => a - b), order, lang);

    // Businesses in Israel only: a slim strip on a page drawn in dollars.
    const inIsrael = ['he', 'ar', 'ru'].includes(lang);
    const [agent, payments] = ['whatsapp', 'payments'].map((id) => bandOf(html, id));
    assert.equal(html.includes('pr-bands-abroad'), !inIsrael, lang);
    assert.equal(payments.split('<img').length - 1, inIsrael ? 2 : 0, `${lang}: two sites on phones`);
    assert.equal(payments.includes('pr-phones'), inIsrael, `${lang}: no empty place for them abroad`);
    assert.doesNotMatch(agent, /<img/, `${lang}: the agent's picture is its chat`);

    const links = (band) => [...band.matchAll(/<a href="([^"]+)"/g)].map(([, href]) => href);
    assert.deepEqual(links(agent), [agentUrl(lang)], lang);
    assert.deepEqual(links(payments), lang === 'he' ? ['/website-with-payments/'] : [], lang);
  }
});

test('LT-886: the WhatsApp agent is included in Lightor Max only, and its chat is a picture to a screen reader', async () => {
  for (const lang of LANGS) {
    const { text } = pricingData(lang);
    // The other row that names WhatsApp is the owner's alerts, a ✓ on Lightor+.
    const rows = text.table.groups.flatMap((group) => group.rows).filter(({ label, cells }) => /WhatsApp|וואטסאפ|واتساب/.test(label) && cells.plus !== true);
    assert.equal(rows.length, 1, `${lang}: one row about the agent`);
    const { free, plus, pro, max } = rows[0].cells;
    assert.deepEqual([typeof free, plus, pro, max], ['string', free, free, true], lang);
    assert.ok(text.plans.max.points.some((point) => /WhatsApp|וואטסאפ|واتساب/.test(point)), `${lang}: on the card of Lightor Max`);
    for (const id of ['free', 'plus', 'pro']) assert.ok(!text.plans[id].points.some((point) => /WhatsApp|וואטסאפ|واتساب/.test(point)), `${lang}: not on ${id}`);
    const band = bandOf(await render(pricingData(lang)), 'whatsapp');
    assert.match(band, /<div class="pr-chat" aria-hidden="true">/, lang);
    const { chat } = text.addons.items[0];
    assert.equal(chat.times.length, 3, lang);
    assert.ok(chat.booked.includes(chat.times[1]), `${lang}: booked at the time that was picked`);
  }
});

test('the bar links the pricing page from every page, and marks it on the page itself', async () => {
  for (const lang of LANGS) {
    const label = i18n.getFixedT(lang)('nav.pricing');
    const link = (html) => [...html.matchAll(/<a href="([^"]+)"([^>]*)>([^<]*)<\/a>/g)].filter(([, href, , words]) => href === pricingUrl(lang) && words === label);
    const onPage = link((await render(pricingData(lang))).match(/<nav[\s\S]*?<\/nav>/)[0]);
    assert.equal(onPage.length, 2, `${lang}: in the wide bar and in the phone's menu`);
    for (const [, , attributes] of onPage) assert.match(attributes, / aria-current="page"/, lang);
    const onHome = link(renderToString(createElement(Navbar, { darkMode: false, toggleDarkMode: () => {} })));
    assert.equal(onHome.length, 2, lang);
    for (const [, , attributes] of onHome) assert.doesNotMatch(attributes, /aria-current/, lang);
  }
});

test('a language picked on the pricing page opens the pricing page in it; anywhere else, its home', async () => {
  const languages = (html) => [...html.matchAll(/<a href="([^"]+)" hreflang="(\w+)" lang="\w+"/gi)].map(([, href, lang]) => [lang, href]);
  const twice = (urlOf) => [...LANGS, ...LANGS].map((lang) => [lang, urlOf(lang)]);
  for (const lang of LANGS) {
    const bar = (await render(pricingData(lang))).match(/<nav[\s\S]*?<\/nav>/)[0];
    assert.deepEqual(languages(bar), twice((l) => pricingUrl(l)), lang);
    const home = renderToString(createElement(Navbar, { darkMode: false, toggleDarkMode: () => {} }));
    assert.deepEqual(languages(home), twice((l) => (l === 'he' ? '/' : `/${l}/`)), lang);
  }
});

/* ---------- the head ---------- */

test('the addresses: Hebrew keeps its own, the others are under their folder', () => {
  assert.deepEqual(LANGS.map((lang) => pricingUrl(lang)), ['/en/pricing/', '/pricing.html', '/ar/pricing/', '/fr/pricing/', '/es/pricing/', '/ru/pricing/']);
  assert.equal(pricingUrl('en', 'https://lightor.app'), 'https://lightor.app/en/pricing/');
  assert.equal(accountUrl('fr'), 'https://dashboard.lightor.app/account?lang=fr');
});

/** [hreflang, href] of every version a head or a sitemap entry names. */
const alternatesOf = (text) => [...text.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([\w-]+)" href="([^"]+)" \/>/g)].map(([, lang, href]) => [lang, href]);

test('the six pages name each other, with English as x-default, in the head and in the sitemap', () => {
  const versions = alternates();
  assert.deepEqual(versions.map(([lang]) => lang), [...LANGS, 'x-default']);
  assert.equal(new Map(versions).get('x-default'), 'https://lightor.app/en/pricing/');
  assert.equal(new Map(versions).get('he'), 'https://lightor.app/pricing.html');
  const sitemap = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [entry.match(/<loc>([^<]+)</)[1], entry]);
  for (const lang of LANGS) {
    const url = pricingUrl(lang, 'https://lightor.app');
    const head = pricingHead(pricingData(lang));
    assert.deepEqual(alternatesOf(head), versions, `${lang}: the same list on every page`);
    assert.ok(head.includes(`<link rel="canonical" href="${url}" />`), lang);
    assert.equal(head.split('<title>').length, 2, lang);
    const entries = sitemap.filter(([loc]) => loc === url);
    assert.equal(entries.length, 1, `${lang}: once in the sitemap`);
    assert.deepEqual(alternatesOf(entries[0][1]).sort(), [...versions].sort(), `${lang}: the same list in the sitemap`);
  }
});

test('the structured data says, word for word, what the page shows', async () => {
  for (const lang of LANGS) {
    const data = pricingData(lang);
    const url = pricingUrl(lang, 'https://lightor.app');
    const [page, faq, crumbs, ...more] = [...pricingHead(data).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    assert.deepEqual([page['@type'], faq['@type'], crumbs['@type'], more.length], ['WebPage', 'FAQPage', 'BreadcrumbList', 0], lang);
    assert.deepEqual([page.url, page.inLanguage, faq.inLanguage], [url, lang, lang]);
    assert.equal(crumbs.itemListElement.at(-1).item, url);

    const drawn = questionsOf(await render(data)).map(({ name, text }) => ({ name: loose(name), text: loose(text) }));
    assert.deepEqual(faq.mainEntity.map(({ name, acceptedAnswer }) => ({ name, text: acceptedAnswer.text })), drawn, lang);
    assert.equal(drawn.length, data.text.faq.items.length, lang);
    assert.doesNotMatch(JSON.stringify([page, faq, crumbs]), /[\u2060\u2066\u2069]|Lightor\u00a0(?:Max|Pro)/, `${lang}: no invisible marks in search data`);
  }
});

test('an old link to the English part opens the English page, and keeps its query', () => {
  const code = ENGLISH_REDIRECT.match(/^<script>(.*)<\/script>$/)[1];
  const opened = (link) => {
    const { search, hash } = new URL(link, 'https://lightor.app');
    const pages = [];
    new Function('location', code)({ search, hash, replace: (url) => pages.push(url) });
    return pages;
  };
  assert.deepEqual(opened('/pricing.html#english'), ['/en/pricing/']);
  assert.deepEqual(opened('/pricing.html?utm_source=mail&utm_campaign=x#english'), ['/en/pricing/?utm_source=mail&utm_campaign=x']);
  for (const link of ['/pricing.html', '/pricing.html?utm_source=mail', '/pricing.html#main-content', '/pricing.html#english-2']) assert.deepEqual(opened(link), [], link);
});

const fileOf = (lang) => (lang === 'he' ? 'dist/pricing.html' : `dist/${lang}/pricing/index.html`);
const skip = !LANGS.every((lang) => existsSync(fileOf(lang))) && 'no dist/: run `npm run build` first';

test('the built pages: each in its language, with its data, and the old link followed from the Hebrew one only', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(fileOf(lang), 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}" dir="${['he', 'ar'].includes(lang) ? 'rtl' : 'ltr'}">`));
    assert.equal(/<head>\s*<script>if\(location\.hash===/.test(html), lang === 'he', `${lang}: the redirect, first in the head`);
    assert.deepEqual(pricesOf(html), DRAWN[lang], lang);
    assert.deepEqual(alternatesOf(html), alternates(), lang);
    assert.deepEqual(JSON.parse(html.match(/<script id="lt-pricing-data" type="application\/json">([\s\S]*?)<\/script>/)[1]), JSON.parse(JSON.stringify(pricingData(lang))), lang);
    assert.doesNotMatch(html, /<!--lt-pricing/, lang);
    assert.ok(html.slice(0, html.indexOf('</head>')).includes(priceWait(lang)), `${lang}: the amounts are covered before anything is drawn`);
  }
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const lang of LANGS) assert.equal(sitemap.split(`<loc>${pricingUrl(lang, 'https://lightor.app')}</loc>`).length, 2, `${lang}: once in the built sitemap`);
});

/* ---------- the visitor's country ---------- */

const answer = (data) => async () => ({ ok: true, json: async () => ({ success: true, data }) });
const memory = (kept = {}) => ({ kept, getItem: (key) => kept[key] ?? null, setItem: (key, value) => void (kept[key] = value) });

test("the API's answer is read whole or not at all, Israel's included", () => {
  assert.deepEqual(readPrices(ISRAEL), { local: false, plans: ISRAEL.plans, extraBooking: ISRAEL.extraBooking, extraBookingFloor: ISRAEL.extraBookingFloor });
  assert.equal(readPrices(US).local, true);
  assert.equal(readPrices(CANADA).plans.pro.year.amount, 51900);
  assert.equal(readPrices(CANADA).plans.max.year.amount, 91900);
  const { extraBookingFloor, ...noFloor } = US;
  assert.deepEqual(readPrices(noFloor).plans, US.plans, 'an older API sends no floor');
  const { local, ...noLocal } = US;
  for (const [what, broken] of [
    ['nothing', null],
    ['a text', 'prices'],
    ['no plans', { ...US, plans: null }],
    ['no "local"', noLocal],
    ['a plan missing', { ...US, plans: { plus: US.plans.plus } }],
    ['a year missing', { ...US, plans: { ...US.plans, pro: { month: US.plans.pro.month } } }],
    ['an amount that is no number', { ...US, plans: { ...US.plans, pro: { ...US.plans.pro, year: { amount: '49000', currency: 'USD' } } } }],
    ['two currencies', { ...US, plans: { ...US.plans, pro: CANADA.plans.pro } }],
    ['no Lightor Max yet', withoutMax(US)],
    ['one price of Lightor Max missing', { ...US, plans: { ...US.plans, max: { month: US.plans.max.month } } }],
    ['Lightor Max in another currency', { ...US, plans: { ...US.plans, max: ISRAEL.plans.max } }],
  ]) assert.equal(readPrices(broken), null, what);
});

test('the answer is asked for once a visit, and no answer leaves the page as it was drawn', async () => {
  for (const data of [ISRAEL, US, CANADA]) {
    const storage = memory();
    const found = await loadPrices({ fetch: answer(data), storage });
    assert.deepEqual(found, readPrices(data), data.country);
    const again = await loadPrices({ fetch: () => assert.fail('must not ask'), storage });
    assert.deepEqual(again, found, `${data.country}: kept for the next page`);
  }
  for (const [what, fetch] of [
    ['no plans', answer({ ...US, plans: null })],
    ['an error page', async () => ({ ok: false, json: async () => ({}) })],
    ['not JSON', async () => ({ ok: true, json: async () => JSON.parse('<html>') })],
    ['no network', async () => Promise.reject(new TypeError('Failed to fetch'))],
  ]) {
    const storage = memory();
    assert.equal(await loadPrices({ fetch, storage }), null, what);
    assert.equal(await loadPrices({ fetch: () => assert.fail('must not ask'), storage }), null, `${what}: not asked again`);
  }
  // A kept answer that lacks a plan is no answer: the API is asked. One kept before Lightor Max was on sale is such an answer.
  for (const plans of [{ plus: US.plans.plus }, withoutMax(US).plans]) {
    const storage = memory({ [STORAGE_KEY]: JSON.stringify({ local: true, plans, extraBooking: US.extraBooking }) });
    assert.deepEqual(await loadPrices({ fetch: answer(US), storage }), readPrices(US));
  }
});

test('LT-886: an answer without Lightor Max leaves every card as it was drawn, never two currencies side by side', async () => {
  for (const country of [ISRAEL, US, CANADA]) {
    const found = await loadPrices({ fetch: answer(withoutMax(country)), storage: memory() });
    assert.equal(found, null, country.country);
    for (const lang of LANGS) {
      const data = pricingData(lang);
      // As the page itself chooses (PricingApp): the country's prices, or the ones it was drawn with.
      const html = await render({ ...data, plans: found?.plans ?? data.plans });
      assert.deepEqual(pricesOf(html), DRAWN[lang], `${lang}, ${country.country}`);
      assert.equal(html, await render(data), `${lang}, ${country.country}`);
    }
  }
});

test("the cards print the prices of the visitor's country, in the page's own writing", async () => {
  for (const lang of LANGS) {
    const data = pricingData(lang);
    const { text } = data;
    const drawn = await render(data);
    for (const [country, expected] of [
      [ISRAEL, SHEKELS[lang]],
      [US, DOLLARS],
      [CANADA, CANADIAN],
    ]) {
      const { plans } = readPrices(country);
      const where = `${lang}, ${country.country}`;
      const canadian = country === CANADA;
      const printed = PLAN_IDS.map((id) => ({ id, ...cardPrice(id, plans, lang) }));
      assert.deepEqual(printed.flatMap(({ id, month, year }) => (id === 'free' ? [month] : [month, year])), expected, where);

      const html = await render({ lang, text, plans });
      assert.deepEqual(pricesOf(html), expected, where);
      // Which dollars they are: once on the page, over the cards and not in one of them, and only in Canada.
      assert.deepEqual(dollarsOf(html), canadian ? [text.cad] : [], where);
      assert.ok(cardsOf(html).every((card) => !card.words.includes(text.cad)), where);
      if (canadian) assert.ok(html.indexOf('class="pr-dollars"') < html.indexOf('class="pr-card '), where);
      // LT-1020: shekels, and only they, have letters of their own size in the cards (pricing.css).
      assert.equal(html.includes('<div class="pr-wrap pr-cards pr-cards-ils"'), country === ISRAEL, where);
      // The answers and the payments band name every country's prices already: they never change. The agent's band has the visitor's own.
      const still = (page) => withoutCards(page).replace(bandOf(page, 'whatsapp'), '').replace(DOLLARS_LINE, '').replace(' pr-cards-ils"', '"');
      assert.equal(still(html), still(drawn), where);
      const agent = shown(bandOf(html, 'whatsapp'));
      assert.ok(agent.includes(`${country === ISRAEL ? AGENT[lang] : canadian ? '$28.60' : '$20.90'} ${text.per.month}`), where);
      assert.ok(!agent.includes(text.cad), where);
    }
  }
});

/* ---------- its looks ---------- */

test('LT-1020: every size in the page\'s style sheet follows the screen or the reader\'s own letters: no px', () => {
  assert.doesNotMatch(readFileSync('src/pricing/pricing.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), /\d\s*px\b/);
});
