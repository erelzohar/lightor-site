import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LANGS, pathFor } from '../src/i18n/languages.ts';
import { kindUrl, registerUrl, sayUrl, START_KINDS } from '../src/lib/crossLinks.ts';
import he from '../src/i18n/locales/he.ts';
import en from '../src/i18n/locales/en.ts';
import ar from '../src/i18n/locales/ar.ts';
import fr from '../src/i18n/locales/fr.ts';
import es from '../src/i18n/locales/es.ts';
import ru from '../src/i18n/locales/ru.ts';

/**
 * LT-997: the home's first screen asks the wizard's first question. An answer
 * is a plain link, the visitor's own words go in the address's fragment, and
 * all of it is in the built page, before any script. The dist/ checks run
 * after `npm run build`.
 */
const LOCALES = { he, en, ar, fr, es, ru };

test('the answers are the wizard\'s own seven, in its order (lightor-register src/lib/guided.ts, KIND_KEYS)', () => {
  assert.deepEqual([...START_KINDS], ['salon', 'shop', 'food', 'beauty', 'fitness', 'therapy', 'event']);
  for (const lang of LANGS) {
    const { hi, ask, write, trust, kinds } = LOCALES[lang].hero;
    assert.deepEqual(Object.keys(kinds), [...START_KINDS], lang);
    for (const text of [hi, ask, write, trust, ...Object.values(kinds)]) assert.ok(text.trim(), `${lang}: an empty text`);
    // French sets a space before the mark: one that does not break, or the narrow bubble drops the mark to a line of its own.
    assert.doesNotMatch(`${hi} ${ask}`, / [!?؟]/, lang);
  }
});

test('an answer opens the wizard in the page\'s language, on that kind', () => {
  for (const lang of LANGS) {
    for (const kind of START_KINDS) {
      const url = new URL(kindUrl(lang, kind));
      assert.equal(url.origin, 'https://register.lightor.app');
      assert.deepEqual([...url.searchParams], [['lang', lang], ['kind', kind]]);
      assert.equal(url.hash, '');
    }
  }
});

test('the visitor\'s own words arrive as they were written, and only in the fragment', () => {
  const WORDS = [
    'מספרה בתל אביב, בשם "דנה" & בניה',
    'A bakery? 100% vegan #1 + cakes; a/b=c',
    'صالون تجميل في حيفا',
    'Парикмахерская\nв центре города',
    'say=hello&kind=shop#say=x',
    '💅 nails',
    'x'.repeat(800),
  ];
  for (const lang of LANGS) {
    for (const words of WORDS) {
      const url = new URL(sayUrl(lang, words));
      assert.equal(`${url.origin}${url.pathname}${url.search}`, registerUrl(lang), words);
      // As the wizard reads it (lightor-register src/lib/homeAnswer.ts).
      assert.equal(new URLSearchParams(url.hash.slice(1)).get('say'), words);
    }
  }
});

const skip = !existsSync('dist/index.html') && 'no dist/: run `npm run build` first';
const unescape = (text) => text.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = tag.match(new RegExp(` ${name}="([^"]*)"`)); return m && unescape(m[1]); };

test('each built home asks, with the seven answers as links, one labelled field and the start button', { skip }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(`dist${pathFor(lang)}index.html`, 'utf8');
    const opening = html.match(/<section id="home"[\s\S]*?<\/section>/)[0];
    const { hi, ask, write, kinds } = LOCALES[lang].hero;

    const question = opening.match(/<p id="hero-ask"[^>]*>([\s\S]*?)<\/p>/)[1];
    assert.equal(unescape(question.replace(/<[^>]*>/g, '')), `${hi} ${ask}`, lang);

    const list = opening.match(/<ul aria-labelledby="hero-ask"[^>]*>([\s\S]*?)<\/ul>/)[1];
    const answers = [...list.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/g)].map(([, tag, words]) => [attr(tag, 'href'), attr(tag, 'rel'), unescape(words)]);
    assert.deepEqual(answers, START_KINDS.map((kind) => [kindUrl(lang, kind), 'nofollow', kinds[kind]]), lang);

    const fields = [...opening.matchAll(/<(?:textarea|input)\b[^>]*>/g)].map(([tag]) => tag);
    assert.equal(fields.length, 1, lang);
    assert.equal(attr(fields[0], 'id'), 'hero-words', lang);
    assert.equal(attr(fields[0], 'placeholder'), write, lang);
    // What keeps the hint from being cut: hero.css draws it unseen under the field, which is as wide and tall as it.
    assert.equal(attr(opening.match(/<div class="lt-words"[^>]*>/)[0], 'data-hint'), write, lang);
    assert.equal(unescape(opening.match(/<label for="hero-words"[^>]*>([^<]*)<\/label>/)[1]), write, lang);

    // With nothing typed, and with no script, the button opens the wizard on its first question.
    const [start] = [...opening.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag).filter((tag) => attr(tag, 'id') === 'opening-start');
    assert.equal(attr(start, 'href'), registerUrl(lang), lang);
  }
});
