import { isRtl, type Lang } from '../i18n/languages';
import { formatMoney, type Money } from '../lib/localPrices';
import type { PaidPlanId, PlanId } from './types';

/**
 * LT-944: every amount the pricing page writes, in minor units (agorot,
 * cents) as the API sends them. The one place to change a price on the page:
 * its cards, its answers and its search description all read from here. The
 * API stays the word on what a visitor pays: its answer for the visitor's
 * country replaces the cards' prices once the page is open.
 */
export type PlanPrices = Record<PaidPlanId, { month: Money; year: Money }>;

const plan = (currency: string, month: number, year: number) => ({ month: { amount: month, currency }, year: { amount: year, currency } });

export const PRICES = {
  il: { plans: { plus: plan('ILS', 8900, 89000), pro: plan('ILS', 11900, 119000) } as PlanPrices, extra: 35, floor: 1000, payMonth: 3900, paySetup: 14900 },
  us: { plans: { plus: plan('USD', 2900, 29000), pro: plan('USD', 4900, 49000) } as PlanPrices, extra: 17, floor: 300 },
  ca: { plans: { plus: plan('CAD', 3900, 38900), pro: plan('CAD', 5200, 51900) } as PlanPrices, extra: 15, floor: 440 },
};

/**
 * The prices a page is drawn with, before (or without) the API's answer:
 * shekels in Hebrew, Arabic and Russian, US dollars in English, French and
 * Spanish (what every country but Israel and Canada pays).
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
  return formatMoney({ amount, currency }, lang);
};

/**
 * A plan's price as its card prints it, by the month and by the year. The
 * free plan is zero in the currency of the others. `canadian`: a "$" that is
 * not the American one, so the card says which dollars they are (LT-760).
 */
export const cardPrice = (id: PlanId, plans: PlanPrices, lang: Lang): { month: string; year: string; canadian: boolean } => {
  const zero = { amount: 0, currency: plans.plus.month.currency };
  const { month, year } = id === 'free' ? { month: zero, year: zero } : plans[id];
  return { month: priceText(month, lang), year: priceText(year, lang), canadian: id !== 'free' && month.currency === 'CAD' };
};

/**
 * What each {name} in a text of src/pricing/text prints, in `lang`. In a
 * Hebrew or Arabic sentence a dollar price is isolated left to right, as on
 * the home: after an Arabic word its "$" would jump to the other side.
 */
export const priceNames = (lang: Lang): Record<string, string> => {
  const names: Record<string, string> = {};
  for (const [country, { plans, extra, floor, ...addon }] of Object.entries(PRICES)) {
    const { currency } = plans.plus.month;
    const write = (amount: number) => {
      // Canada's amounts are bare numbers: the sentence says "Canadian dollars".
      if (country === 'ca') return numberText(amount, WRITING[lang]);
      const price = priceText({ amount, currency }, lang);
      return currency === 'USD' && isRtl(lang) ? `\u2066${price}\u2069` : price;
    };
    for (const [id, { month, year }] of Object.entries(plans)) {
      names[`${country}.${id}Month`] = write(month.amount);
      names[`${country}.${id}Year`] = write(year.amount);
    }
    names[`${country}.extra`] = write(extra);
    names[`${country}.cents`] = String(extra);
    names[`${country}.floor`] = write(floor);
    for (const [name, amount] of Object.entries(addon)) names[`${country}.${name}`] = write(amount);
  }
  return names;
};

/** Marks that isolate a left-to-right run. They are for the eye only, never for a title or for search data. */
const ISOLATES = /[\u2066\u2069]/g;
export const plain = (text: string): string => text.replace(ISOLATES, '');

/**
 * A page's words with every price written in. In Hebrew and Arabic "Lightor+"
 * is kept together left to right: its "+" would jump to the other side.
 */
export const fillText = <T>(text: T, lang: Lang): T => {
  const names = priceNames(lang);
  const fill = (value: unknown): unknown => {
    if (typeof value === 'string') {
      const written = value.replace(/\{([a-z]+\.[A-Za-z]+)\}/g, (_, name: string) => {
        if (names[name] === undefined) throw new Error(`LT-944: no price is called {${name}} (${lang})`);
        return names[name];
      });
      return isRtl(lang) ? written.replace(/Lightor\+/g, '\u2066Lightor+\u2069') : written;
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, fill(inner)]));
    return value;
  };
  return fill(text) as T;
};
