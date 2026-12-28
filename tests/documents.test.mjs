import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { keepMail } from '../scripts/keep-mail.mjs';
import i18n from '../src/i18n/index.ts';
import { LANGS, NATIVE_NAME, isRtl } from '../src/i18n/languages.ts';
import { englishRedirect } from '../src/i18n/pageHead.ts';
import { DOCUMENTS, aboutUrl, helpUrl, legalUrl } from '../src/lib/crossLinks.ts';
import { documentHead, documentPage, readDocument } from '../src/pages/documents.ts';
import { render } from '../src/pages/entry-server.ts';

/**
 * LT-1012: the documents (terms, privacy, refund, data deletion,
 * accessibility) inside the site's frame. Their words are in
 * public/<name>.html alone: here each text the build draws is held against its
 * file word for word, and the frame around it is the quiet one, with no way to
 * the prices, the wizard or the dashboard. The dist/ checks run after
 * `npm run build`.
 */

const ORIGIN = 'https://lightor.app';
const NAMES = ['terms', 'privacy', 'refund', 'data-deletion', 'accessibility'];

/** What each language calls the documents, and the line over the English text where the page is in another language. */
const TITLES = {
  he: ['תנאי שימוש', 'מדיניות פרטיות', 'מדיניות ביטולים והחזרים', 'הוראות מחיקת נתונים', 'הצהרת נגישות'],
  en: ['Terms of Service', 'Privacy Policy', 'Refund Policy', 'Data Deletion Instructions', 'Accessibility Statement'],
  ar: ['شروط الخدمة', 'سياسة الخصوصية', 'سياسة الاسترداد', 'تعليمات حذف البيانات', 'بيان إمكانية الوصول'],
  fr: ["Conditions d'utilisation", 'Politique de confidentialité', 'Politique de remboursement', 'Suppression des données', "Déclaration d'accessibilité"],
  es: ['Términos del servicio', 'Política de privacidad', 'Política de reembolso', 'Eliminación de datos', 'Declaración de accesibilidad'],
  ru: ['Условия использования', 'Политика конфиденциальности', 'Политика возврата', 'Удаление данных', 'Заявление о доступности'],
};
const NOTES = {
  ar: 'هذه الوثيقة متاحة بالإنجليزية والعبرية.',
  fr: 'Ce document est disponible en anglais et en hébreu.',
  es: 'Este documento está disponible en inglés y en hebreo.',
  ru: 'Документ доступен на английском и иврите.',
};

const decode = (html) => html.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** What a reader meets of a piece of HTML, letter for letter, with a mark at every tag: a word that moved to another element shows too. */
const wordsOf = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '|')).replace(/\s+/g, ' ').replace(/^[ |]+|[ |]+$/g, '');
/** The same as plain running text. */
const textOf = (html) => wordsOf(html).replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
const hrefsOf = (html) => [...html.matchAll(/<a\b[^>]*? href="([^"]*)"/g)].map(([, href]) => decode(href));
const idsOf = (html) => [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id);

/** A file's words, cut out of it here by hand and not by the build's reader. */
const sourceOf = (name) => {
  const html = readFileSync(`public/${name}.html`, 'utf8');
  const cut = (from) => {
    assert.equal(html.split(from).length, 2, `${name}: one ${from}`);
    return html.split(from)[1].split('</section>')[0];
  };
  const [he, en] = [cut('<section lang="he">'), cut('<section class="en" id="english" lang="en">')];
  const [, rest] = html.replace(he, '').replace(en, '').match(/<body>([\s\S]*)<\/body>/);
  return { html, he, en, rest, title: decode(html.match(/<title>([^<]+)</)[1]).split(' · ') };
};
const SOURCES = Object.fromEntries(NAMES.map((name) => [name, sourceOf(name)]));

/** What is inside the element that starts with `tag` in some HTML, and the HTML around it. */
const inside = (html, tag) => {
  const start = html.indexOf(tag) + tag.length;
  assert.ok(start >= tag.length, `no ${tag}`);
  const name = tag.match(/^<(\w+)/)[1];
  let depth = 1;
  for (const found of html.slice(start).matchAll(new RegExp(`<(/?)${name}\\b[^>]*>`, 'g'))) {
    depth += found[1] ? -1 : 1;
    if (!depth) return { words: html.slice(start, start + found.index), around: html.slice(0, start) + html.slice(start + found.index) };
  }
  return assert.fail(`${tag} is not closed`);
};

/** A drawn page in its parts: the texts, by their language, and the frame, which is all the rest. */
const partsOf = (html) => {
  const texts = {};
  let frame = html;
  for (const [tag, lang] of [...html.matchAll(/<div[^>]* data-lt-words="(\w+)">/g)]) {
    const { words, around } = inside(frame, tag);
    texts[lang] = { tag, words };
    frame = around;
  }
  return { texts, frame };
};

/** The thirty pages, as the build draws them. */
const PAGES = await (async () => {
  const pages = [];
  for (const name of DOCUMENTS) {
    const source = readDocument(readFileSync(`public/${name}.html`, 'utf8'));
    for (const lang of LANGS) {
      const { data, words } = documentPage(name, lang, source);
      const html = await render(data, words);
      pages.push({ name, lang, where: `${lang} ${name}`, path: legalUrl(name, lang), data, html, head: documentHead(data, source), ...partsOf(html) });
    }
  }
  return pages;
})();

/** Three of the files open their English part with its name. On the English page the name is the headline. */
const nameIn = (name) => SOURCES[name].en.match(/^\s*<h2[^>]*>([^<]+)<\/h2>/)?.[1] === TITLES.en[NAMES.indexOf(name)];

/* ---------- the words ---------- */

test('word for word: the text of every page is that of its file, in both languages', () => {
  assert.deepEqual([...DOCUMENTS], NAMES);
  assert.equal(PAGES.length, 30);
  assert.deepEqual(NAMES.filter(nameIn), ['privacy', 'refund', 'accessibility']);
  for (const { name, lang, where, data, texts } of PAGES) {
    assert.deepEqual(Object.keys(texts), lang === 'he' ? ['he', 'en'] : ['en'], where);
    const headline = lang === 'en' && nameIn(name) ? `<h2>${data.title}</h2>` : '';
    assert.equal(wordsOf(headline + texts.en.words), wordsOf(SOURCES[name].en), `${where}: the English text`);
    if (texts.he) assert.equal(wordsOf(texts.he.words), wordsOf(SOURCES[name].he), `${where}: the Hebrew text`);
    for (const { words } of Object.values(texts)) assert.ok(textOf(words).length > 1000, `${where}: ${textOf(words).length} characters`);
  }
});

test('nothing is left out: beside its two texts a file has only the title, the date and the way to the English text', () => {
  for (const [at, name] of NAMES.entries()) {
    const { rest, title } = SOURCES[name];
    const [, he, en] = rest.match(/<p class="updated"><bdi>([^<]+)<\/bdi> · <bdi dir="ltr">([^<]+)<\/bdi><\/p>/);
    assert.deepEqual(title, [TITLES.he[at], TITLES.en[at], 'Lightor'], name);
    // The terms have two links of their old frame under the texts: the home and the privacy policy.
    assert.equal(textOf(rest), `${title[0]} ${he} · ${en} English version below ↓${name === 'terms' ? ' Lightor · Privacy Policy' : ''}`, name);
    const page = (lang) => PAGES.find((one) => one.name === name && one.lang === lang);
    assert.deepEqual([page('he').data.updated, page('en').data.updated], [he, en], name);
    // Both dates of a file are the same day.
    const day = new Date(`${en.replace('Last updated: ', '')} UTC`);
    assert.equal(he, `עדכון אחרון: ${new Intl.DateTimeFormat('he', { dateStyle: 'long', timeZone: 'UTC' }).format(day)}`, `${name}: the two dates`);
  }
});

test('the text is marked with its language and its direction, and a reader of another language is told so', () => {
  for (const { lang, where, texts, frame, data } of PAGES) {
    assert.equal(texts.en.tag, `<div ${lang === 'he' ? 'id="english" ' : ''}lang="en" dir="ltr" class="pg-text" data-lt-words="en">`, where);
    if (texts.he) assert.equal(texts.he.tag, '<div lang="he" dir="rtl" class="pg-text" data-lt-words="he">', where);
    assert.equal(data.note, NOTES[lang], where);
    if (NOTES[lang]) assert.ok(frame.includes(`<p class="pg-langs">${NOTES[lang]}</p><div lang="en"`), `${where}: the line over the text`);
    assert.equal(frame.includes('<a href="#english" lang="en" dir="ltr">English version below ↓</a>'), lang === 'he', where);
  }
});

test('the title and the date are in the language of the page, one headline on each', () => {
  for (const { name, lang, where, html, data } of PAGES) {
    assert.deepEqual([...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h1]) => textOf(h1)), [TITLES[lang][NAMES.indexOf(name)]], where);
    assert.ok(html.includes(`<p class="pg-date">${data.updated}</p>`), `${where}: the date`);
    if (lang !== 'he') assert.equal(data.title === TITLES.en[NAMES.indexOf(name)], lang === 'en', where);
  }
});

const SAMPLE = [
  '<title>שם · A name · Lightor</title><meta name="description" content="תיאור." /><h1>שם</h1>',
  '<p class="updated"><bdi>עדכון אחרון: 3 בינואר 2027</bdi> · <bdi dir="ltr">Last updated: January 3, 2027</bdi></p>',
  '<section lang="he"><p>אחת</p></section>',
  '<section class="en" id="english" lang="en"><h2 style="margin:0">A name</h2><nav class="toc"><strong>Contents</strong></nav>',
  '<table><tr><th>What</th><th>Why</th></tr><tr><td>One</td><td>Two</td></tr><tr><td>Three</td><td>Four</td></tr></table>',
  '<p>See <a href="https://lightor.app/refund.html#english">a</a>, <a href="/privacy.html#en-sms">b</a>, <a href="/terms.html">c</a>, <a href="#en-dpa">d</a>, <a href="/en/pricing/">e</a>.</p></section>',
].join('\n');

test('the date of a page is written in its language', () => {
  const source = readDocument(SAMPLE);
  assert.deepEqual(Object.fromEntries(LANGS.map((lang) => [lang, documentPage('terms', lang, source).data.updated])), {
    he: 'עדכון אחרון: 3 בינואר 2027',
    en: 'Last updated: January 3, 2027',
    ar: 'آخر تحديث: 3 يناير 2027',
    fr: 'Dernière mise à jour\u00a0: 3 janvier 2027',
    es: 'Última actualización: 3 de enero de 2027',
    ru: 'Последнее обновление: 3 января 2027 г.',
  });
});

test('a file that lost a part, or whose table lost a cell, stops the build', () => {
  const broken = (from, to) => () => documentPage('terms', 'he', readDocument(SAMPLE.replace(from, to)));
  assert.doesNotThrow(broken('', ''));
  assert.throws(broken('<section lang="he">', '<section>'), /one part in Hebrew, this one has 0/);
  assert.throws(broken('id="english" ', ''), /one part in English, this one has 0/);
  assert.throws(broken('</section>\n<section class="en"', '</section><section lang="he"></section>\n<section class="en"'), /one part in Hebrew, this one has 2/);
  assert.throws(broken('January 3, 2027', 'soon'), /no date in/);
  assert.throws(broken('<h1>שם</h1>', '<h1>שם &amp; שם</h1>'), /an entity/);
  assert.throws(broken('<td>Four</td>', ''), /3 cells do not fill the columns "What", "Why"/);
});

/* ---------- what the frame adds to a text ---------- */

test('a table is ready for a phone, and a list of contents has a name: nothing else is added to a text', () => {
  const { words } = documentPage('terms', 'ru', readDocument(SAMPLE));
  assert.ok(words.en.includes('<tr><td data-name="What">One</td><td data-name="Why">Two</td></tr><tr><td data-name="What">Three</td><td data-name="Why">Four</td></tr>'));
  assert.ok(words.en.includes('<nav class="toc" aria-label="Contents">'));
  assert.ok(words.en.startsWith('<h2>A name</h2>'), 'the old size of the title is gone');
  // The files' own HTML, once those three and the links are taken out of both.
  const bare = (html) => html.replace(/ (?:style|data-name|aria-label|href)="[^"]*"/g, '');
  for (const { name, lang, where, texts } of PAGES) {
    for (const [of, { words: drawn }] of Object.entries(texts)) {
      const whole = bare(SOURCES[name][of]);
      assert.equal(bare(drawn), lang === 'en' && nameIn(name) ? whole.replace(/^\s*<h2>[^<]+<\/h2>/, '') : whole, `${where}, ${of}`);
      assert.equal((drawn.match(/<td /g) ?? []).length, (drawn.match(/<td\b/g) ?? []).length, `${where}, ${of}: a cell without its column`);
      assert.doesNotMatch(drawn, / style=/, `${where}, ${of}`);
    }
  }
});

test('a link to another document opens it in the language of the page, at the same place in it', () => {
  const of = (lang) => hrefsOf(documentPage('terms', lang, readDocument(SAMPLE)).words.en);
  assert.deepEqual(of('en'), ['/en/refund/', '/en/privacy/#en-sms', '/en/terms/', '#en-dpa', '/en/pricing/']);
  assert.deepEqual(of('fr'), ['/fr/refund/', '/fr/privacy/#en-sms', '/fr/terms/', '#en-dpa', '/en/pricing/']);
  // The English part of the Hebrew page is for who reads English.
  assert.deepEqual(of('he'), of('en'));

  for (const { name, lang, where, texts } of PAGES) {
    if (texts.he) assert.deepEqual(hrefsOf(texts.he.words), hrefsOf(SOURCES[name].he), `${where}: the links of the Hebrew text stay as they are`);
    const [now, before] = [hrefsOf(texts.en.words), hrefsOf(SOURCES[name].en)];
    assert.equal(now.length, before.length, where);
    for (const [at, href] of now.entries()) {
      assert.doesNotMatch(href, /\.html|#english/, `${where}: the Hebrew page`);
      if (!/\/([\w-]+)\.html/.test(before[at])) assert.equal(href, before[at], where);
      else assert.ok(NAMES.some((other) => href.split('#')[0] === legalUrl(other, lang === 'he' ? 'en' : lang)), `${where}: ${href}`);
    }
  }
});

test('every old place is there, once, and every link to a place finds it', () => {
  const placesOf = (path) => PAGES.find((page) => page.path === path);
  assert.deepEqual(['he-sms', 'he-dpa', 'en-sms', 'en-dpa', 'english'].filter((id) => !idsOf(placesOf('/terms.html').html).includes(id)), []);
  assert.deepEqual(['he-who', 'he-sms', 'en-who', 'en-sms', 'english'].filter((id) => !idsOf(placesOf('/privacy.html').html).includes(id)), []);
  for (const { name, lang, where, path, html, texts, frame } of PAGES) {
    const ids = idsOf(html);
    assert.equal(new Set(ids).size, ids.length, `${where}: an id twice`);
    const before = [...(lang === 'he' ? idsOf(SOURCES[name].he) : []), ...idsOf(SOURCES[name].en)];
    assert.deepEqual(Object.values(texts).flatMap(({ words }) => idsOf(words)), before, where);
    for (const href of [frame, ...Object.values(texts).map(({ words }) => words)].flatMap(hrefsOf)) {
      const { origin, pathname, hash } = new URL(href, ORIGIN + path);
      const page = origin === ORIGIN && hash && placesOf(pathname);
      if (page) assert.ok(idsOf(page.html).includes(hash.slice(1)), `${where}: ${href}`);
    }
  }
});

test('a place a link leads to stops under the fixed bar', () => {
  // The bar's height, as the violet top that starts behind it has it.
  const css = readFileSync('src/pages/pages.css', 'utf8');
  const bar = css.match(/\n\.pg-top \{ padding-top: ([\d.]+rem);/)[1];
  for (const { where, head } of PAGES) assert.ok(head.endsWith(`\n    <style>html{scroll-padding-top:${bar}}</style>`), where);
  assert.match(css, /\n\.pg-text,\n\.pg-text \[id\] \{ scroll-margin-top: [\d.]+rem; \}/);
});

test("the headlines are in the letters of every page's, and nothing squeezes them", () => {
  const css = readFileSync('src/pages/pages.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /letter-spacing/);
  // Which letters, src/index.css says for every h1 and h2; what stands in for them until they arrive is as heavy.
  const [, rule] = css.match(/\n\.pg-text h2 \{([^}]*)\}/);
  assert.match(rule, / font-weight: 700;/);
  assert.doesNotMatch(rule, /font-family/);
});

/* ---------- the quiet frame ---------- */

/** The prices, the wizard and the dashboard, every page of ours that sells, and the two stores: the iPhone app opens these pages, and may not name another store. */
const SELLS = /pricing|register\.|dashboard\.|#(?:how|lighty|features|faq|showcase)|\/sites|\/blog|apps\.apple|play\.google/;

test('the frame of a document has no way to the prices, the wizard, the dashboard or a store', () => {
  for (const { name, lang, where, frame } of PAGES) {
    const t = i18n.getFixedT(lang);
    const hrefs = hrefsOf(frame);
    assert.deepEqual(hrefs.filter((href) => SELLS.test(href)), [], where);
    for (const key of ['nav.start', 'nav.startShort', 'nav.signIn', 'nav.pricing', 'nav.menu', 'footer.links.start', 'footer.links.pricing', 'stores.footer']) assert.ok(!frame.includes(`>${t(key)}<`) && !frame.includes(`"${t(key)}"`), `${where}: ${t(key)}`);

    const [header, footer] = [frame.slice(frame.indexOf('<header'), frame.indexOf('</header>')), frame.slice(frame.indexOf('<footer class="lt-foot '))];
    // The bar: the logo, accessibility, dark mode, and the document in the six languages.
    assert.deepEqual(hrefsOf(header), [`${lang === 'he' ? '/' : `/${lang}/`}#home`, ...LANGS.map((l) => legalUrl(name, l))], `${where}: the bar`);
    assert.deepEqual([...header.matchAll(/<button\b[^>]*? aria-label="([^"]*)"/g)].map(([, label]) => decode(label)), [t('a11y.menu.button'), t('nav.darkMode'), `${t('nav.language')}: ${NATIVE_NAME[lang]}`], `${where}: the buttons`);
    // The footer: how to reach us, and all five documents.
    const groups = [...footer.matchAll(/<nav aria-label="([^"]*)">([\s\S]*?)<\/nav>/g)].map(([, group, links]) => [decode(group), hrefsOf(links)]);
    assert.deepEqual(groups, [
      [t('footer.help'), [helpUrl(lang, ORIGIN), aboutUrl(lang, ORIGIN)]],
      [t('footer.legal'), NAMES.map((other) => legalUrl(other, lang, ORIGIN))],
    ], `${where}: the footer`);
    assert.ok(footer.includes('href="mailto:support@lightor.app"'), where);
  }
});

/* ---------- the addresses and the head ---------- */

test('the addresses: Hebrew keeps the ones the stores, Google, Meta and AWS have, the others are under their folder', () => {
  for (const name of NAMES) assert.deepEqual(LANGS.map((lang) => legalUrl(name, lang)), [`/en/${name}/`, `/${name}.html`, `/ar/${name}/`, `/fr/${name}/`, `/es/${name}/`, `/ru/${name}/`]);
  assert.equal(legalUrl('terms', 'fr', ORIGIN), 'https://lightor.app/fr/terms/');
});

const alternatesOf = (text) => [...text.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([\w-]+)" href="([^"]+)" \/>/g)].map(([, lang, href]) => [lang, href]);
const versionsOf = (name) => [['en', `${ORIGIN}/en/${name}/`], ['he', `${ORIGIN}/${name}.html`], ['x-default', `${ORIGIN}/en/${name}/`]];

test('a search engine is told of the Hebrew and the English page; the other four send it to the English one', () => {
  for (const { name, lang, where, path, head, data } of PAGES) {
    const written = lang === 'he' || lang === 'en';
    assert.ok(head.includes(`<link rel="canonical" href="${ORIGIN}${written ? path : legalUrl(name, 'en')}" />`), where);
    assert.deepEqual(alternatesOf(head).sort(), written ? versionsOf(name) : [], where);
    assert.doesNotMatch(head, /noindex/, where);
    // The Hebrew page has the title its file has, with both names.
    assert.equal(decode(head.match(/<title>([^<]*)</)[1]), lang === 'he' ? SOURCES[name].title.join(' · ') : `${data.title} | Lightor`, where);
    const description = decode(head.match(/<meta name="description" content="([^"]*)"/)[1]);
    if (written) assert.ok(description.length >= 60 && description.length <= 170, `${where}: a description of ${description.length}`);
    else assert.equal(description, NOTES[lang], where);
    // The Hebrew ones are the files' own, and may name the company, as the documents do.
    assert.doesNotMatch(description, lang === 'he' ? /[\u2014\u2015\u2026]/ : /[\u2014\u2015\u2026]|EZ\s*Webs/i, where);
    const found = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    assert.deepEqual(found.map((item) => item['@type']), written ? ['WebPage', 'BreadcrumbList'] : [], where);
    if (written) assert.deepEqual([found[0].url, found[0].inLanguage, found[1].itemListElement[1].name], [ORIGIN + path, lang, data.title], where);
  }
});

test('the sitemap has the four documents it had, in Hebrew and in English, with the date of their file', () => {
  const xml = readFileSync('public/sitemap.xml', 'utf8');
  const entries = new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [entry.match(/<loc>([^<]+)</)[1], entry]));
  for (const name of NAMES) {
    for (const lang of LANGS) {
      const entry = entries.get(legalUrl(name, lang, ORIGIN));
      const listed = name !== 'data-deletion' && (lang === 'he' || lang === 'en');
      assert.equal(!!entry, listed, `${lang} ${name}`);
      if (listed) assert.deepEqual(alternatesOf(entry).sort(), versionsOf(name), `${lang} ${name}`);
    }
  }
  const dates = readFileSync('scripts/sitemap-dates.mjs', 'utf8');
  assert.match(dates, /\.\.\.documents\('privacy', 'terms', 'refund', 'accessibility'\)/);
});

test('an old link to the English part opens the English page, and a link to a place in it stays where it is', () => {
  const opened = (link) => {
    const { pathname, search, hash } = new URL(link, ORIGIN);
    const name = pathname.slice(1, -'.html'.length);
    const pages = [];
    new Function('location', englishRedirect(legalUrl(name, 'en')).match(/^<script>(.*)<\/script>$/)[1])({ search, hash, replace: (url) => pages.push(url) });
    return pages;
  };
  for (const name of NAMES) assert.deepEqual(opened(`/${name}.html#english`), [`/en/${name}/`]);
  assert.deepEqual(opened('/terms.html?utm_source=app#english'), ['/en/terms/?utm_source=app']);
  for (const link of ['/terms.html', '/terms.html#en-sms', '/terms.html#he-sms', '/privacy.html#en-who']) assert.deepEqual(opened(link), [], link);
});

test('no link in the code still leads to the English part of a Hebrew document', () => {
  // The blog's posts and the landing pages, the words search engines get, and llms.txt.
  const files = ['public/llms.txt', 'index.html', 'src/i18n/seo.ts', 'src/components/Footer.tsx', 'src/components/AccessibilityMenu.tsx', 'src/pages/HelpPage.tsx', 'src/pricing/PricingApp.tsx', 'scripts/blog/template.mjs', 'scripts/blog/build.mjs'];
  for (const file of files) assert.doesNotMatch(readFileSync(file, 'utf8'), /(?:terms|privacy|refund|data-deletion|accessibility)\.html#english/, file);
});

/* ---------- the built site ---------- */

const fileOf = (path) => join('dist', path.endsWith('/') ? `${path}index.html` : path);
const skip = !PAGES.every(({ path }) => existsSync(fileOf(path))) && 'no dist/: run `npm run build` first';
/** The way to the letters of the page, the headlines' too, as the shell has it. */
const LETTERS = readFileSync('page.html', 'utf8').match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];

test('the built pages: their words once, as the browser draws them, and the Hebrew ones with both texts for who runs no script', { skip }, () => {
  for (const { name, lang, where, path, data, html, head } of PAGES) {
    const built = readFileSync(fileOf(path), 'utf8');
    assert.match(built, new RegExp(`<html lang="${lang}" dir="${isRtl(lang) ? 'rtl' : 'ltr'}">`), where);
    assert.ok(built.includes(`<div id="root">${keepMail(html)}</div>`), `${where}: as the browser draws it`);
    assert.ok(built.includes(head), `${where}: its head`);
    assert.equal(built.includes(`<head>\n    ${englishRedirect(legalUrl(name, 'en'))}`), lang === 'he', `${where}: the redirect, first in the head`);
    const beside = built.match(/<script id="lt-page-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
    assert.deepEqual(JSON.parse(beside), JSON.parse(JSON.stringify(data)), where);
    assert.ok(Buffer.byteLength(beside) < 500, `${where}: ${Buffer.byteLength(beside)} bytes beside the page: the text is not to be sent twice`);
    // The words of the whole built page, against the file.
    const { texts } = partsOf(built.match(/<div id="root">([\s\S]*)<\/div>\s*<script id="lt-page-data"/)[1]);
    const headline = lang === 'en' && nameIn(name) ? `<h2>${data.title}</h2>` : '';
    assert.equal(wordsOf(headline + texts.en.words), wordsOf(SOURCES[name].en), `${where}: the English text`);
    if (lang === 'he') assert.equal(wordsOf(texts.he.words), wordsOf(SOURCES[name].he), `${where}: the Hebrew text`);
    assert.ok(built.includes(LETTERS), `${where}: its letters`);
    assert.equal(built.split('<script src="/google-analytics.js" defer></script>').length, 2, `${where}: Google Analytics, once`);
    assert.doesNotMatch(built, /meta-pixel\.js|<!--lt-page|[\u2014\u2015]/, where);
  }
});

test("the built sitemap dates a document's two pages alike", { skip }, () => {
  const xml = readFileSync('dist/sitemap.xml', 'utf8');
  const dateOf = (url) => xml.split(`<loc>${url}</loc>`)[1]?.match(/<lastmod>([^<]+)</)[1];
  for (const name of NAMES.filter((one) => one !== 'data-deletion')) {
    assert.match(dateOf(legalUrl(name, 'he', ORIGIN)), /^\d{4}-\d\d-\d\d$/, name);
    assert.equal(dateOf(legalUrl(name, 'en', ORIGIN)), dateOf(legalUrl(name, 'he', ORIGIN)), name);
  }
});
