import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LANGS, pathFor } from '../src/i18n/languages.ts';
import { registerUrl } from '../src/lib/crossLinks.ts';
import { sitesUrl } from '../src/lib/siteLinks.ts';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-1002: the home's first screen says what Lightor does and shows it, and
 * its button opens the sign-up wizard. It asks nothing: the questions are the
 * wizard's own (for a day, LT-997, the first of them was asked here). All of it
 * is in the built page, before any script. The dist/ checks run after
 * `npm run build`.
 */
const LOCALES = { he, en, ar, fr, es, ru };

/** What the five cards beside the words say, on a computer: the site, a booking, the WhatsApp agent, the store, an inquiry. */
const cardWords = (lang) => {
  const { booking, agent, shop, lead } = LOCALES[lang].hero.cards;
  return [
    LOCALES[lang].features.demo.live,
    ...[booking.title, booking.text],
    ...[agent.title, agent.ask, agent.answer],
    ...[shop.title, shop.price],
    ...[lead.title, lead.text],
  ];
};

test('every language has all the opening\'s words, with four promises', () => {
  for (const lang of LANGS) {
    const { title, titleHighlight, subtitle, audience, cta, sites, trust, lightyAlt } = LOCALES[lang].hero;
    assert.equal(trust.length, 4, lang);
    const words = [title, titleHighlight, subtitle, audience, cta, sites, ...trust, lightyAlt, ...cardWords(lang)];
    for (const text of words) assert.ok(text?.trim(), `${lang}: an empty text`);
    // French sets a space before the mark: one that does not break, or a narrow line drops the mark to a line of its own.
    for (const text of words) assert.doesNotMatch(text, / [?!:]/, lang);
  }
});

const skip = !existsSync('dist/index.html') && 'no dist/: run `npm run build` first';
const unescape = (text) => text.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = tag.match(new RegExp(` ${name}="([^"]*)"`)); return m && unescape(m[1]); };
/** The words a part of the page shows, without the marks that keep "Lightor+" whole in a right-to-left line. */
const wordsOf = (html) => unescape(html.replace(/<[^>]*>/g, '')).replace(/[\u2066-\u2069]/g, '');
/** The element that begins at `from`, whole: with all that is inside it. */
const elementAt = (html, from) => {
  const tags = new RegExp(`<(/?)${html.slice(from + 1).match(/^\w+/)[0]}\\b[^>]*>`, 'g');
  let depth = 0;
  for (const tag of html.slice(from).matchAll(tags)) {
    depth += tag[1] ? -1 : 1;
    if (depth === 0) return html.slice(from, from + tag.index + tag[0].length);
  }
};
const pageOf = (lang) => readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
const openingOf = (html) => html.match(/<section id="home"[\s\S]*?<\/section>/)[0];

test('each built home says what Lightor is, for whom, and makes its four promises', { skip }, () => {
  for (const lang of LANGS) {
    const opening = openingOf(pageOf(lang));
    const { subtitle, audience, trust } = LOCALES[lang].hero;
    assert.equal(wordsOf(opening.match(/<p class="lt-open-lead">[\s\S]*?<\/p>/)[0]), subtitle, lang);
    assert.equal(wordsOf(opening.match(/<p class="lt-open-for">[\s\S]*?<\/p>/)[0]), audience, lang);
    const promises = opening.match(/<ul class="lt-trust">[\s\S]*?<\/ul>/)[0].match(/<li>[\s\S]*?<\/li>/g);
    assert.deepEqual(promises.map(wordsOf), trust, lang);
  }
});

/*
 * LT-1011 (Erel): the headline is two lines with no comma between them, in the
 * middle, and its letters rise into their places one after another.
 */
test('the headline has no mark at the end of a line', () => {
  for (const lang of LANGS) for (const line of [LOCALES[lang].hero.title, LOCALES[lang].hero.titleHighlight]) assert.match(line, /[\p{L}\p{N}]$/u, `${lang}: "${line}"`);
});

test('its words are in the page once, whole, and its letters are a drawing of them', { skip }, () => {
  for (const lang of LANGS) {
    const { title, titleHighlight } = LOCALES[lang].hero;
    const h1 = openingOf(pageOf(lang)).match(/<h1\b[\s\S]*?<\/h1>/)[0];
    assert.equal(wordsOf(h1).trim(), `${title} ${titleHighlight}`, lang);

    const drawing = elementAt(h1, h1.indexOf('<span class="lt-rise"'));
    assert.equal(attr(drawing.match(/^<[^>]*>/)[0], 'aria-hidden'), 'true', lang);
    const partsOf = (html) => [...html.matchAll(/<span data-part="([^"]*)" style="--i:(\d+)"><\/span>/g)];
    const drawn = drawing.split('<span class="lt-rise-line">').slice(1).map((line) => line.split('<span class="lt-rise-word">').slice(1).map((word) => partsOf(word).map(([, part]) => unescape(part)).join('')).join(' '));
    assert.deepEqual(drawn, [title, titleHighlight], lang);

    // Each has its turn, in the order they are read. A number is one, and so is a word in Arabic, whose letters are joined.
    const parts = partsOf(drawing);
    assert.deepEqual(parts.map(([, , turn]) => Number(turn)), parts.map((_, i) => i), lang);
    assert.equal(drawing.match(/--turns:(\d+)/)[1], String(parts.length), lang);
    assert.ok(parts.some(([, part]) => part === '60'), lang);
    if (lang === 'ar') assert.deepEqual(parts.map(([, part]) => part), `${title} ${titleHighlight}`.split(' '));
    else assert.ok(parts.every(([, part]) => part === '60' || [...part].length === 1), lang);
  }
});

test('the letters move only for whoever did not ask for less motion', () => {
  const style = readFileSync('src/components/hero.css', 'utf8');
  const moving = style.match(/@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*?\n\}/g).join('\n');
  assert.equal(style.split('animation: lt-letter-in').length - 1, 1);
  assert.ok(moving.includes('animation: lt-letter-in'));
});

test('its two links are plain ones, to the wizard and to the sites, and it asks nothing', { skip }, () => {
  for (const lang of LANGS) {
    const html = pageOf(lang);
    const opening = openingOf(html);
    const { cta, sites } = LOCALES[lang].hero;

    // The phone's top bar watches this one (LT-976), so there is only one of it.
    assert.equal(html.split(' id="opening-start"').length - 1, 1, lang);
    const links = opening.match(/<a\b[\s\S]*?<\/a>/g);
    assert.deepEqual(links.map((link) => attr(link, 'href')), [registerUrl(lang), sitesUrl(lang)], lang);
    assert.equal(attr(links[0], 'id'), 'opening-start', lang);
    assert.equal(attr(links[0], 'aria-label'), cta, lang); // its letters roll one by one, so its name is said whole
    assert.equal(wordsOf(links[1]), sites, lang);

    assert.doesNotMatch(opening, /<(?:form|input|textarea|select|button)\b/, lang);
    assert.doesNotMatch(opening, /\bkind=/, lang);
  }
});

test('the five cards are a drawing a screen reader skips, and Lighty beside them is a picture with a name', { skip }, () => {
  for (const lang of LANGS) {
    const opening = openingOf(pageOf(lang));
    const cards = elementAt(opening, opening.indexOf('<div class="lt-cards"'));
    assert.equal(attr(cards.match(/^<[^>]*>/)[0], 'aria-hidden'), 'true', lang);
    assert.deepEqual([...cards.matchAll(/class="lt-card lt-card-(\w+)"/g)].map(([, name]) => name), ['site', 'booking', 'agent', 'shop', 'lead'], lang);
    for (const text of cardWords(lang)) assert.ok(wordsOf(cards).includes(text), `${lang}: "${text}" is not on its card`);
    assert.doesNotMatch(cards, /<(?:a|button|img)\b/, lang);

    const pictures = opening.replace(cards, '').match(/<img\b[^>]*>/g);
    assert.deepEqual(pictures.map((tag) => attr(tag, 'alt')), [LOCALES[lang].hero.lightyAlt], lang);
  }
});

/*
 * LT-1011: under the words, on a phone, the panel with the five cards said in
 * short what the page tells in full right after it (Erel). There Lighty stands
 * on the live sites instead, and each width shows one of the two.
 */
test('Lighty has one place beside the words and one on the live sites, and each width shows one of them', { skip }, () => {
  for (const lang of LANGS) {
    const html = pageOf(lang);
    const head = elementAt(html, html.indexOf('<div class="lt-sites-head'));
    assert.deepEqual(head.match(/<img\b[^>]*>/g).map((tag) => attr(tag, 'alt')), [LOCALES[lang].hero.lightyAlt], lang);
    assert.ok(wordsOf(head).startsWith(LOCALES[lang].showcase.title), lang);
    assert.equal(html.split(' class="lt-lighty ').length - 1, 2, lang);
  }
  const style = readFileSync('src/components/hero.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const [narrow, wide] = style.split('@container (min-width: 62.5rem) {');
  assert.match(narrow, /\.lt-show \{ display: none; \}/);
  assert.doesNotMatch(narrow, /\.lt-sites-lighty \{[^}]*display/);
  assert.match(wide, /\.lt-show \{ display: block;/);
  assert.match(wide, /\.lt-sites-lighty \{ display: none; \}/);
});
