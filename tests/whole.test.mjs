import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { plainNames } from '../scripts/plain-names.mjs';
import { whole } from '../src/components/whole.tsx';
import { LANGS } from '../src/i18n/languages.ts';
import { render as renderPage } from '../src/pages/entry-server.ts';
import { pageData } from '../src/pages/page.ts';
import { render as renderPricing } from '../src/pricing/entry-server.ts';
import { pricingData } from '../src/pricing/page.ts';

/**
 * LT-1020: Safari ends a Hebrew line inside "Lightor+" and "Lightor Max" in
 * spite of the marks in the text, so the pages that name the plans draw each
 * name in a span that does not wrap (src/components/whole.tsx).
 */

const draw = (text) => renderToString(createElement('p', null, whole(text)));
/** The pieces that do not wrap. */
const kept = (html) => [...html.matchAll(/<span class="whitespace-nowrap">([^<]*)<\/span>/g)].map(([, words]) => words);

test("a plan's name is one piece, with the letters before it and the mark after it", () => {
  for (const [text, pieces] of [
    ['כל מה שב-\u2060\u2066Lightor+\u2069, ועוד:', ['שב-\u2060\u2066Lightor+\u2069,']],
    ['ב-\u2060Lightor\u00a0Pro וב-\u2060Lightor\u00a0Max?', ['ב-\u2060Lightor\u00a0Pro', 'וב-\u2060Lightor\u00a0Max?']],
    ['Lightor+ is on us. In Lightor\u00a0Max it is included.', ['Lightor+', 'Lightor\u00a0Max']],
    ['A site with Lightor, in a minute.', []],
    ['', []],
  ]) {
    assert.deepEqual(kept(draw(text)), pieces, text);
    assert.equal(plainNames(draw(text)), `<p>${text}</p>`, 'the text itself has not changed');
  }
});

test("on the pricing page and on the agent's no name of a plan can be cut between two lines", async () => {
  for (const lang of LANGS) {
    for (const [page, html] of [['pricing', await renderPricing(pricingData(lang))], ['agent', await renderPage(pageData('agent', lang))]]) {
      const main = html.match(/<main\b[\s\S]*?<\/main>/)[0];
      assert.ok(kept(main).length >= 4, `${lang} ${page}: ${kept(main).length} names in its texts`);
      // A plan's card and its columns have the name alone.
      const loose = main.replace(/<span class="whitespace-nowrap">[^<]*<\/span>/g, '').replace(/<(h2|th)\b[^>]*>[^<]*<\/\1>/g, '').replace(/<[^>]+>/g, '\n');
      assert.doesNotMatch(loose, /.*Lightor(?:\+|\s(?:Max|Pro)).*/, `${lang} ${page}`);
    }
  }
});
