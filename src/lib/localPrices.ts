import { isRtl } from '../i18n/languages';
import { PAID_PLAN_IDS, type PaidPlanId } from '../pricing/types';

/**
 * LT-695: the plan prices of the visitor's own country. A page is drawn with
 * the prices it was written with, and that is what a crawler reads. The API
 * (GET /api/paddle/prices) then answers for the country the request came
 * from. Two pages use it and share the kept answer (STORAGE_KEY):
 * - the home is written in shekels, and its words change only for a country
 *   with prices of its own (`local: true`), to the amounts the API sent;
 * - the pricing page (LT-944) is drawn with the amounts of
 *   src/pricing/prices.ts, and its cards take any country's answer, Israel's
 *   included: some of its languages are drawn in dollars.
 */
export interface Money {
  /** Minor units: cents, agorot. */
  amount: number;
  currency: string;
}

/** The prices of the visitor's country, as the API sent them. */
export interface CountryPrices {
  /** The country has prices of its own. False: the base prices, Israel's, in shekels. */
  local: boolean;
  plans: Record<PaidPlanId, { month: Money; year: Money }>;
  extraBooking: Money;
  /** The smallest extras total charged (a smaller one moves on to the next month); absent from an older API. */
  extraBookingFloor?: Money;
}

export interface LocalPrices extends CountryPrices {
  local: true;
}

/** The prices a page prints, as words ready for its text. */
export type PriceWords = Record<'plusMonth' | 'plusYear' | 'proMonth' | 'proYear' | 'extraBooking', string>;

export const STORAGE_KEY = 'lightor:local-prices';
/** A slower answer than this is no answer: the page stays as it was drawn. */
const WAIT_MS = 4000;
const API_URL = import.meta.env?.DEV ? 'http://localhost:3000' : 'https://api.lightor.app';
export const PRICES_URL = `${API_URL}/api/paddle/prices`;

const isMoney = (value: unknown): value is Money => {
  const money = value as Money | null;
  return !!money && typeof money === 'object' && Number.isFinite(money.amount) && money.amount >= 0 && /^[A-Z]{3}$/.test(String(money.currency));
};

/**
 * LT-944: the API's `data` (or the answer kept for the session) as the
 * country's prices, or null when the page stays as it was drawn: no plans
 * (the billing provider did not answer), a plan or a price missing, or two
 * currencies in one answer.
 */
export const readPrices = (data: unknown): CountryPrices | null => {
  const found = data as Partial<CountryPrices> | null;
  if (!found || typeof found !== 'object' || typeof found.local !== 'boolean') return null;
  const { local, plans, extraBooking } = found;
  const all = [...PAID_PLAN_IDS.flatMap((id) => [plans?.[id]?.month, plans?.[id]?.year]), extraBooking];
  if (!all.every(isMoney)) return null;
  if (all.some((money) => money.currency !== extraBooking!.currency)) return null;
  const floor = (found as { extraBookingFloor?: unknown }).extraBookingFloor;
  const kept = isMoney(floor) && floor.currency === extraBooking!.currency ? { extraBookingFloor: floor } : {};
  return { local, plans: plans!, extraBooking: extraBooking!, ...kept };
};

export const isLocal = (prices: CountryPrices | null): prices is LocalPrices => prices?.local === true;

/** The same answer for the home, which is written in shekels: null for the base prices too, so its words stay. */
export const readLocalPrices = (data: unknown): LocalPrices | null => {
  const prices = readPrices(data);
  return isLocal(prices) ? prices : null;
};

/**
 * LT-760: the currencies written as a plain "$". A Canadian dollar is written
 * exactly like an American one ("$39", never "CA$39" or "39 $ CA"); a page
 * that prints them in its plan prices says once, in a small line, that they
 * are Canadian dollars.
 */
const DOLLARS = ['USD', 'CAD'];

/**
 * An amount as a price: the currency's short sign (never "US$" or "CA$"), no
 * ".00" on a whole amount. Dollars, American and Canadian, are always written
 * the American way, sign first; any other currency the way the page's
 * language writes it.
 */
export const formatMoney = ({ amount, currency }: Money, lang: string): string => {
  const digits = new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2;
  const value = amount / 10 ** digits;
  return new Intl.NumberFormat(DOLLARS.includes(currency) ? 'en-US' : lang, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: Number.isInteger(value) ? 0 : digits,
    maximumFractionDigits: digits,
  }).format(value);
};

/**
 * The local prices as words for a page in `lang`, or null when one cannot be
 * written (a currency this browser does not know): the page keeps its shekels.
 * In Hebrew and Arabic each price is isolated as left-to-right text, so the
 * sign stays before the number inside a right-to-left sentence.
 */
export const priceWords = (prices: LocalPrices, lang: string): PriceWords | null => {
  const word = (money: Money) => (isRtl(lang) ? `\u2066${formatMoney(money, lang)}\u2069` : formatMoney(money, lang));
  try {
    return {
      plusMonth: word(prices.plans.plus.month),
      plusYear: word(prices.plans.plus.year),
      proMonth: word(prices.plans.pro.month),
      proYear: word(prices.plans.pro.year),
      extraBooking: word(prices.extraBooking),
    };
  } catch {
    return null;
  }
};

/** A crawler that runs scripts reads the page as it was drawn, like the page's own FAQ data. */
export const isCrawler = (userAgent: string): boolean => /bot|crawl|spider/i.test(userAgent);

export interface PriceSource {
  fetch: (url: string, init: { signal: AbortSignal }) => Promise<{ ok: boolean; json: () => Promise<unknown> }>;
  /** sessionStorage, or nothing where the browser keeps none. */
  storage?: Pick<Storage, 'getItem' | 'setItem'>;
  url?: string;
  waitMs?: number;
}

/**
 * The prices of the visitor's country, asked of the API once a visit: the
 * answer is kept for the session, so the next page does not ask again, and so
 * is "there was none" (`{ local: false }` alone). A kept answer with a plan
 * missing counts as no answer kept: the API is asked again. A failed, missing
 * or slow answer is null and never throws.
 */
export const loadPrices = async ({ fetch, storage, url = PRICES_URL, waitMs = WAIT_MS }: PriceSource): Promise<CountryPrices | null> => {
  try {
    const kept = JSON.parse(storage?.getItem(STORAGE_KEY) || 'null');
    const prices = readPrices(kept);
    if (prices || (kept && !kept.plans)) return prices;
  } catch {
    /* an unreadable note: ask again */
  }
  let found: CountryPrices | null = null;
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), waitMs);
  try {
    const response = await fetch(url, { signal: abort.signal });
    if (response.ok) found = readPrices(((await response.json()) as { data?: unknown } | null)?.data);
  } catch {
    /* no answer: the page stays as it was drawn */
  } finally {
    clearTimeout(timer);
  }
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(found ?? { local: false }));
  } catch {
    /* nowhere to keep it */
  }
  return found;
};

/** The same, for the home: null unless the country has prices of its own. */
export const loadLocalPrices = async (source: PriceSource): Promise<LocalPrices | null> => {
  const prices = await loadPrices(source);
  return isLocal(prices) ? prices : null;
};
