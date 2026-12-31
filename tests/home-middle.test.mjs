import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LANGS, pathFor } from '../src/i18n/languages.ts';
import { plain } from '../src/pricing/prices.ts';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-1002: the middle of the home page tells everything Lightor does, each
 * subject once and whole: the four kinds in #kinds, the rest in #features. An
 * ability in the texts that no card shows, or one told twice, fails here. The
 * dist/ checks run after `npm run build`.
 */
const LOCALES = { he, en, ar, fr, es, ru };
const KINDS = ['site', 'booking', 'leads', 'products'];
/** What a card says beside its title: an add-on, or the plan it comes with. */
const TAGS = { agent: 'addon', payments: 'addon', visitors: 'Lightor+', blog: 'Pro' };

const list = (value) => (value === undefined ? [] : [value].flat());

test('each of the four kinds has a title, a lead and six lines, and is not told again among the features', () => {
  for (const lang of LANGS) {
    const { kinds, features } = LOCALES[lang];
    for (const id of KINDS) {
      const { title, lead, points } = kinds[id];
      assert.equal(points.length, 6, `${lang}: ${id}`);
      const texts = [title, lead, ...points];
      for (const text of texts) assert.ok(text.trim(), `${lang}: an empty text in ${id}`);
      assert.equal(new Set(texts).size, texts.length, `${lang}: ${id} says a line twice`);
    }
    for (const id of [...KINDS, 'calendar']) assert.ok(!(id in features.items), `${lang}: ${id} is told in #kinds`);
    for (const id of Object.keys(TAGS)) assert.ok(id in features.items, `${lang}: no ${id}`);
  }
});

test('the pages read all over the world say where the cart and the WhatsApp agent are sold', () => {
  const WHERE = {
    en: { cart: ['Israel'], agent: ['United States', 'Canada', 'Israel'] },
    fr: { cart: ['Israël'], agent: ['États-Unis', 'Canada', 'Israël'] },
    es: { cart: ['Israel'], agent: ['Estados Unidos', 'Canadá', 'Israel'] },
  };
  for (const [lang, { cart, agent }] of Object.entries(WHERE)) {
    const { kinds, features } = LOCALES[lang];
    for (const country of cart) assert.ok(kinds.products.points[3].includes(country), `${lang}: the cart, ${country}`);
    for (const country of agent) assert.ok(features.items.agent.text.includes(country), `${lang}: the agent, ${country}`);
  }
});

const skip = !existsSync('dist/index.html') && 'no dist/: run `npm run build` first';
const unescape = (text) => text.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const VOID = new Set(['img', 'br', 'input', 'hr']);

/** A section, whole. */
const sectionOf = (html, id) => html.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))[0].replace(/<!--[\s\S]*?-->/g, '');

/** A section's words in order, as { text, hidden, card }: whether they stand in an aria-hidden part, and in which card (0 before the first). The handles of the drawers are not among them. */
const wordsOf = (html, id) => {
  const section = sectionOf(html, id).replace(/<details\b[\s\S]*?<\/details>/g, '');
  const words = [];
  const open = [];
  let cards = 0;
  for (const [, close, tag, attrs, text] of section.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*)>|([^<]+)/g)) {
    if (text) words.push({ text: plain(unescape(text)).trim(), hidden: open.some((el) => el.hidden), card: open.find((el) => el.card)?.card ?? 0 });
    else if (close) open.pop();
    else if (!VOID.has(tag) && !attrs.endsWith('/')) open.push({ hidden: / aria-hidden="true"/.test(attrs), card: tag === 'article' ? ++cards : 0 });
  }
  assert.equal(open.length, 0, `#${id}: every element is closed`);
  return words.filter(({ text }) => text);
};

/** The words a card is read by, card by card, under its title. */
const cardsOf = (words) => {
  const cards = new Map();
  for (const n of new Set(words.map(({ card }) => card).filter(Boolean))) {
    const [title, ...rest] = words.filter(({ card, hidden }) => card === n && !hidden).map(({ text }) => text);
    assert.ok(!cards.has(title), `two cards called "${title}"`);
    cards.set(title, rest);
  }
  return cards;
};

const strings = (value) => (typeof value === 'string' ? [value] : Object.values(value).flatMap(strings));

test('every line of the four kinds stands in #kinds once, and every ability in #features once, with its tag', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
    const { kinds, features } = LOCALES[lang];

    const inKinds = wordsOf(html, 'kinds');
    const whole = cardsOf(inKinds);
    assert.equal(whole.size, KINDS.length, lang);
    for (const id of KINDS) {
      const { title, lead, points, more } = kinds[id];
      assert.deepEqual(whole.get(title), [lead, ...points, ...list(more)], `${lang}: ${id}`);
    }

    // Exactly the title, the tag and the text: so no card has a tag that is not in TAGS, and no ability of the texts is missing from the page.
    const inFeatures = wordsOf(html, 'features');
    const cards = cardsOf(inFeatures);
    const { eyebrow, title: found, text: how, points } = features.seo;
    assert.deepEqual(cards.get(eyebrow), [found, how, ...points], `${lang}: Google and AI`);
    assert.equal(cards.size, Object.keys(features.items).length + 1, `${lang}: a card for each ability, and Google and AI`);
    for (const [id, { title, text }] of Object.entries(features.items)) {
      const tag = TAGS[id] === 'addon' ? features.addon : TAGS[id];
      assert.deepEqual(cards.get(title), [...list(tag), plain(text)], `${lang}: ${id}`);
    }

    const read = [...inKinds, ...inFeatures].filter(({ hidden }) => !hidden).map(({ text }) => text);
    const lines = [...KINDS.flatMap((id) => [kinds[id].title, kinds[id].lead, ...kinds[id].points]), ...strings(features.items), ...features.seo.points];
    for (const line of lines) assert.equal(read.filter((text) => text === plain(line)).length, 1, `${lang}: "${line}"`);
  }
});

test('the moving scenes are in the page before any script, and only as decoration', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
    const { demo } = LOCALES[lang].features;
    const inKinds = wordsOf(html, 'kinds');
    const inFeatures = wordsOf(html, 'features');
    const hidden = (words) => words.filter((word) => word.hidden).map(({ text }) => text);

    for (const text of [demo.business, ...demo.names, demo.moved, demo.olderLead.text, demo.productName]) assert.ok(hidden(inKinds).includes(text), `${lang}: "${text}" in #kinds`);
    for (const text of [...strings(demo.chat), demo.visitor.answer, demo.live]) assert.ok(hidden(inFeatures).includes(text), `${lang}: "${text}" in #features`);

    const read = [...inKinds, ...inFeatures].filter((word) => !word.hidden).map(({ text }) => text);
    for (const text of strings(demo)) assert.ok(!read.includes(text), `${lang}: "${text}" is read out`);
  }
});

/*
 * LT-1011 (Erel: drawers, and nothing taken off the page): on a phone the long
 * cards are closed until they are tapped.
 */
test('each long card has one drawer, called by its title, and only Lighty\'s newest card starts open', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
    const { kinds, features, lighty } = LOCALES[lang];
    const drawers = (id) => {
      const section = sectionOf(html, id);
      const cards = section.match(/<article\b[\s\S]*?<\/article>/g).filter((card) => card.includes('<details'));
      return cards.map((card) => {
        assert.equal(card.split('<details').length - 1, 1, `${lang}: one handle in a card of #${id}`);
        assert.match(card, /^<article class="lt-fold-card /, lang);
        assert.match(card, /class="lt-folded[ "]/, `${lang}: something to open in #${id}`);
        const [, attrs, handle] = card.match(/<details\b([^>]*)>([\s\S]*?)<\/details>/);
        const by = handle.match(/ aria-labelledby="([^"]+)"/)?.[1];
        const name = by ? section.match(new RegExp(`<h3 id="${by}"[^>]*>([\\s\\S]*?)</h3>`))[1] : handle;
        return { name: plain(unescape(name.replace(/<[^>]*>/g, ''))), open: / open(?:=|\b)/.test(attrs) };
      });
    };
    const closed = (names) => names.map((name) => ({ name: plain(name), open: false }));
    assert.deepEqual(drawers('kinds'), closed(KINDS.map((id) => `${kinds.details}: ${kinds[id].title}`)), lang);
    assert.deepEqual(drawers('lighty'), [...closed([lighty.build.title, lighty.edit.title]), { name: plain(lighty.ask.title), open: true }], lang);
    const small = ['payments', 'dashboard', 'customers', 'blog', 'pictures', 'access', 'mobile'].map((id) => features.items[id].title);
    assert.deepEqual(drawers('features'), closed([...small, `${kinds.details}: ${features.seo.title}`]), lang);
  }
});

test('the drawers are closed on a phone alone: anywhere else, and in a browser that does not know how, all is open', () => {
  const style = readFileSync('src/index.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const phone = style.match(/@container lt-folds \(max-width: 47\.99rem\) \{[\s\S]*?\n\}/)[0];
  // LT-1037: the bar's menu is closed by a line of its own, at every width that has it.
  const rest = style.replace(phone, '').replace(/^\.nav-phone-menu:not\(\[data-open\]\) \.lt-folded \{[^}]*\}$/m, '');
  assert.match(phone, /\.lt-fold-card:has\(\.lt-fold:not\(\[open\]\)\) \.lt-folded \{ grid-template-rows: minmax\(0, 0fr\); /);
  assert.match(phone, /\.lt-fold \{ display: block; \}/);
  assert.match(rest, /\.lt-fold \{ display: none; \}/);
  // LT-1036: how it moves is said for every width (tests/drawers.test.mjs), and there it is open.
  assert.deepEqual([...rest.matchAll(/\.lt-folded \{([^}]*)\}/g)].map(([, look]) => /grid-template: minmax\(0, 1fr\)/.test(look) && !/0fr|hidden|none/.test(look)), [true]);
});
