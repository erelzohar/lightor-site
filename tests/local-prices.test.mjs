import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { plainNames } from '../scripts/plain-names.mjs';
import i18n from '../src/i18n/index.ts';
import { LANGS } from '../src/i18n/languages.ts';
import { localizeHtml } from '../src/i18n/seo.ts';
import { faqItems } from '../src/lib/faqItems.ts';
import { PRICES_WAIT, STORAGE_KEY, formatMoney, isCrawler, loadPrices, readPrices } from '../src/lib/localPrices.ts';
import { priceWait } from '../src/lib/priceWait.ts';
import { pricingData } from '../src/pricing/page.ts';
import { cardPrice, priceText } from '../src/pricing/prices.ts';
import { PAID_PLAN_IDS } from '../src/pricing/types.ts';

/**
 * LT-695: on the home page a visitor reads the prices of their own country, in
 * every language. LT-944: as it is drawn, and for a crawler, the page and its
 * data for search engines say what the language's pricing page says: shekels
 * in Hebrew, Arabic and Russian, US dollars in English, French and Spanish.
 * The amounts here are written by hand and not taken from the code. The
 * pricing page has its own tests (tests/pricing.test.mjs).
 */

const NB = '\u00a0';
/** The home's answer about prices, word for word, as each language's page is drawn (and, in Hebrew and Arabic, `shown`). LT-886: with Lightor Max. */
const DRAWN = {
  he: "אפשר להתחיל בחינם ולהישאר בחינם: התוכנית החינמית כוללת עד 15 תורים ו-15 פניות בחודש. כל חשבון חדש יכול לקבל 60 יום של Lightor+ בלי כרטיס אשראי, והם מתחילים ביום שבו מאמתים מספר טלפון בקוד. אחר כך Lightor+ עולה ₪89 לחודש או ₪890 לשנה, Lightor Pro עולה ₪119 לחודש או ₪1,190 לשנה, ו-Lightor Max עולה ₪209 לחודש או ₪2,090 לשנה.",
  en: "You can start free and stay free: the free plan includes up to 15 bookings and 15 inquiries a month. Every new account can get 60 days of Lightor+ with no credit card, starting on the day you confirm a phone number with a code. After that, Lightor+ is $29 a month or $290 a year, Lightor Pro is $49 a month or $490 a year, and Lightor Max is $89 a month or $890 a year.",
  ar: `يمكنك البدء مجانًا والبقاء مجانًا: تشمل الخطة المجانية حتى 15 حجزًا و15 استفسارًا في الشهر. يمكن لكل حساب جديد الحصول على 60 يومًا من Lightor+ بدون بطاقة ائتمان، وتبدأ في اليوم الذي تؤكد فيه رقم هاتف برمز. بعد ذلك يكلف Lightor+ مبلغ 89${NB}₪ في الشهر أو 890${NB}₪ في السنة، ويكلف Lightor Pro مبلغ 119${NB}₪ في الشهر أو 1,190${NB}₪ في السنة، ويكلف Lightor Max مبلغ 209${NB}₪ في الشهر أو 2,090${NB}₪ في السنة.`,
  fr: "Vous pouvez commencer gratuitement et rester gratuit : le forfait gratuit comprend jusqu’à 15 rendez-vous et 15 demandes par mois. Chaque nouveau compte peut avoir 60 jours de Lightor+ sans carte bancaire, à partir du jour où vous confirmez un numéro de téléphone avec un code. Ensuite, Lightor+ coûte $29 par mois ou $290 par an, Lightor Pro $49 par mois ou $490 par an, et Lightor Max $89 par mois ou $890 par an.",
  es: "Puedes empezar gratis y seguir gratis: el plan gratuito incluye hasta 15 reservas y 15 consultas al mes. Cada cuenta nueva puede tener 60 días de Lightor+ sin tarjeta de crédito, a partir del día en que confirmas un número de teléfono con un código. Después, Lightor+ cuesta $29 al mes o $290 al año, Lightor Pro $49 al mes o $490 al año, y Lightor Max $89 al mes o $890 al año.",
  ru: `Начать можно бесплатно и оставаться на бесплатном тарифе: он включает до 15 записей и 15 заявок в месяц. Каждый новый аккаунт может получить 60 дней Lightor+ без банковской карты: они начинаются в день, когда вы подтверждаете номер телефона кодом. После этого Lightor+ стоит 89${NB}₪ в месяц или 890${NB}₪ в год, Lightor Pro - 119${NB}₪ в месяц или 1${NB}190${NB}₪ в год, а Lightor Max - 209${NB}₪ в месяц или 2${NB}090${NB}₪ в год.`,
};

/** The price words of a country, in the order the answer prints them. */
const SHEKELS = {
  he: ['₪89', '₪890', '₪119', '₪1,190', '₪209', '₪2,090'],
  en: ['₪89', '₪890', '₪119', '₪1,190', '₪209', '₪2,090'],
  ar: [`89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1,190${NB}₪`, `209${NB}₪`, `2,090${NB}₪`],
  fr: [`89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1${NB}190${NB}₪`, `209${NB}₪`, `2${NB}090${NB}₪`],
  es: [`89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1.190${NB}₪`, `209${NB}₪`, `2.090${NB}₪`],
  ru: [`89${NB}₪`, `890${NB}₪`, `119${NB}₪`, `1${NB}190${NB}₪`, `209${NB}₪`, `2${NB}090${NB}₪`],
};
const DOLLARS = ['$29', '$290', '$49', '$490', '$89', '$890'];
const CANADIAN = ['$39', '$389', '$52', '$519', '$92', '$919'];
const RTL = ['he', 'ar'];
/** The answer as the page prints it: in a right-to-left one "Lightor+" is held left to right, so its plus stays in place (LT-960). */
const shown = (lang) => (RTL.includes(lang) ? DRAWN[lang].replaceAll('Lightor+', '\u2066Lightor+\u2069') : DRAWN[lang]);
/** The languages drawn in US dollars. */
const IN_DOLLARS = ['en', 'fr', 'es'];
const drawnWords = (lang) => (IN_DOLLARS.includes(lang) ? DOLLARS : SHEKELS[lang]);
/** The drawn answer with other price words in place of its own. */
const withWords = (lang, words) => drawnWords(lang).reduce((text, word, at) => text.replace(word, () => words[at]), shown(lang));

const usd = (amount) => ({ amount, currency: 'USD' });
const cad = (amount) => ({ amount, currency: 'CAD' });
const ils = (amount) => ({ amount, currency: 'ILS' });
/** The API's answers (lightor-back GET /api/paddle/prices). */
const US = {
  country: 'US',
  local: true,
  plans: { plus: { month: usd(2900), year: usd(29000) }, pro: { month: usd(4900), year: usd(49000) }, max: { month: usd(8900), year: usd(89000) } },
  extraBooking: usd(17),
  extraBookingFloor: usd(300),
  included: 500,
  plusIncluded: 200,
};
const CANADA = {
  ...US,
  country: 'CA',
  plans: { plus: { month: cad(3900), year: cad(38900) }, pro: { month: cad(5200), year: cad(51900) }, max: { month: cad(9200), year: cad(91900) } },
  extraBooking: cad(15),
  extraBookingFloor: cad(440),
};
const ISRAEL = {
  ...US,
  country: 'IL',
  local: false,
  plans: { plus: { month: ils(8900), year: ils(89000) }, pro: { month: ils(11900), year: ils(119000) }, max: { month: ils(20900), year: ils(209000) } },
  extraBooking: ils(35),
  extraBookingFloor: ils(1000),
};
const NO_PLANS = { ...US, plans: null };

const answer = (data) => async () => ({ ok: true, json: async () => ({ success: true, data }) });
const memory = () => {
  const kept = new Map();
  return { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => void kept.set(key, value), kept };
};
/** The answer about prices on the page in `lang`: for a visitor whose country has these prices, or (none) as the page is drawn. */
const priceAnswer = async (lang, plans) => {
  await i18n.changeLanguage(lang);
  return faqItems(i18n.t, lang, plans)[1].a;
};

/* ---------- the page's words ---------- */

test("every language's home is drawn with the prices of its own pricing page", async () => {
  for (const lang of LANGS) {
    assert.equal(await priceAnswer(lang), shown(lang));
    const { plans } = pricingData(lang);
    const cards = PAID_PLAN_IDS.map((id) => cardPrice(id, plans, lang)).flatMap(({ month, year }) => [month, year]);
    assert.deepEqual(cards, drawnWords(lang), `${lang}: the pricing page's cards`);
    // One currency on a page, and every {{name}} filled.
    for (const { q, a } of faqItems(i18n.t, lang)) assert.doesNotMatch(q + a, IN_DOLLARS.includes(lang) ? /\{\{|\}\}|₪/ : /\{\{|\}\}|\$/, `${lang}: ${q}`);
  }
});

test('a visitor reads the prices of their own country, in all six languages', async () => {
  for (const [data, wordsOf] of [
    [ISRAEL, (lang) => SHEKELS[lang]],
    [US, () => DOLLARS],
    [CANADA, () => CANADIAN],
  ]) {
    const { plans } = await loadPrices({ fetch: answer(data), storage: memory() });
    for (const lang of LANGS) {
      const where = `${data.country}, ${lang}`;
      // In a right-to-left sentence a dollar price is isolated as left-to-right, so its "$" stays in front.
      const isolated = RTL.includes(lang) && data !== ISRAEL;
      const words = wordsOf(lang).map((word) => (isolated ? `\u2066${word}\u2069` : word));
      const text = await priceAnswer(lang, plans);
      assert.equal(text, withWords(lang, words), where);
      for (const word of words) assert.ok(text.includes(word), `${where}: ${word}`);
      assert.doesNotMatch(text, data === ISRAEL ? /\$/ : /₪/, where);
      assert.doesNotMatch(text, /US\$|CA\$|C\$|\$\s?CA|CAD|\{\{|\.00|\u2014/, where);
    }
  }
  // Said once in full, so the helper above is tested too.
  const english = (plus, pro, max) =>
    `You can start free and stay free: the free plan includes up to 15 bookings and 15 inquiries a month. Every new account can get 60 days of Lightor+ with no credit card, starting on the day you confirm a phone number with a code. After that, Lightor+ is ${plus}, Lightor Pro is ${pro}, and Lightor Max is ${max}.`;
  assert.equal(await priceAnswer('en', US.plans), english('$29 a month or $290 a year', '$49 a month or $490 a year', '$89 a month or $890 a year'));
  assert.equal(await priceAnswer('en', ISRAEL.plans), english('₪89 a month or ₪890 a year', '₪119 a month or ₪1,190 a year', '₪209 a month or ₪2,090 a year'));
  assert.equal(await priceAnswer('en', CANADA.plans), english('$39 a month or $389 a year', '$52 a month or $519 a year', '$92 a month or $919 a year'));
});

test('no plans, a failed, missing, broken or slow answer: the page stays as it was drawn', async () => {
  const cases = {
    'plans: null': answer(NO_PLANS),
    'the request fails': async () => {
      throw new TypeError('Failed to fetch');
    },
    'the endpoint is missing (404)': async () => ({ ok: false, json: async () => ({ success: false }) }),
    'the answer is not JSON': async () => ({
      ok: true,
      json: async () => {
        throw new SyntaxError('Unexpected token <');
      },
    }),
    'the answer is empty': async () => ({ ok: true, json: async () => null }),
    'the answer is slow': (_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(new Error('aborted')))),
  };
  for (const [name, fetch] of Object.entries(cases)) {
    const prices = await loadPrices({ fetch, storage: memory(), waitMs: 20 });
    assert.equal(prices, null, name);
    for (const lang of LANGS) assert.equal(await priceAnswer(lang, prices?.plans), shown(lang), `${name}, ${lang}`);
  }
});

/* ---------- the page's data for search engines ---------- */

/** Every node of a page's JSON-LD, @graph flattened. */
const nodesOf = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    const data = JSON.parse(json);
    return data['@graph'] ?? [data];
  });
/** What the plans cost, by hand: the name, the price by the month and the sentence about it. */
const FREE = [undefined, '0', 'Free to start, with 60 days of Lightor+ for every new account that confirms a phone number'];
const OFFERS = {
  ILS: [
    FREE,
    ['Lightor+', '89', 'Lightor+ subscription: ₪89 a month, or ₪890 a year, with up to 200 appointments a month'],
    ['Lightor Pro', '119', 'Lightor Pro subscription: ₪119 a month, or ₪1,190 a year, with 500 appointments a month included; extra appointments ₪0.35 each, only if switched on'],
    ['Lightor Max', '209', 'Lightor Max subscription: ₪209 a month, or ₪2,090 a year, with 800 appointments a month included; extra appointments ₪0.35 each, only if switched on'],
  ],
  USD: [
    FREE,
    ['Lightor+', '29', 'Lightor+ subscription: $29 a month, or $290 a year, with up to 200 appointments a month'],
    ['Lightor Pro', '49', 'Lightor Pro subscription: $49 a month, or $490 a year, with 500 appointments a month included; extra appointments $0.17 each, only if switched on'],
    ['Lightor Max', '89', 'Lightor Max subscription: $89 a month, or $890 a year, with 800 appointments a month included; extra appointments $0.17 each, only if switched on'],
  ],
};
const PRICING_PAGE = {
  he: 'https://lightor.app/pricing.html',
  en: 'https://lightor.app/en/pricing/',
  ar: 'https://lightor.app/ar/pricing/',
  fr: 'https://lightor.app/fr/pricing/',
  es: 'https://lightor.app/es/pricing/',
  ru: 'https://lightor.app/ru/pricing/',
};
const checkOffers = (html, lang) => {
  const currency = IN_DOLLARS.includes(lang) ? 'USD' : 'ILS';
  const nodes = nodesOf(html);
  const { offers } = nodes.find((node) => node['@id'] === 'https://lightor.app/#app');
  assert.deepEqual(offers.map(({ name, price, description }) => [name, price, description]), OFFERS[currency], lang);
  assert.deepEqual(offers.map(({ url }) => url), [undefined, PRICING_PAGE[lang], PRICING_PAGE[lang], PRICING_PAGE[lang]], lang);
  for (const { price, priceSpecification } of offers.slice(1)) {
    assert.deepEqual(
      priceSpecification,
      {
        '@type': 'UnitPriceSpecification',
        price,
        priceCurrency: currency,
        referenceQuantity: { '@type': 'QuantitativeValue', value: '1', unitCode: 'MON' },
      },
      lang,
    );
  }
  // One currency in all of the page's data: twice for a paid plan, once for the free start and for each of the two phone apps.
  const data = JSON.stringify(nodes);
  const currencies = [...data.matchAll(/"priceCurrency":"([^"]*)"/g)].map(([, found]) => found);
  assert.deepEqual(currencies, Array(PAID_PLAN_IDS.length * 2 + 3).fill(currency), lang);
  assert.doesNotMatch(data, currency === 'USD' ? /₪|shekel/i : /\$|dollar/i, lang);
};

test("the home's data for search engines states the prices and the currency of the page itself", () => {
  const source = readFileSync('index.html', 'utf8');
  for (const lang of LANGS) checkOffers(localizeHtml(source, lang), lang);
});

test('the built home pages: the words, the questions data and the offers say the same prices', { skip: !existsSync('dist/index.html') && 'no dist/: run `npm run build` first' }, () => {
  for (const lang of LANGS) {
    const html = readFileSync(lang === 'he' ? 'dist/index.html' : `dist/${lang}/index.html`, 'utf8');
    checkOffers(html, lang);
    const questions = nodesOf(html).find((node) => node['@type'] === 'FAQPage').mainEntity;
    assert.equal(questions[1].acceptedAnswer.text, DRAWN[lang], lang);
    assert.ok(plainNames(html.split('<div id="root">')[1]).includes(`>${shown(lang)}<`), `${lang}: the drawn answer`);
  }
});

/* ---------- the API's answer ---------- */

test("the answer is read whole or not at all, Israel's included", () => {
  for (const data of [US, CANADA, ISRAEL]) {
    assert.deepEqual(readPrices(data), { local: data.local, plans: data.plans, extraBooking: data.extraBooking, extraBookingFloor: data.extraBookingFloor });
  }
  assert.equal(readPrices(NO_PLANS), null);
  assert.equal(readPrices({ ...US, extraBooking: null }), null);
  assert.equal(readPrices({ ...US, extraBooking: { amount: 17, currency: 'EUR' } }), null, 'two currencies in one answer');
  assert.equal(readPrices({ ...US, plans: { ...US.plans, pro: { month: usd(4900) } } }), null);
  assert.equal(readPrices({ ...US, extraBooking: { amount: '17', currency: 'USD' } }), null);
  // LT-886: the API leaves Lightor Max out until it is on sale. Not there, half there or in another currency: the page stays as it was drawn.
  const { max, ...withoutMax } = US.plans;
  assert.equal(readPrices({ ...US, plans: withoutMax }), null, 'no Lightor Max in the answer');
  assert.equal(readPrices({ ...US, plans: { ...US.plans, max: null } }), null);
  assert.equal(readPrices({ ...US, plans: { ...US.plans, max: { month: max.month } } }), null);
  assert.equal(readPrices({ ...US, plans: { ...US.plans, max: ISRAEL.plans.max } }), null, 'Lightor Max in another currency');
  for (const nothing of [null, undefined, '', 'US', 7, [], {}]) assert.equal(readPrices(nothing), null);
});

test('one request a visit: the answer is kept for the session', async () => {
  for (const data of [US, ISRAEL]) {
    const storage = memory();
    let requests = 0;
    const fetch = async (url) => {
      requests += 1;
      assert.match(url, /\/api\/paddle\/prices$/);
      return answer(data)();
    };
    assert.deepEqual(await loadPrices({ fetch, storage }), readPrices(data));
    assert.deepEqual(await loadPrices({ fetch, storage }), readPrices(data));
    assert.equal(requests, 1);
    assert.ok(storage.kept.has(STORAGE_KEY));
  }
  // A failure is kept too, and a browser that keeps nothing still gets its answer.
  const storage = memory();
  let failures = 0;
  const failing = async () => {
    failures += 1;
    throw new TypeError('Failed to fetch');
  };
  await loadPrices({ fetch: failing, storage });
  await loadPrices({ fetch: failing, storage });
  assert.equal(failures, 1);
  assert.deepEqual(await loadPrices({ fetch: answer(US) }), readPrices(US));
  const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
  assert.deepEqual(await loadPrices({ fetch: answer(US), storage: blocked }), readPrices(US));
});

test('a crawler is told apart from a visitor', () => {
  assert.ok(isCrawler('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'));
  assert.ok(isCrawler('Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0) Chrome/116.0 Safari/537.36'));
  assert.ok(!isCrawler('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'));
  assert.ok(!isCrawler('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36'));
});

/* ---------- how an amount is written ---------- */

test('dollars are written the American way in every language, Canadian ones (LT-760) with the same plain "$"', () => {
  for (const lang of LANGS) {
    for (const [amount, text] of [
      [2900, '$29'],
      [29000, '$290'],
      [4900, '$49'],
      [49000, '$490'],
      [3900, '$39'],
      [38900, '$389'],
      [5200, '$52'],
      [51900, '$519'],
      [17, '$0.17'],
      [440, '$4.40'],
      [119000, '$1,190'],
      [2950, '$29.50'],
      [0, '$0'],
    ]) {
      for (const money of [usd(amount), cad(amount)]) {
        assert.equal(formatMoney(money, lang), text, `${lang}: ${money.currency}`);
        assert.equal(priceText(money, lang), text, `${lang}: ${money.currency}`);
      }
    }
  }
});

test('a currency this browser cannot write is written by its code, and the page still opens', () => {
  assert.equal(priceText({ amount: 2900, currency: 'dollars' }, 'en'), `29${NB}dollars`);
  assert.equal(priceText({ amount: 119050, currency: 'dollars' }, 'es'), `1.190,50${NB}dollars`);
});

/* ---------- the amounts that are about to change wait covered (LT-1020) ---------- */

/** Whether the line in the page's <head> covers the amounts for a visitor with this clock; it always uncovers them by itself. */
const waits = (lang, timeZone, userAgent = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1') => {
  const classes = new Set();
  const timers = [];
  const [, script] = priceWait(lang).match(/^<script>(.*)<\/script>$/);
  new Function('Intl', 'navigator', 'document', 'setTimeout', script)(
    { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone }) }) },
    { userAgent },
    { documentElement: { classList: { add: (name) => classes.add(name), remove: (name) => classes.delete(name) } } },
    (run, ms) => timers.push([run, ms]),
  );
  const covered = classes.has(PRICES_WAIT);
  assert.deepEqual(timers.map(([, ms]) => ms), covered ? [3000] : []);
  timers.forEach(([run]) => run());
  assert.equal(classes.size, 0);
  return covered;
};

test('amounts wait only where the visitor surely pays other ones than the page is drawn with', () => {
  for (const lang of LANGS) {
    const inDollars = IN_DOLLARS.includes(lang);
    for (const zone of ['Asia/Jerusalem', 'Asia/Tel_Aviv', 'Israel']) assert.equal(waits(lang, zone), inDollars, `${lang}: ${zone}`);
    for (const zone of ['America/Toronto', 'America/Vancouver', 'America/St_Johns', 'America/Dawson_Creek', 'Canada/Eastern']) assert.equal(waits(lang, zone), true, `${lang}: ${zone}`);
    for (const zone of ['America/New_York', 'America/Los_Angeles', 'Europe/Paris', 'Asia/Jerusalem2', 'America/Torontos']) assert.equal(waits(lang, zone), !inDollars, `${lang}: ${zone}`);
    // No clock to go by, or a crawler: the page as it is drawn.
    assert.equal(waits(lang, undefined), false, `${lang}: no zone`);
    for (const zone of ['America/Toronto', 'Asia/Jerusalem']) assert.equal(waits(lang, zone, 'Mozilla/5.0 (compatible; Googlebot/2.1)'), false, `${lang}: a crawler`);
  }
});
