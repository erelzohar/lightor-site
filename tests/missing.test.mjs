import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { keepMail } from '../scripts/keep-mail.mjs';
import i18n from '../src/i18n/index.ts';
import { LANGS, isRtl, pathFor } from '../src/i18n/languages.ts';
import { helpUrl } from '../src/lib/crossLinks.ts';
import { sitesUrl } from '../src/lib/siteLinks.ts';
import { render } from '../src/pages/entry-server.ts';
import { MISSING_HEAD, PICK, SWAP, missingData, missingTitle } from '../src/pages/missing.ts';

/**
 * LT-1012: the page for an address we do not have. One file, which nginx
 * answers with status 404 at that very address, in the visitor's language:
 * all six drawings are in it, and a script puts the right one in place before
 * anything is painted. The dist/ checks run after `npm run build`.
 */

const WORDS = {
  he: ['הדף לא נמצא', 'אולי הקישור השתנה, או שנפלה בו טעות.', 'לדף הבית', 'אתרים שנבנו', 'עזרה ויצירת קשר'],
  en: ['Page not found', 'The link may have changed, or it may have a typo.', 'Home page', 'Sites we built', 'Help and contact'],
  ar: ['الصفحة غير موجودة', 'ربما تغيّر الرابط، أو فيه خطأ مطبعي.', 'الصفحة الرئيسية', 'مواقع بنيناها', 'المساعدة والتواصل'],
  fr: ['Page introuvable', 'Le lien a peut-être changé, ou il contient une faute de frappe.', 'Page d’accueil', 'Sites réalisés', 'Aide et contact'],
  es: ['Página no encontrada', 'Puede que el enlace haya cambiado o que tenga un error.', 'Página de inicio', 'Sitios que creamos', 'Ayuda y contacto'],
  ru: ['Страница не найдена', 'Возможно, ссылка изменилась или в ней опечатка.', 'Главная страница', 'Примеры сайтов', 'Помощь и контакты'],
};
/** What a visitor without scripts reads under the Hebrew page, as it always was. */
const OTHERS = [
  ['en', 'ltr', 'Page not found.', '/en/', 'Lightor in English'],
  ['ar', 'rtl', 'الصفحة غير موجودة.', '/ar/', 'لايتور بالعربية'],
  ['fr', 'ltr', 'Page introuvable.', '/fr/', 'Lightor en français'],
  ['es', 'ltr', 'Página no encontrada.', '/es/', 'Lightor en español'],
  ['ru', 'ltr', 'Страница не найдена.', '/ru/', 'Lightor на русском'],
];

const decode = (html) => html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html) => decode(html.replace(/<[^>]+>/g, ''));
const hrefsOf = (html) => [...html.matchAll(/<a\b[^>]*? href="([^"]*)"/g)].map(([, href]) => decode(href));
const mainOf = (html) => html.match(/<main\b[\s\S]*?<\/main>/)[0];
const codeOf = (script) => script.match(/^<script>(.*)<\/script>$/)[1];

test('the page in each language: its words, Lighty, and three ways on, in the full frame', async () => {
  for (const lang of LANGS) {
    const html = await render(missingData(lang));
    const main = mainOf(html);
    const [h1, lead, ...ways] = WORDS[lang];
    assert.equal(textOf(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]), h1, lang);
    assert.equal(textOf(main.match(/<p class="pg-lead">([\s\S]*?)<\/p>/)[1]), lead, lang);
    assert.match(main, /<img src="\/pages\/lighty-cast\.webp" width="505" height="497" alt=""\/>/, lang);
    const cards = [...main.matchAll(/<a href="([^"]*)" class="pg-card pg-door [\w-]+">([\s\S]*?)<\/a>/g)].map(([, href, inner]) => [href, textOf(inner)]);
    assert.deepEqual(cards, [pathFor(lang), sitesUrl(lang), helpUrl(lang)].map((href, at) => [href, ways[at]]), lang);
    // Headings, as the names of the help page's cards are: the footer's come a step under them.
    assert.deepEqual([...main.matchAll(/<h([1-6])\b/g)].map(([, level]) => level), ['1', '2', '2', '2'], lang);
    // The menu, the start button and the whole footer: an address that is gone is no document.
    const t = i18n.getFixedT(lang);
    for (const key of ['nav.start', 'nav.signIn', 'nav.how']) assert.ok(html.includes(`>${t(key).replace(/'/g, '&#x27;')}<`), `${lang}: ${key}`);
    // The language switch opens a language's home: there is no such page in another language.
    const languages = [...html.matchAll(/<a href="([^"]+)" hreflang="(\w+)" lang="\w+"/gi)].map(([, href, l]) => [l, href]);
    assert.deepEqual(languages, [...LANGS, ...LANGS].map((l) => [l, pathFor(l)]), lang);
    for (const words of [h1, lead, ...ways]) assert.doesNotMatch(words, /[\u2014\u2015\u2026]/, `${lang}: ${words}`);
  }
});

test('without scripts it is the Hebrew page, with a line in each of the other languages', async () => {
  for (const lang of LANGS) {
    const lines = (await render(missingData(lang))).match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1];
    assert.equal(!!lines, lang === 'he', lang);
    if (!lines) continue;
    const found = [...lines.matchAll(/<p lang="(\w+)" dir="(\w+)" class="pg-other">([\s\S]*?) ?<a href="([^"]+)">([^<]+)<\/a><\/p>/g)].map(([, l, dir, said, href, link]) => [l, dir, textOf(said).trim(), href, link]);
    assert.deepEqual(found, OTHERS);
  }
});

/** The language the page opens in: `path` is the address that was asked for. */
const picked = (path, { cookie = '', languages = [] } = {}) => {
  let chosen = null;
  const document = { cookie, documentElement: { setAttribute: (name, value) => { assert.equal(name, 'data-lt-lang'); chosen = value; } } };
  new Function('document', 'location', 'navigator', codeOf(PICK))(document, { pathname: path }, { languages });
  return chosen ?? 'he';
};

test("the language: the address's own, then the one chosen before, then the browser's, then Hebrew", () => {
  assert.equal(picked('/abc'), 'he');
  for (const lang of LANGS.filter((l) => l !== 'he')) {
    assert.equal(picked(`/${lang}/abc`), lang);
    assert.equal(picked(`/${lang}/blog/abc/`, { cookie: 'lt_lang=he', languages: ['he-IL'] }), lang, `${lang}: the address first`);
    assert.equal(picked(`/${lang}`), lang);
    assert.equal(picked('/abc', { cookie: `a=1; lt_lang=${lang}; b=2`, languages: ['he'] }), lang, `${lang}: then the cookie`);
    assert.equal(picked('/abc', { cookie: `lt_lang=${lang}` }), lang);
    assert.equal(picked('/abc', { languages: [`${lang}-XX`, 'he'] }), lang, `${lang}: then the browser`);
  }
  // Only a whole folder is a language, and only a language of ours is a choice.
  assert.equal(picked('/environment'), 'he');
  assert.equal(picked('/de/abc'), 'he');
  assert.equal(picked('/abc', { cookie: 'xlt_lang=fr' }), 'he');
  assert.equal(picked('/abc', { cookie: 'lt_lang=de', languages: ['fr'] }), 'fr');
  assert.equal(picked('/abc', { cookie: 'lt_lang=he', languages: ['en-US'] }), 'he');
  // The browser's first language that we have; the old name of Hebrew too.
  assert.equal(picked('/abc', { languages: ['de-DE', 'pt', 'es-MX', 'en'] }), 'es');
  assert.equal(picked('/abc', { languages: ['iw-IL', 'en'] }), 'he');
  assert.equal(picked('/abc', { languages: ['EN-us'] }), 'en');
  assert.equal(picked('/abc', { languages: ['est', 'rup'] }), 'he');
  assert.equal(picked('/abc', { languages: undefined }), 'he');
});

test('the chosen drawing takes the place of the Hebrew one, with its words and its title', () => {
  const page = (chosen, template) => {
    const done = [];
    const html = { lang: 'he', dir: 'rtl', getAttribute: () => chosen, removeAttribute: (name) => done.push(`shown ${name}`) };
    const document = {
      documentElement: html,
      title: 'he',
      querySelector: (selector) => (selector === `template[lang="${chosen}"]` ? template : null),
      getElementById: (id) => ({ remove: () => done.push(`remove ${id}`), replaceWith: (content) => done.push(`${id} is ${content}`) }),
    };
    new Function('document', codeOf(SWAP))(document);
    return { done, state: [html.lang, html.dir, document.title] };
  };
  assert.deepEqual(page('ar', { lang: 'ar', dir: 'rtl', title: 'T', content: 'the Arabic page' }), {
    done: ['remove lt-page-data', 'root is the Arabic page', 'shown data-lt-lang'],
    state: ['ar', 'rtl', 'T'],
  });
  assert.deepEqual(page(null, null), { done: ['shown data-lt-lang'], state: ['he', 'rtl', 'he'] });
});

test('no search engine keeps it', () => {
  assert.match(MISSING_HEAD, /<title>הדף לא נמצא \| Lightor<\/title>/);
  assert.match(MISSING_HEAD, /<meta name="robots" content="noindex" \/>/);
  assert.doesNotMatch(MISSING_HEAD, /canonical|hreflang|og:/);
});

/* ---------- the built file ---------- */

const skip = !(existsSync('dist/404.html') && readFileSync('dist/404.html', 'utf8').includes('<template')) && 'no dist/: run `npm run build` first';

test('the built file: the Hebrew page in place, the other five waiting, each with its own words beside it', { skip }, async () => {
  const html = readFileSync('dist/404.html', 'utf8');
  assert.match(html, /<html lang="he" dir="rtl">/);
  assert.ok(html.includes(MISSING_HEAD));
  assert.ok(html.includes(readFileSync('page.html', 'utf8').match(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0]), 'the letters of its headlines');
  assert.ok(html.indexOf(PICK) < html.indexOf('</head>') && html.indexOf(SWAP) > html.lastIndexOf('</template>'), 'the language is chosen first, and its drawing put in place last');
  const templates = [...html.matchAll(/<template lang="(\w+)" dir="(\w+)" title="([^"]+)">([\s\S]*?)<\/template>/g)];
  assert.deepEqual(templates.map(([, lang, dir, title]) => [lang, dir, decode(title)]), LANGS.filter((l) => l !== 'he').map((lang) => [lang, isRtl(lang) ? 'rtl' : 'ltr', missingTitle(lang)]));
  const drawings = [['he', html.replace(/<template[\s\S]*<\/template>/, '')], ...templates.map(([, lang, , , inner]) => [lang, inner])];
  for (const [lang, drawing] of drawings) {
    const data = missingData(lang);
    assert.equal(mainOf(drawing), mainOf(keepMail(await render(data))), `${lang}: as the browser draws it`);
    assert.equal(drawing.split('<div id="root">').length, 2, lang);
    assert.ok(drawing.includes('<!--email_off--><a href="mailto:support@lightor.app"'), `${lang}: our address, out of reach of Cloudflare`);
    assert.deepEqual([...drawing.matchAll(/<script id="lt-page-data" type="application\/json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json)), [JSON.parse(JSON.stringify(data))], lang);
  }
});

test('it stands at any address: nothing it asks for is relative, nothing it links is missing, and it has Google Analytics and no pixel', { skip }, () => {
  const html = readFileSync('dist/404.html', 'utf8');
  const asked = [...html.matchAll(/ (?:src|href|poster)="([^"]*)"/g)].map(([, address]) => decode(address));
  assert.ok(asked.some((address) => /^\/assets\/page-[\w-]+\.js$/.test(address)), 'its own code');
  assert.deepEqual(asked.filter((address) => !/^(?:\/|https:\/\/|mailto:|#main-content$)/.test(address)), []);
  const files = [...new Set(asked.filter((address) => /^\/[^#?]/.test(address)).map((address) => address.replace(/[#?].*$/, '')))];
  // The list of sites is served by lightor-edge.
  assert.deepEqual(files.filter((path) => !/^\/(?:\w\w\/)?sites$/.test(path) && !existsSync(`dist${path.endsWith('/') ? `${path}index.html` : path}`)), []);
  assert.equal(html.split('<script src="/google-analytics.js" defer></script>').length, 2);
  assert.doesNotMatch(html, /meta-pixel\.js|<!--lt-page|[\u2014\u2015]|EZ\s*Webs/i);
  assert.ok(!hrefsOf(html).some((href) => href.includes('404')), 'nothing leads to it');
  assert.ok(!readFileSync('dist/sitemap.xml', 'utf8').includes('404.html'));
});
