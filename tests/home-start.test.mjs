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

/** How it works, on the panel beside the words: its title, the three steps, and the words of their drawings. */
const panelWords = (lang) => {
  const { title, subtitle, steps, told, alert } = LOCALES[lang].how;
  return { read: [title, subtitle, ...steps.flatMap((step) => [step.title, step.text])], drawn: [told, alert.title, alert.text] };
};

test('every language has all the opening\'s words, with four promises', () => {
  for (const lang of LANGS) {
    const { title, titleHighlight, subtitle, audience, cta, sites, trust, lightyAlt } = LOCALES[lang].hero;
    assert.equal(trust.length, 4, lang);
    assert.equal(LOCALES[lang].how.steps.length, 3, lang);
    const words = [title, titleHighlight, subtitle, audience, cta, sites, ...trust, lightyAlt, ...Object.values(panelWords(lang)).flat()];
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
/** The words that are read: without the drawings a screen reader skips. */
const readOf = (html) => {
  let rest = html;
  for (let at; (at = rest.search(/<div\b[^>]* aria-hidden="true"/)) >= 0;) rest = rest.slice(0, at) + rest.slice(at + elementAt(rest, at).length);
  return wordsOf(rest);
};
const pageOf = (lang) => readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
const openingOf = (html) => elementAt(html, html.indexOf('<section id="home"'));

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

test('the letters and the steps move only for whoever did not ask for less motion', () => {
  const style = readFileSync('src/components/hero.css', 'utf8');
  const moving = style.match(/@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*?\n\}/g).join('\n');
  for (const motion of ['animation: lt-letter-in', 'animation: lt-step-in']) {
    assert.equal(style.split(motion).length - 1, 1, motion);
    assert.ok(moving.includes(motion), motion);
  }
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

/*
 * LT-1011 (Erel): the violet panel with Lighty stays, on a phone too, and says
 * what the page tells nowhere else: how it works. It was a section of its own
 * far below, and the menu's link still finds it.
 */
test('the panel is how it works: three steps to read, each with a drawing a screen reader skips, and Lighty by his name', { skip }, () => {
  for (const lang of LANGS) {
    const html = pageOf(lang);
    const panel = elementAt(html, html.indexOf('<section id="how"'));
    assert.ok(openingOf(html).includes(panel), lang);
    assert.equal(html.split(' id="how"').length - 1, 1, lang);
    assert.ok(html.includes('href="#how"'), `${lang}: the menu's link`);

    const drawings = [...panel.matchAll(/<div class="lt-step-show"/g)].map(({ index }) => elementAt(panel, index));
    assert.equal(drawings.length, 3, lang);
    for (const drawing of drawings) {
      assert.equal(attr(drawing.match(/^<[^>]*>/)[0], 'aria-hidden'), 'true', lang);
      assert.doesNotMatch(drawing, /<(?:a|button|img)\b/, lang);
    }
    const { read, drawn } = panelWords(lang);
    for (const text of drawn) assert.equal(wordsOf(drawings.join('')).split(text).length - 1, 1, `${lang}: "${text}" is drawn`);

    const rest = drawings.reduce((left, drawing) => left.replace(drawing, ''), panel);
    const turns = [...rest.matchAll(/<span class="lt-step-turn" aria-hidden="true">(\d)<\/span>/g)].map(([, turn]) => turn);
    assert.deepEqual(turns, ['1', '2', '3'], lang);
    // Read in this order, and none of it anywhere else on the page.
    assert.equal(wordsOf(rest.replace(/<span class="lt-step-turn"[^>]*>\d<\/span>/g, '')), read.join(''), lang);
    const all = readOf(html);
    for (const { title, text } of LOCALES[lang].how.steps) for (const line of [title, text]) assert.equal(all.split(line).length - 1, 1, `${lang}: "${line}"`);
    assert.deepEqual(rest.match(/<img\b[^>]*>/g).map((tag) => attr(tag, 'alt')), [LOCALES[lang].hero.lightyAlt], lang);
  }
});
