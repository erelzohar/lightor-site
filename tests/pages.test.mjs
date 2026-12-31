import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import sharp from 'sharp';
import { BLOG_LANGS } from '../scripts/blog/languages.mjs';
import { keepMail } from '../scripts/keep-mail.mjs';
import Footer from '../src/components/Footer.tsx';
import Navbar from '../src/components/Navbar.tsx';
import { LIVE_SITES } from '../src/components/liveSites.ts';
import i18n from '../src/i18n/index.ts';
import { LANGS } from '../src/i18n/languages.ts';
import { englishRedirect, versionsOf } from '../src/i18n/pageHead.ts';
import { SUMMARY, localizeHtml } from '../src/i18n/seo.ts';
import { DOCUMENTS, GOOGLE_PLAY_URL, aboutUrl, agentAddUrl, agentUrl, appStoreUrl, dashboardUrl, helpUrl, legalUrl, pricingUrl, registerUrl } from '../src/lib/crossLinks.ts';
import { priceWait } from '../src/lib/priceWait.ts';
import { sitesUrl } from '../src/lib/siteLinks.ts';
import { render } from '../src/pages/entry-server.ts';
import { GUIDES } from '../src/pages/guides.ts';
import { missingData } from '../src/pages/missing.ts';
import { PAGE_IDS, TEXTS, URL_OF, headOf, pageData } from '../src/pages/page.ts';
import { PRICES, keepNames, plain } from '../src/pricing/prices.ts';
import { PRODUCTS } from '../src/products/words.ts';

/**
 * LT-1012: "Help and contact", "About us" and, since LT-1020, the WhatsApp
 * agent's page in six languages, the footer that links them from every page,
 * and our address, which Cloudflare must leave as it is. The dashboard's
 * labels, what Lightor is and the agent's price are written here by hand:
 * what changes by mistake fails. The documents are in
 * documents.test.mjs, the page for an address we do not have in
 * missing.test.mjs. The dist/ checks run after `npm run build`.
 */

const ORIGIN = 'https://lightor.app';
const ADDRESS = 'support@lightor.app';
const MAIL = `mailto:${ADDRESS}`;

/** What each language calls Lightor on the about page (Erel, 2026-12-28: a website builder, not an app). */
const LIGHTOR_IS = {
  he: 'Lightor היא מערכת ישראלית לבניית אתרים',
  en: 'Lightor is an Israeli website builder',
  ar: 'لايتور منصة إسرائيلية لبناء المواقع',
  fr: 'Lightor est une plateforme israélienne de création de sites',
  es: 'Lightor es una plataforma israelí para crear sitios web',
  ru: 'Lightor - израильская платформа для создания сайтов',
};
/** LT-1032: what stands before our address in the footer, and nothing else there (Erel, 2026-12-31). */
const ASK = { he: 'לכל שאלה -', en: 'For any questions -', ar: 'لأي سؤال -', fr: 'Pour toute question -', es: 'Para cualquier pregunta -', ru: 'По всем вопросам -' };
/** The footer's groups. What can be built is linked only in a language that has pages for it. */
const GROUPS = {
  he: ['המוצר', 'מה בונים', 'עזרה', 'מידע'],
  en: ['Product', 'What you can build', 'Help', 'Info'],
  ar: ['المنتج', 'المساعدة', 'معلومات'],
  fr: ['Produit', 'Aide', 'Infos'],
  es: ['Producto', 'Ayuda', 'Información'],
  ru: ['Продукт', 'Помощь', 'Информация'],
};
const BUILD = { he: 'מה בונים', en: 'What you can build' };

/**
 * What the dashboard and the app write on the buttons and pages the answers
 * name (lightor-dashboard, src/i18n/locales/<lang>.json): report, password,
 * site design, save, settings, its "site" tab, domain, notifications, account,
 * account settings, subscription, cancel, delete.
 */
const LABELS = {
  he: ['דיווח על בעיה', 'שכחת סיסמה?', 'עיצוב האתר', 'שמירה ופרסום', 'הגדרות', 'האתר', 'חיבור דומיין', 'התראות', 'חשבון', 'הגדרות חשבון', 'מנוי', 'ביטול מנוי', 'מחיקת חשבון'],
  en: ['Report a problem', 'Forgot password?', 'Site design', 'Save & publish', 'Settings', 'Site', 'Connect a domain', 'Notifications', 'Account', 'Account Settings', 'Subscription', 'Cancel subscription', 'Delete account'],
  ar: ['الإبلاغ عن مشكلة', 'نسيت كلمة المرور؟', 'تصميم الموقع', 'حفظ ونشر', 'الإعدادات', 'الموقع', 'ربط نطاق', 'الإشعارات', 'الحساب', 'إعدادات الحساب', 'الاشتراك', 'إلغاء الاشتراك', 'حذف الحساب'],
  fr: ['Signaler un problème', 'Mot de passe oublié ?', 'Design du site', 'Enregistrer et publier', 'Paramètres', 'Site', 'Connecter un domaine', 'Notifications', 'Compte', 'Paramètres du compte', 'Abonnement', "Annuler l'abonnement", 'Supprimer le compte'],
  es: ['Informar un problema', '¿Olvidaste tu contraseña?', 'Diseño del sitio', 'Guardar y publicar', 'Configuración', 'Sitio', 'Conectar un dominio', 'Notificaciones', 'Cuenta', 'Configuración de la cuenta', 'Suscripción', 'Cancelar suscripción', 'Eliminar cuenta'],
  ru: ['Сообщить о проблеме', 'Забыли пароль?', 'Дизайн сайта', 'Сохранить и опубликовать', 'Настройки', 'Сайт', 'Подключить домен', 'Уведомления', 'Аккаунт', 'Настройки аккаунта', 'Подписка', 'Отменить подписку', 'Удалить аккаунт'],
};

/** The dashboard's mark on a conversation that needs the owner (its whatsappInbox.chip.waiting), named on the agent's page. */
const WAITING = { he: '"מחכה לכם"', en: '"Waiting for you"', ar: '"بانتظاركم"', fr: '«\u00a0Vous attend\u00a0»', es: '"Te espera"', ru: '«Ждёт вас»' };
/** The agent's month as each language writes it, in shekels and in dollars, and the prices each page is drawn with. */
const AGENT_SHEKELS = { he: '₪64.90', en: '₪64.90', ar: '64.90\u00a0₪', fr: '64,90\u00a0₪', es: '64,90\u00a0₪', ru: '64,90\u00a0₪' };
const AGENT_DRAWN = { he: '₪64.90', ar: '64.90\u00a0₪', ru: '64,90\u00a0₪', en: '$20.90', fr: '$20.90', es: '$20.90' };

/** The eighteen pages. */
const PAGES = PAGE_IDS.flatMap((id) => LANGS.map((lang) => ({ id, lang, where: `${lang} ${id}`, path: URL_OF[id](lang), data: pageData(id, lang), text: TEXTS[lang][id] })));

/** Every text of a value: a text by itself, or all those inside a list or an object. */
const wordsOf = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(wordsOf) : []);
/** A page's words as the reader meets them. An answer's `links` are names of links; the words of a link to a guide are on the page that has the guides; which dollars the agent's price is in is for a Canadian alone, and the `lang` of a customer's message is no word. */
const wordsOn = ({ seo: _seo, faq, links, cad: _cad, acts, ...text }, hasGuides) => [
  ...wordsOf(text),
  ...(acts ? wordsOf([acts.title, acts.items.map(({ ask, title, text: said }) => [ask, title, said])]) : []),
  ...(faq ? wordsOf([faq.title, faq.ask, faq.home, faq.items.map(({ q, a }) => [q, a])]) : []),
  ...Object.entries(links ?? {}).flatMap(([name, words]) => (hasGuides || !name.startsWith('guide') ? [words] : [])),
];

/** HTML as a reader sees it: no tags, entities as characters, no invisible marks. */
const decode = (html) => html.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const shown = (html, between = '') => plain(decode(html.replace(/<[^>]+>/g, between)));

const part = (tag) => (html) => html.match(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`))[0];
const barOf = part('nav');
const mainOf = part('main');
/** The site's own footer: a document's text can have one too. */
const footerOf = (html) => html.match(/<footer class="lt-foot [\s\S]*?<\/footer>/)[0];
const hrefsOf = (html) => [...html.matchAll(/<a\b[^>]*? href="([^"]*)"/g)].map(([, href]) => decode(href));

/** An address of ours in the open, and not only "@lightor.app": the footer links tiktok.com/@lightor.app. */
const OPEN_ADDRESS = /[\w.+-]+@lightor\.app/;
/** Eight digits or more, however they are written: +1 (888) 000-0000, 03-0000000. */
const PHONE = /\d(?:[\s().\-\u2010-\u2015]*\d){7}/;
/** What no reader of a page or a footer may meet: a company's name, a number to call. */
const namesNoOne = (html, where) => {
  assert.doesNotMatch(html, /EZ\s*Webs/i, `${where}: a company's name`);
  assert.doesNotMatch(html, /href="(?:tel|sms|whatsapp):|wa\.me\/|api\.whatsapp\.com/i, `${where}: a link to a phone`);
  assert.doesNotMatch(shown(html, ' '), PHONE, `${where}: a phone number`);
};

/* ---------- the words ---------- */

test('the six languages have the same answers, facts, promises and links', () => {
  const shape = (value) => (typeof value === 'string' ? 'text' : Array.isArray(value) ? value.map(shape) : Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])])));
  for (const lang of LANGS) {
    const { help, about, agent } = TEXTS[lang];
    assert.deepEqual(shape(TEXTS[lang]), shape(TEXTS.en), lang);
    assert.deepEqual(help.faq.items.map(({ links }) => links), TEXTS.en.help.faq.items.map(({ links }) => links), `${lang}: the answers' links`);
    assert.equal(new Set(help.faq.items.map(({ q }) => q)).size, help.faq.items.length, `${lang}: no question twice`);
    assert.equal(about.promises.items.length, 4, lang);
    const { chat, acts, owner, how, price, faq } = agent;
    assert.deepEqual([chat.times, acts.items, owner.items, how.steps, price.points, faq.items].map((items) => items.length), [3, 6, 3, 3, 4, 8], `${lang}: the agent's page`);
    // Only the last customer writes in another language than the page's.
    assert.deepEqual(acts.items.map((act) => act.lang), [undefined, undefined, undefined, undefined, undefined, lang === 'en' ? 'es' : 'en'], lang);
    assert.equal(new Set(faq.items.map(({ q }) => q)).size, faq.items.length, `${lang}: no question about the agent twice`);
  }
});

test('no text is empty, or has a long dash, three dots in one or a name left to fill; none is about size or an AI model', () => {
  const size = /small[- ]business|עסק(?:ים)? קטנ?(?:ים)?\b|petites? entreprises?|peque[ñn][oa]s? (?:negocio|empresa)|мал(?:ый|ого|ому|ым|ом) бизнес|(?:الأعمال|المشاريع|الشركات) الصغيرة/i;
  for (const { where, data } of PAGES) {
    for (const words of [...wordsOf(data.text), ...wordsOf(data.guides), ...wordsOf(data.sites)]) {
      assert.ok(words.trim(), `${where}: an empty text`);
      assert.doesNotMatch(words, /[{}\u2014\u2015\u2026]|\s\u2013\s/, `${where}: ${words}`);
      assert.doesNotMatch(words, size, `${where}: ${words}`);
      assert.doesNotMatch(words, /\bGPT|Gemini|Claude|OpenAI|Anthropic/i, `${where}: ${words}`);
    }
  }
});

/** The title and the description as they are printed: a price in them is written in. */
const seoOf = ({ text: { seo } }) => ({ title: plain(seo.title), description: plain(seo.description) });

test('the title fits a search result, and so does the description', () => {
  for (const { where, data } of PAGES) {
    const { title, description } = seoOf(data);
    assert.ok(title.length <= 60, `${where}: a title of ${title.length}`);
    assert.match(title, / \| Lightor$/, where);
    assert.ok(description.length >= 70 && description.length <= 170, `${where}: a description of ${description.length}`);
  }
});

test("a button or a page the answers name is called what the dashboard calls it", () => {
  for (const lang of LANGS) {
    const { report, faq } = TEXTS[lang].help;
    const named = [...wordsOf([report.text, faq.items.map(({ a }) => a)]).join('\n').matchAll(/"([^"]+)"|«\s*([^»]+?)\s*»/g)].map(([, straight, angled]) => (straight ?? angled).replace(/\u00a0/g, ' '));
    assert.deepEqual([...new Set(named)].sort(), [...LABELS[lang]].sort(), lang);
    assert.ok(TEXTS[lang].agent.owner.items[2].text.includes(WAITING[lang]), `${lang}: ${TEXTS[lang].agent.owner.items[2].text}`);
  }
});

test('Lightor is the same thing on the about page and in its search result, and the footer only gives the address', () => {
  for (const lang of LANGS) {
    const { lead, seo } = TEXTS[lang].about;
    assert.ok(lead.startsWith(LIGHTOR_IS[lang]), `${lang}: ${lead}`);
    // French makes it one sentence there: "Lightor, plateforme israélienne de création de sites ...".
    assert.ok(seo.description.startsWith(LIGHTOR_IS[lang]) || lang === 'fr', `${lang}: ${seo.description}`);
    assert.equal(i18n.getFixedT(lang)('footer.ask'), ASK[lang], lang);
  }
  assert.match(TEXTS.fr.about.seo.description, /^Lightor, plateforme israélienne de création de sites /);
  assert.match(readFileSync('public/llms.txt', 'utf8'), /^- Lightor is an Israeli website builder\.$/m);
});

/* ---------- the drawn pages ---------- */

test('the drawn page of each language: one heading and every word, on violet', async () => {
  for (const { id, where, data, text } of PAGES) {
    const main = mainOf(await render(data));
    assert.equal(main.match(/<h1\b/g).length, 1, where);
    assert.equal(shown(main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]), text.h1, where);
    const levels = [...main.matchAll(/<h([1-6])\b/g)].map(([, level]) => Number(level));
    assert.ok(levels.every((level, at) => level <= (levels[at - 1] ?? 0) + 1), `${where}: a heading level is skipped in ${levels}`);
    assert.match(main, new RegExp(`^<main[^>]*><div class="pg pg-${id}"><header class="pg-top">`), `${where}: the violet top comes first`);
    const page = shown(main);
    // The agent's page keeps "Lightor Max" on one line.
    for (const words of wordsOn(text, !!data.guides)) assert.ok(page.includes(id === 'agent' ? plain(keepNames(words)) : words), `${where}: "${words}" is not on the page`);
  }
});

test('the links of the help page, in their order: in its language, the guides in Hebrew only', async () => {
  const guides = [
    ...['calendar', 'booking-setup', 'leads', 'site-editor', 'lighty-chat', 'customers', 'owner-alerts', 'connect-domain'],
    ...['build-a-site-with-lighty', 'site-settings', 'blog-with-lighty'],
  ].map((name) => `/blog/guide-${name}/`);
  const [dashboard, register] = ['dashboard', 'register'].map((app) => (lang) => `https://${app}.lightor.app/?lang=${lang}`);
  const expected = (lang) =>
    lang === 'he'
      ? [MAIL, register('he'), dashboard('he'), ...guides, dashboard('he'), '/blog/guide-site-editor/', '/blog/guide-connect-domain/', '/blog/guide-owner-alerts/', '/pricing.html', '/refund.html', '/data-deletion.html', MAIL, '/#faq']
      : [MAIL, register(lang), dashboard(lang), dashboard(lang), `/${lang}/pricing/`, `/${lang}/refund/`, `/${lang}/data-deletion/`, MAIL, `/${lang}/#faq`];
  for (const lang of LANGS) {
    const main = mainOf(await render(pageData('help', lang)));
    assert.deepEqual(hrefsOf(main), expected(lang), lang);
    assert.equal(shown(main).includes(GUIDES.title), lang === 'he', `${lang}: the guides`);
    // The first answer is open, the rest wait for a tap.
    assert.deepEqual([...main.matchAll(/<details\b([^>]*)>/g)].map(([, attributes]) => / open=""/.test(attributes)), TEXTS[lang].help.faq.items.map((_, at) => at === 0), lang);
  }
});

test('the links of the about page: our address, the two stores, and four sites of customers', async () => {
  for (const lang of LANGS) {
    const sites = LIVE_SITES[lang].filter(({ example }) => !example).slice(0, 4);
    assert.equal(sites.length, 4, lang);
    const main = mainOf(await render(pageData('about', lang)));
    assert.deepEqual(hrefsOf(main), [MAIL, appStoreUrl(lang), GOOGLE_PLAY_URL, sitesUrl(lang), ...sites.map(({ sub }) => `https://${sub}.lightor.app`)], lang);
    for (const { name, about } of sites) assert.ok(shown(main).includes(name + about), `${lang}: ${name}, ${about}`);
  }
});

test("the links of the agent's page: a site to begin with twice, the dashboard's page where the agent is added once, our address, and no store", async () => {
  for (const lang of LANGS) {
    const main = mainOf(await render(pageData('agent', lang)));
    assert.deepEqual(hrefsOf(main), [registerUrl(lang), agentAddUrl(lang), registerUrl(lang), MAIL], lang);
    assert.deepEqual([registerUrl(lang), agentAddUrl(lang)], [`https://register.lightor.app/?lang=${lang}`, `https://dashboard.lightor.app/whatsapp?lang=${lang}`]);
    // The button in the opening: the bar's own on a phone waits for it to leave the screen.
    assert.match(main, new RegExp(`<a id="opening-start" href="${registerUrl(lang).replace(/[.?]/g, '\\$&')}"`), lang);
    assert.deepEqual([...main.matchAll(/<details\b([^>]*)>/g)].map(([, attributes]) => / open=""/.test(attributes)), [true, false, false, false, false, false, false, false], lang);
  }
});

test("the agent's price is the one of the visitor's country, twice, and says which dollars it is in once, to a Canadian", async () => {
  // As the page itself chooses: the country's prices, or the ones it was drawn with.
  assert.match(readFileSync('src/pages/AgentPage.tsx', 'utf8'), /agentPrice\(useCountryPrices\(\)\?\.plans \?\? plans\)/);
  const amount = /<b class="lt-amount">([^<]*)<\/b>/g;
  for (const lang of LANGS) {
    const data = pageData('agent', lang);
    const { cad } = data.text;
    const drawn = mainOf(await render(data));
    assert.deepEqual([...drawn.matchAll(amount)].map(([, price]) => price), [AGENT_DRAWN[lang], AGENT_DRAWN[lang]], lang);
    assert.ok(seoOf(data).description.includes(AGENT_DRAWN[lang]), `${lang}: ${seoOf(data).description}`);
    for (const [country, price] of [['il', AGENT_SHEKELS[lang]], ['us', '$20.90'], ['ca', '$28.60']]) {
      const where = `${lang}, ${country}`;
      const main = mainOf(await render({ ...data, plans: PRICES[country].plans }));
      assert.deepEqual([...main.matchAll(amount)].map(([, shownPrice]) => shownPrice), [price, price], where);
      const dollars = `<small>${cad}</small>`;
      assert.equal(main.split(cad).length - 1, country === 'ca' ? 1 : 0, where);
      assert.equal(main.includes(dollars), country === 'ca', where);
      // Nothing else on the page changes with the country.
      const rest = (page) => page.replace(dollars, '').replace(amount, '');
      assert.equal(rest(main), rest(drawn), where);
    }
  }
});

test("the agent's page says he can answer on the owner's own number, and never that he writes first or costs something else in the stores", async () => {
  const yes = { he: 'כן, ', en: 'Yes, ', ar: 'نعم، ', fr: 'Oui, ', es: 'Sí, ', ru: 'Да, ' };
  const no = { he: 'לא. ', en: 'No. ', ar: 'لا. ', fr: 'Non. ', es: 'No. ', ru: 'Нет. ' };
  for (const lang of LANGS) {
    const { faq } = TEXTS[lang].agent;
    // LT-1035: can I connect the number I already have (the one in WhatsApp Business), and what changes in that app; does it write to customers first.
    for (const [at, start] of [[0, yes[lang]], [5, no[lang]]]) assert.ok(faq.items[at].a[0].startsWith(start), `${lang}: ${faq.items[at].q} ${faq.items[at].a[0]}`);
    for (const at of [0, 1]) assert.ok(faq.items[at].a[0].includes('WhatsApp Business'), `${lang}: ${faq.items[at].q} ${faq.items[at].a[0]}`);
    assert.doesNotMatch(shown(mainOf(await render(pageData('agent', lang))), ' '), /App Store|Google Play|74[.,]90|24[.,]99|32[.,]99/, lang);
  }
});

test('each guide on the help page is a post of the blog', () => {
  for (const { slug } of [...GUIDES.cards, ...GUIDES.links]) {
    const file = `blog/posts/${slug}.md`;
    assert.ok(existsSync(file), file);
    assert.doesNotMatch(readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1], /^draft:\s*true\s*$/m, `${file} is a draft`);
  }
});

test("the pages' own pictures are there, in the size the page says, and say nothing to a screen reader", async () => {
  const drawn = new Set();
  const first = { help: '/pages/lighty-cheer.webp', about: '/pages/lightor-logo.webp', agent: '/pages/agent-lighty.webp', missing: '/pages/lighty-cast.webp' };
  for (const { id, where, data } of [...PAGES, { id: 'missing', where: 'the 404', data: missingData('en') }]) {
    const pictures = [...mainOf(await render(data)).matchAll(/<img\b[^>]*>/g)];
    for (const [at, [img]] of pictures.entries()) {
      const { src, width, height, alt } = Object.fromEntries([...img.matchAll(/ ([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
      assert.equal(alt, '', `${where}: ${src}`);
      // First the one in the top's arch: Lighty, or our logo on the about page. Everything after it waits until it is near, the same Lighty again too.
      if (at === 0) assert.equal(src, first[id], where);
      assert.equal(/ loading="lazy"/.test(img), at > 0, `${where}: ${src}`);
      if (drawn.has(src)) continue;
      drawn.add(src);
      const file = await sharp(join('public', src.replace(/\?.*$/, ''))).metadata();
      assert.deepEqual([file.width, file.height], [Number(width), Number(height)], src);
    }
  }
  const files = readdirSync('public/pages').filter((name) => !name.startsWith('.'));
  assert.deepEqual([...drawn].filter((src) => src.startsWith('/pages/')).sort(), files.map((name) => `/pages/${name}`).sort(), 'every picture in public/pages is on a page');
});

/* ---------- who we are, and how to reach us ---------- */

test('the pages and the footer name no company and no phone, and an address only as a link', async () => {
  for (const { where, data } of PAGES) {
    const html = await render(data);
    for (const [what, piece] of [['the page', mainOf(html)], ['its footer', footerOf(html)]]) {
      namesNoOne(piece, `${where}, ${what}`);
      const links = piece.match(/<a\b[^>]* href="mailto:[^"]*"[^>]*>[\s\S]*?<\/a>/g);
      assert.ok(links?.length, `${where}, ${what}: our address`);
      for (const link of links) assert.match(link, new RegExp(`^<a href="${MAIL}"[^>]*>(?:<span>[^<]+</span>)?<bdi dir="ltr">${ADDRESS}</bdi></a>$`), `${where}, ${what}`);
      assert.doesNotMatch(links.reduce((rest, link) => rest.replace(link, ''), piece), OPEN_ADDRESS, `${where}, ${what}: an address outside its link`);
    }
  }
});

test('the footer: its groups, every link it has a name for, these pages, and under them what Lightor is with our address', async () => {
  for (const lang of LANGS) {
    await i18n.changeLanguage(lang);
    const html = renderToString(createElement(Footer, { home: '/' }));
    const groups = [...html.matchAll(/<nav aria-label="([^"]*)">([\s\S]*?)<\/nav>/g)].map(([, name, links]) => ({ name: decode(name), links }));
    assert.deepEqual(groups.map(({ name }) => name), GROUPS[lang], lang);
    const names = groups.flatMap(({ links }) => [...links.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map(([, name]) => shown(name)));
    // The data deletion instructions are linked from the documents' own footer only.
    const { 'data-deletion': deletion, ...links } = i18n.getResourceBundle(lang, 'translation').footer.links;
    assert.ok(deletion && !names.includes(deletion), lang);
    assert.deepEqual(names.sort(), Object.values(links).sort(), `${lang}: no link is lost`);
    assert.deepEqual(hrefsOf(groups.at(-1).links), DOCUMENTS.filter((name) => name !== 'data-deletion').map((name) => legalUrl(name, lang, ORIGIN)), lang);
    // The agent's page is once in it: last of what can be built, or after the prices where a language has no such group. The documents' footer sells nothing.
    const [product, build] = groups.map(({ links: inGroup }) => hrefsOf(inGroup));
    assert.ok(!GROUPS[lang].includes(BUILD[lang]) || build.at(-1) === agentUrl(lang, ORIGIN), `${lang}: ${build}`);
    assert.ok(GROUPS[lang].includes(BUILD[lang]) || product[product.indexOf(pricingUrl(lang, ORIGIN)) + 1] === agentUrl(lang, ORIGIN), `${lang}: ${product}`);
    assert.equal(hrefsOf(html).filter((href) => href === agentUrl(lang, ORIGIN)).length, 1, lang);
    assert.ok(!hrefsOf(renderToString(createElement(Footer, { home: '/', quiet: true }))).includes(agentUrl(lang, ORIGIN)), lang);
    const help = groups.at(-2);
    assert.deepEqual(hrefsOf(help.links), [helpUrl(lang, ORIGIN), aboutUrl(lang, ORIGIN), '/#faq', registerUrl(lang), dashboardUrl(lang)], lang);
    const [ask, copyright] = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(([, words]) => shown(words));
    assert.equal(ask, `${ASK[lang]} ${ADDRESS}`, lang);
    assert.match(copyright, /^© \d{4} /, lang);
    namesNoOne(html, `${lang} footer`);
  }
});

test('the build marks each link to our address as one Cloudflare leaves alone, once', () => {
  const link = `<a href="${MAIL}" class="pg-mail"><span>Write to us</span><bdi dir="ltr">${ADDRESS}</bdi></a>`;
  const page = `<p>One ${link}, two <a href="/x/">x</a> ${link}</p>`;
  const kept = `<p>One <!--email_off-->${link}<!--/email_off-->, two <a href="/x/">x</a> <!--email_off-->${link}<!--/email_off--></p>`;
  assert.equal(keepMail(page), kept);
  assert.equal(keepMail(kept), kept, 'a page that passes twice is marked once');
  assert.equal(keepMail('<p>No address here</p>'), '<p>No address here</p>');
});

/* ---------- the bar ---------- */

test('the bar is white on these pages alone and has no item for them, and its language switch stays on the page', async () => {
  const bar = (current) => renderToString(createElement(Navbar, { darkMode: false, toggleDarkMode: () => {}, current }));
  const isWhite = (html) => /^<nav\b[^>]* data-on="violet"/.test(html);
  for (const { id, where, data } of PAGES) {
    const html = barOf(await render(data));
    assert.ok(isWhite(html), where);
    assert.doesNotMatch(html, / aria-current="page"/, where);
    // Every language twice: in the wide bar's list and in the phone's menu.
    const languages = [...html.matchAll(/<a href="([^"]+)" hreflang="(\w+)" lang="\w+"/gi)].map(([, href, lang]) => [lang, href]);
    assert.deepEqual(languages, [...LANGS, ...LANGS].map((lang) => [lang, URL_OF[id](lang)]), where);
  }
  for (const lang of LANGS) {
    await i18n.changeLanguage(lang);
    for (const current of [undefined, 'pricing', 'blog']) {
      const html = bar(current);
      assert.ok(!isWhite(barOf(html)), `${lang}, ${current}`);
      // These pages are linked from the footer only (Erel, 2026-12-28, and of the agent's 2026-12-29).
      for (const { path } of PAGES) assert.ok(!html.includes(`href="${path}"`), `${lang}, ${current}: ${path}`);
    }
  }
});

/* ---------- the head ---------- */

test('the addresses: Hebrew has the short ones, the others are under their folder', () => {
  assert.deepEqual(LANGS.map((lang) => helpUrl(lang)), ['/en/support/', '/support.html', '/ar/support/', '/fr/support/', '/es/support/', '/ru/support/']);
  assert.deepEqual(LANGS.map((lang) => aboutUrl(lang)), ['/en/about/', '/about/', '/ar/about/', '/fr/about/', '/es/about/', '/ru/about/']);
  assert.deepEqual(LANGS.map((lang) => agentUrl(lang)), ['/en/whatsapp-agent/', '/whatsapp-agent/', '/ar/whatsapp-agent/', '/fr/whatsapp-agent/', '/es/whatsapp-agent/', '/ru/whatsapp-agent/']);
});

/** [hreflang, href] of every version a head or a sitemap entry names. */
const alternatesOf = (text) => [...text.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([\w-]+)" href="([^"]+)" \/>/g)].map(([, lang, href]) => [lang, href]);
/** The sitemap's entries, by address. */
const entriesOf = (file) => [...readFileSync(file, 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [entry.match(/<loc>([^<]+)</)[1], entry]);

test("a page's six versions name each other, with English as x-default, in the head and in the sitemap", () => {
  const sitemap = entriesOf('public/sitemap.xml');
  for (const { id, lang, where, path, data } of PAGES) {
    const url = ORIGIN + path;
    const { title, description } = seoOf(data);
    const versions = versionsOf(URL_OF[id]);
    assert.deepEqual(versions, [...LANGS.map((lang) => [lang, ORIGIN + URL_OF[id](lang)]), ['x-default', ORIGIN + URL_OF[id]('en')]], where);
    const head = headOf(data);
    assert.deepEqual(alternatesOf(head), versions, `${where}: the same list on every page`);
    assert.ok(head.includes(`<link rel="canonical" href="${url}" />`), where);
    assert.deepEqual([...head.matchAll(/<title>([^<]*)<\/title>/g)].map(([, printed]) => decode(printed)), [title], where);
    for (const name of ['name="description"', 'property="og:description"', 'name="twitter:description"']) assert.equal(decode(head.match(new RegExp(`<meta ${name} content="([^"]*)"`))[1]), description, `${where}: ${name}`);
    // LT-1020: only the agent's page has a price that may have to wait for the visitor's own.
    assert.equal(head.includes(priceWait(lang)), id === 'agent', `${where}: the prices wait`);
    const entries = sitemap.filter(([loc]) => loc === url);
    assert.equal(entries.length, 1, `${where}: once in the sitemap`);
    assert.deepEqual(alternatesOf(entries[0][1]).sort(), [...versions].sort(), `${where}: the same list in the sitemap`);
  }
});

test('the structured data: the page, Lightor without a person, a company, a phone or a street, and the questions word for word', async () => {
  const types = { help: ['ContactPage', 'FAQPage', 'BreadcrumbList'], about: ['AboutPage', 'BreadcrumbList'], agent: ['WebPage', 'FAQPage', 'BreadcrumbList'] };
  const names = { help: 'support', about: 'about', agent: 'agent' };
  const lightor = { '@type': 'Organization', '@id': 'https://lightor.app/#organization', name: 'Lightor', url: 'https://lightor.app/' };
  for (const { id, lang, where, path, data, text } of PAGES) {
    const url = ORIGIN + path;
    const head = headOf(data);
    const found = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    assert.deepEqual(found.map((item) => item['@type']), types[id], where);
    const [page] = found;
    const { title, description } = seoOf(data);
    assert.deepEqual([page.url, page.inLanguage, page.name, page.description], [url, lang, title, description], where);
    // The whole of it: anything more, a name or an address, fails here. The agent's page is about the agent: Lightor is its publisher alone.
    assert.deepEqual(page.publisher, lightor, where);
    assert.deepEqual(
      id === 'help' ? page.about : page.mainEntity,
      id === 'agent'
        ? undefined
        : {
            ...lightor,
            logo: { '@type': 'ImageObject', url: 'https://lightor.app/lightor192.png', width: 192, height: 192 },
            email: ADDRESS,
            contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: ADDRESS, url: helpUrl(lang, ORIGIN), availableLanguage: [...LANGS] },
          },
      where
    );
    const kinds = JSON.stringify(found).match(/"@type":"\w+"/g).map((kind) => kind.slice(9, -1));
    assert.ok(!kinds.includes('Person'), where);
    assert.deepEqual(found.at(-1).itemListElement.map(({ item }) => item), [`${ORIGIN}${lang === 'he' ? '/' : `/${lang}/`}`, url], where);
    assert.equal(found.at(-1).itemListElement[1].name, i18n.getFixedT(lang)(`footer.links.${names[id]}`), where);
    assert.doesNotMatch(head, /[\u2060\u2066\u2069]|Lightor\u00a0/, `${where}: no invisible marks`);
    assert.doesNotMatch(head, /EZ\s*Webs/i, where);

    if (!text.faq) continue;
    const drawn = [...(await render(data)).matchAll(/<details[\s\S]*?<\/details>/g)].map(([card]) => ({
      name: shown(card.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)[1]),
      // The answer's paragraphs, not the line of links after them. "Lightor Max" is kept on one line on the page alone.
      text: [...card.matchAll(/<p class="(?:mt-3 )?leading-relaxed">([\s\S]*?)<\/p>/g)].map(([, paragraph]) => shown(paragraph).replace(/Lightor\u00a0/g, 'Lightor ')).join(' '),
    }));
    assert.deepEqual(found[1].mainEntity.map(({ name, acceptedAnswer }) => ({ name, text: acceptedAnswer.text })), drawn, where);
    assert.equal(drawn.length, text.faq.items.length, where);
  }
});

test("the home page tells of the same Lightor, and sends to its language's help page", () => {
  const source = readFileSync('index.html', 'utf8');
  assert.doesNotMatch(source, /EZ\s*Webs|legalName/i);
  for (const lang of LANGS) {
    const html = localizeHtml(source, lang);
    const found = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
    const organization = found.flatMap((data) => data['@graph'] ?? [data]).find((item) => item['@type'] === 'Organization');
    assert.equal(organization['@id'], 'https://lightor.app/#organization', lang);
    assert.equal(organization.contactPoint.url, helpUrl(lang, ORIGIN), lang);
    assert.deepEqual(['address', 'telephone', 'founder'].filter((key) => key in organization), [], lang);
    // The words a reader without scripts gets link these pages, the agent's right after the prices and by the footer's name.
    const summary = html.match(/<noscript>[\s\S]*<\/noscript>/)[0];
    for (const url of [helpUrl(lang, ORIGIN), aboutUrl(lang, ORIGIN), agentUrl(lang, ORIGIN)]) assert.equal(summary.split(`href="${url}"`).length, 2, `${lang}: ${url}`);
    assert.equal(hrefsOf(summary)[hrefsOf(summary).indexOf(pricingUrl(lang, ORIGIN)) + 1], agentUrl(lang, ORIGIN), lang);
    assert.equal(SUMMARY[lang].links.agent, i18n.getFixedT(lang)('footer.links.agent'), lang);
  }
});

test('an old link to the English part of the support page opens the English page, and keeps its query', () => {
  const code = englishRedirect(helpUrl('en')).match(/^<script>(.*)<\/script>$/)[1];
  const opened = (link) => {
    const { search, hash } = new URL(link, ORIGIN);
    const pages = [];
    new Function('location', code)({ search, hash, replace: (url) => pages.push(url) });
    return pages;
  };
  assert.deepEqual(opened('/support.html#english'), ['/en/support/']);
  assert.deepEqual(opened('/support.html?utm_source=app#english'), ['/en/support/?utm_source=app']);
  for (const link of ['/support.html', '/support.html?utm_source=app', '/support.html#main-content']) assert.deepEqual(opened(link), [], link);
});

/* ---------- the built site ---------- */

/** The built file of an address: /en/support/ and /support.html alike. */
const fileOf = (path) => join('dist', path.endsWith('/') ? `${path}index.html` : path);
const skip = !PAGES.every(({ path }) => existsSync(fileOf(path))) && 'no dist/: run `npm run build` first';

/** Every built page, by its file. */
const builtPages = () =>
  readdirSync('dist', { recursive: true })
    .filter((name) => name.endsWith('.html'))
    .map((name) => [join('dist', name), readFileSync(join('dist', name), 'utf8')]);
const isFramed = (html) => html.includes('<footer class="lt-foot ');

test('the built pages: each in its language, with its own words beside it, and the old link followed from the Hebrew help page only', { skip }, async () => {
  for (const { id, lang, where, path, data } of PAGES) {
    const html = readFileSync(fileOf(path), 'utf8');
    assert.match(html, new RegExp(`<html lang="${lang}" dir="${['he', 'ar'].includes(lang) ? 'rtl' : 'ltr'}">`), where);
    assert.equal(/<head>\s*<script>if\(location\.hash===/.test(html), id === 'help' && lang === 'he', `${where}: the redirect, first in the head`);
    // One page, one language: nothing of the other pages or of another language.
    assert.deepEqual(JSON.parse(html.match(/<script id="lt-page-data" type="application\/json">([\s\S]*?)<\/script>/)[1]), JSON.parse(JSON.stringify(data)), where);
    assert.ok(html.includes(headOf(data)), `${where}: its head`);
    assert.equal(mainOf(html), mainOf(keepMail(await render(data))), `${where}: as the browser draws it`);
    assert.doesNotMatch(html, /<!--lt-page/, `${where}: a mark left in it`);
    assert.doesNotMatch(html, /[\u2014\u2015]/, `${where}: a long dash`);
    // The whole file, its comments and data too.
    assert.doesNotMatch(html, /EZ\s*Webs|\berel\b/i, `${where}: a name`);
  }
  assert.ok(!existsSync('dist/page.html'), 'the empty shell is no page of the site');
  const sitemap = entriesOf('dist/sitemap.xml').map(([loc]) => loc);
  for (const { where, path } of PAGES) assert.equal(sitemap.filter((loc) => loc === ORIGIN + path).length, 1, `${where}: once in the built sitemap`);
});

test('every page of our own that these pages and the footer link is in the built site', { skip }, () => {
  for (const { where, path } of PAGES) {
    const html = readFileSync(fileOf(path), 'utf8');
    const linked = hrefsOf(html).map((href) => new URL(href, ORIGIN)).filter(({ origin }) => origin === ORIGIN);
    // The list of sites is served by lightor-edge.
    const missing = linked.map(({ pathname }) => pathname).filter((pathname) => !/^\/(?:\w\w\/)?sites$/.test(pathname) && !existsSync(fileOf(pathname)));
    assert.deepEqual(missing, [], where);
  }
});

test('in every page of the frame our address is out of reach of Cloudflare: always a link, always between its two comments', { skip }, () => {
  const framed = builtPages().filter(([, html]) => isFramed(html));
  const known = [...PAGES.map(({ path }) => path), '/', '/en/', '/pricing.html', '/ru/pricing/', '/blog/', '/booking-system/', '/en/ai-website-builder/'].map(fileOf);
  assert.deepEqual(known.filter((file) => !framed.some(([name]) => name === file)), [], 'pages of the frame that were not found');
  assert.ok(framed.length > 80, `${framed.length} pages`);
  for (const [file, html] of framed) {
    const body = html.replace(/<head>[\s\S]*?<\/head>|<noscript\b[\s\S]*?<\/noscript>|<script\b[\s\S]*?<\/script>/g, '');
    assert.ok(body.includes(`<!--email_off--><a href="${MAIL}"`), `${file}: the footer's address`);
    assert.doesNotMatch(body.replace(/<!--email_off-->[\s\S]*?<!--\/email_off-->/g, ''), OPEN_ADDRESS, file);
    namesNoOne(footerOf(body), file);
  }
});

test('in the built site the bar is white on the pages that open on violet alone, and only the documents and the pricing page name the company', { skip }, () => {
  const pages = builtPages();
  const white = pages.filter(([, html]) => / data-on="violet"/.test(html)).map(([file]) => file);
  const documents = (names) => names.flatMap((name) => LANGS.map((lang) => legalUrl(name, lang)));
  const products = Object.entries(PRODUCTS).flatMap(([lang, pages]) => Object.keys(pages).map((slug) => `/${lang === 'he' ? '' : `${lang}/`}${slug}/`));
  // LT-1027: and the blog's page, in each language that has one.
  const blogs = BLOG_LANGS.map(({ base }) => base);
  assert.deepEqual(white.sort(), [...PAGES.map(({ path }) => path), ...products, ...blogs, ...documents(DOCUMENTS), '/404.html'].map(fileOf).sort());
  const named = pages.filter(([, html]) => /EZ\s*Webs/i.test(html)).map(([file]) => file);
  const allowed = [...documents(DOCUMENTS.filter((name) => name !== 'data-deletion')), '/pricing.html', ...LANGS.filter((lang) => lang !== 'he').map((lang) => `/${lang}/pricing/`)].map(fileOf);
  assert.deepEqual(named.filter((file) => !allowed.includes(file)), []);
  assert.doesNotMatch(readFileSync('dist/llms.txt', 'utf8'), /EZ\s*Webs/i);
});

/* ---------- the style ---------- */

test('no size on these pages is in px, and nothing on them moves but the drawers', () => {
  for (const file of ['src/pages/pages.css', 'src/pages/agent.css', 'src/components/how-panel.css', 'src/components/question-lines.css', 'src/components/until-fonts.css', 'src/blog/subjects.css']) {
    const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(css, /\d\s*px\b/, file);
    // LT-1036: how a drawer moves is said once, in src/index.css (tests/drawers.test.mjs). Here only where it is closed, and that it begins to close at once.
    const still = css.replace(/^ *\S[^{}\n]*:not\([^{}\n]*\[?open\]\)[^{}\n]* \{ grid-template-rows: minmax\(0, 0fr\);[^{}]*\}$/gm, (rule) => rule.replace('transition-delay: 0s;', ''));
    assert.doesNotMatch(still, /animation|transition|@keyframes/, file);
  }
});

test("a question's line on the agent's page, which stands closer to the next one, is as tall as a thumb needs, open too", () => {
  const agent = readFileSync('src/pages/agent.css', 'utf8');
  const lines = readFileSync('src/components/question-lines.css', 'utf8');
  const size = (css, rule) => Number(css.match(rule)[1]);
  const title = size(lines, /lt-lines h3 \{[^}]*font-size: ([\d.]+)rem/) * size(agent, /lt-lines h3 \{[^}]*line-height: ([\d.]+)/);
  const around = size(agent, /lt-lines summary \{ padding-block: ([\d.]+)rem/);
  const underOpen = size(agent, /details\[open\] > summary \{ padding-bottom: ([\d.]+)rem/);
  assert.ok(around + title + around >= 2.75, `closed: ${around + title + around}rem`);
  assert.ok(around + title + underOpen >= 2.75, `open: ${around + title + underOpen}rem`);
});

test("what stands in for the letters until they arrive is written once, comes from the device, and is on the home, on the agent's page, on the prices, on the product pages and on the blog's page", { skip }, () => {
  const faces = readFileSync('src/components/until-fonts.css', 'utf8').match(/^@font-face .*$/gm);
  const written = new Set(faces.map((face) => face.match(/font-family: '(Until [^']+)'/)[1]));
  for (const face of faces) {
    assert.match(face, /src: local\(/, face);
    assert.doesNotMatch(face, /url\(/, face);
    // As wide as the letters it stands in for, and for no others: Arabic is the system's own before and after.
    assert.match(face, /size-adjust: [\d.]+%; unicode-range: (?:U\+0-4FF, U\+2000-206F|U\+590-5FF|U\+400-4FF|U\+20);/, face);
  }
  for (const [file, path] of [['src/components/hero.css', '/'], ['src/pages/agent.css', agentUrl('en')], ['src/pricing/pricing.css', pricingUrl('en')], ['src/products/product.css', '/booking-system/'], ['src/blog/subjects.css', '/blog/']]) {
    const css = readFileSync(file, 'utf8');
    assert.doesNotMatch(css, /@font-face/, file);
    const named = css.match(/'Until [^']+'/g).map((name) => name.slice(1, -1));
    assert.ok(named.length > 0, file);
    assert.deepEqual(named.filter((name) => !written.has(name)), [], file);
    const loaded = [...readFileSync(fileOf(path), 'utf8').matchAll(/href="(\/assets\/[^"]+\.css)"/g)].map(([, href]) => readFileSync(`dist${href}`, 'utf8')).join('');
    for (const name of named) assert.match(loaded, new RegExp(`@font-face\\{font-family:["']?${name}["']?;`), `${path}: ${name}`);
  }
});

test("the strip behind a phone's clock goes on from the violet: the bar's header has its first colour, at the top of the page only, and shows none of it", async () => {
  const css = readFileSync('src/pages/pages.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(css, /^\.lt-head \{ background-color: #fff; background-clip: text; -webkit-background-clip: text; \}$/m);
  assert.match(css, /^\.lt-head\[data-over='violet'\] \{ background-color: var\(--pg-violet-top\); \}$/m);
  for (const { where, data } of PAGES) assert.match(await render(data), /<header data-over="violet" class="lt-head fixed /, where);
  const [, phone] = css.match(/@media not all and \(min-width: 64rem\) \{([\s\S]*?)\n\}/);
  const tops = [...phone.matchAll(/--pg-violet: ([^;]+);/g)].map(([, violet]) => violet);
  assert.equal(tops.length, 2, 'light and dark');
  for (const violet of tops) assert.match(violet, /^linear-gradient\(var\(--pg-violet-top\), /);
});

test('whoever asked for less motion gets no transition at all: a very short one on everything left links unpainted', () => {
  const css = readFileSync('src/index.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.doesNotMatch(css, /transition-duration: 0\.01ms/);
  assert.equal(css.match(/transition: none !important;/g)?.length, 2, "the device's setting and the accessibility menu's choice");
});
