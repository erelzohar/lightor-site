import { isRtl, type Lang } from '../i18n/languages';
import { formatMoney, type Money } from '../lib/localPrices';
import { PAID_PLAN_IDS, type PaidPlanId, type PlanId } from './types';

/**
 * LT-944: every amount the home and the pricing page write, in minor units
 * (agorot, cents) as the API sends them. The one place to change a price: the
 * pricing page's cards, answers and search description read from here, and so
 * do the home's answer about prices (src/lib/faqItems.ts) and its data for
 * search engines (src/i18n/seo.ts). The API stays the word on what a visitor
 * pays: its answer for the visitor's country replaces the prices on the cards
 * and in the home's answer once the page is open.
 */
export type PlanPrices = Record<PaidPlanId, { month: Money; year: Money }>;

const plan = (currency: string, month: number, year: number) => ({ month: { amount: month, currency }, year: { amount: year, currency } });

export const PRICES = {
  il: { plans: { plus: plan('ILS', 8900, 89000), pro: plan('ILS', 11900, 119000), max: plan('ILS', 20900, 209000) } as PlanPrices, extra: 35, floor: 1000, agentMonth: 6490, payMonth: 3900, paySetup: 14900 },
  us: { plans: { plus: plan('USD', 2900, 29000), pro: plan('USD', 4900, 49000), max: plan('USD', 8900, 89000) } as PlanPrices, extra: 17, floor: 300, agentMonth: 2090 },
  ca: { plans: { plus: plan('CAD', 3900, 38900), pro: plan('CAD', 5200, 51900), max: plan('CAD', 9200, 91900) } as PlanPrices, extra: 15, floor: 440, agentMonth: 2860 },
};

/**
 * LT-886: the WhatsApp agent's month, by the currency the plans are shown in:
 * the band stands beside the cards, so it follows the same country as they do.
 */
export const agentPrice = (plans: PlanPrices): Money => {
  const { currency } = plans.plus.month;
  const country = currency === 'ILS' ? PRICES.il : currency === 'CAD' ? PRICES.ca : PRICES.us;
  return { amount: country.agentMonth, currency: country.plans.plus.month.currency };
};

/**
 * The prices a page is drawn with, before (or without) the API's answer:
 * shekels in Hebrew, Arabic and Russian, US dollars in English, French and
 * Spanish (what every country but Israel and Canada pays). A language's home
 * and its pricing page are drawn alike.
 */
export const DRAWN_IN: Record<Lang, 'il' | 'us'> = { he: 'il', ar: 'il', ru: 'il', en: 'us', fr: 'us', es: 'us' };

interface Marks {
  thousands: string;
  decimal: string;
}

/**
 * How each language writes a number, and on which side the shekel sign goes.
 * Written here and not by Intl: the page is drawn by Node and taken over by
 * the browser, and the two must write the very same characters. The spaces
 * never break, so a price stays on one line.
 */
const WRITING: Record<Lang, Marks & { signFirst: boolean }> = {
  he: { thousands: ',', decimal: '.', signFirst: true },
  en: { thousands: ',', decimal: '.', signFirst: true },
  ar: { thousands: ',', decimal: '.', signFirst: false },
  fr: { thousands: '\u00a0', decimal: ',', signFirst: false },
  es: { thousands: '.', decimal: ',', signFirst: false },
  ru: { thousands: '\u00a0', decimal: ',', signFirst: false },
};

/** Minor units as a number: no decimals on a whole amount, two on any other. */
const numberText = (minor: number, { thousands, decimal }: Marks): string => {
  const [whole, cents] = (minor / 100).toFixed(2).split('.');
  return whole.replace(/\B(?=(\d{3})+$)/g, thousands) + (cents === '00' ? '' : decimal + cents);
};

/** A price as a page in `lang` writes it. Dollars, American and Canadian, are "$39" in every language (LT-760). */
export const priceText = ({ amount, currency }: Money, lang: Lang): string => {
  if (currency === 'ILS') return WRITING[lang].signFirst ? `₪${numberText(amount, WRITING[lang])}` : `${numberText(amount, WRITING[lang])}\u00a0₪`;
  if (currency === 'USD' || currency === 'CAD') return `$${numberText(amount, WRITING.en)}`;
  try {
    return formatMoney({ amount, currency }, lang);
  } catch {
    // A currency this browser cannot write: its code, so the page still opens.
    return `${numberText(amount, WRITING[lang])}\u00a0${currency}`;
  }
};

/**
 * A price inside a sentence. In Hebrew and Arabic any price but shekels is
 * isolated left to right: after an Arabic word its "$" would jump to the
 * other side.
 */
const inSentence = (money: Money, lang: Lang): string => {
  const price = priceText(money, lang);
  return isRtl(lang) && money.currency !== 'ILS' ? `\u2066${price}\u2069` : price;
};

/** What each {{name}} in the home's answers prints, for these prices: plusMonth, plusYear, proMonth and so on. */
export const planWords = (plans: PlanPrices, lang: Lang): Record<string, string> =>
  Object.fromEntries(
    PAID_PLAN_IDS.flatMap((id) => [
      [`${id}Month`, inSentence(plans[id].month, lang)],
      [`${id}Year`, inSentence(plans[id].year, lang)],
    ]),
  );

/**
 * A plan's price as its card prints it, by the month and by the year. The
 * free plan is zero in the currency of the others.
 */
export const cardPrice = (id: PlanId, plans: PlanPrices, lang: Lang): { month: string; year: string } => {
  const zero = { amount: 0, currency: plans.plus.month.currency };
  const { month, year } = id === 'free' ? { month: zero, year: zero } : plans[id];
  return { month: priceText(month, lang), year: priceText(year, lang) };
};

/** What each {name} in a text of src/pricing/text prints, in `lang`. */
export const priceNames = (lang: Lang): Record<string, string> => {
  const names: Record<string, string> = {};
  for (const [country, { plans, extra, floor, ...addon }] of Object.entries(PRICES)) {
    const { currency } = plans.plus.month;
    // Canada's amounts are bare numbers: the sentence says "Canadian dollars".
    const write = (amount: number) => (country === 'ca' ? numberText(amount, WRITING[lang]) : inSentence({ amount, currency }, lang));
    for (const [id, { month, year }] of Object.entries(plans)) {
      names[`${country}.${id}Month`] = write(month.amount);
      names[`${country}.${id}Year`] = write(year.amount);
    }
    names[`${country}.extra`] = write(extra);
    names[`${country}.cents`] = String(extra);
    names[`${country}.floor`] = write(floor);
    for (const [name, amount] of Object.entries(addon)) names[`${country}.${name}`] = write(amount);
    // LT-1022: a paid plan together with taking payments, one sum a month (the page about payments).
    if ('payMonth' in addon) for (const [id, { month }] of Object.entries(plans)) names[`${country}.${id}WithPay`] = write(month.amount + addon.payMonth);
  }
  return names;
};

/**
 * Marks that isolate a left-to-right run, and the one that keeps two words on
 * one line (`keepPrefix`). They are for the eye only, never for a title
 * or for search data.
 */
const MARKS = /[\u2060\u2066\u2069]/g;
export const plain = (text: string): string => text.replace(MARKS, '');

/** "Lightor+" in a Hebrew or Arabic text, kept together left to right: its "+" would jump to the word's other side. */
export const keepPlus = (text: string, lang: Lang): string => (isRtl(lang) ? text.replace(/Lightor\+/g, '\u2066Lightor+\u2069') : text);

/** "ה-AI", "e-mail", "6-digit": a browser may end a line after such a hyphen, and leave a letter or two there alone. This invisible mark keeps them with their word. */
export const keepPrefix = (text: string): string => text.replace(/([\u05d0-\u05ea]-|(?<![\p{L}\p{N}])[\p{L}\p{N}]-)(?=[\p{L}\p{N}])/gu, '$1\u2060');

/** LT-1020: "Lightor Max" is one name and "rendez-vous" one word: no line ends inside them (in Safari: src/components/whole.tsx). */
export const keepNames = (text: string): string => text.replace(/Lightor (?=Max|Pro)/g, 'Lightor\u00a0').replace(/rendez-(?=vous)/gi, '$&\u2060');

/** A page's words, each text passed through `change`. */
export const mapText = <T>(words: T, change: (text: string) => string): T => {
  const walk = (value: unknown): unknown => {
    if (typeof value === 'string') return change(value);
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, walk(inner)]));
    return value;
  };
  return walk(words) as T;
};

/** A page's words with every price written in. */
export const fillText = <T>(text: T, lang: Lang): T => {
  const names = priceNames(lang);
  return mapText(text, (words) => {
    const written = words.replace(/\{([a-z]+\.[A-Za-z]+)\}/g, (_, name: string) => {
      if (names[name] === undefined) throw new Error(`LT-944: no price is called {${name}} (${lang})`);
      return names[name];
    });
    return keepPlus(written, lang);
  });
};
