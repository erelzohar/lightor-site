import i18n from '../i18n';
import type { Lang } from '../i18n/languages';
import { crumbsData, englishRedirect, pageHead, questionsData, versionsOf, webPageData } from '../i18n/pageHead';
import { ORIGIN } from '../i18n/seo';
import { pricingUrl } from '../lib/crossLinks';
import { priceWait } from '../lib/priceWait';
import type { PricingData } from './data';
import { DRAWN_IN, PRICES, fillText, keepNames, keepPrefix, mapText } from './prices';
import { PLAN_IDS, type PlanText, type PricingText } from './types';
import ar from './text/ar';
import en from './text/en';
import es from './text/es';
import fr from './text/fr';
import he from './text/he';
import ru from './text/ru';

/**
 * LT-944: a pricing page's facts and its <head>, used only while the site is
 * built (entry-server.ts) and by the tests. The browser never loads this
 * file, so the six texts are not in its bundle.
 */
export const TEXTS: Record<Lang, PricingText> = { en, he, ar, fr, es, ru };

/**
 * LT-1020: the words as the page draws them: no line of it ends after a
 * prefix ("ב-", "ל-"), inside "Lightor Max" or inside "rendez-vous". For the
 * eye only, so the head is written from the words as they are (`pricingHead`),
 * and the plans' names have no such marks: they are headings, and columns of
 * the table.
 */
const drawn = (text: PricingText): PricingText => {
  const { seo, plans } = text;
  const kept = mapText(text, (words) => keepNames(keepPrefix(words)).replace(/rendez-(?=vous)/gi, '$&\u2060'));
  const named = PLAN_IDS.map((id): [string, PlanText] => [id, { ...kept.plans[id], name: plans[id].name }]);
  return { ...kept, seo, plans: Object.fromEntries(named) as PricingText['plans'] };
};

export const pricingData = (lang: Lang): PricingData => ({ lang, text: fillText(drawn(TEXTS[lang]), lang), plans: PRICES[DRAWN_IN[lang]].plans });

/** The six pages and x-default: the same list on every one of them and in the sitemap. */
export const alternates = (): [hreflang: string, href: string][] => versionsOf(pricingUrl);

/** The page's <head> lines, with its structured data word for word as the page shows it, and the line that covers the amounts where they are about to change. */
export const pricingHead = ({ lang }: PricingData): string => {
  const url = pricingUrl(lang, ORIGIN);
  const { seo, faq } = fillText(TEXTS[lang], lang);
  const head = pageHead({
    lang,
    urlOf: pricingUrl,
    seo,
    data: [webPageData('WebPage', lang, url, seo), questionsData(lang, url, faq.items), crumbsData(lang, url, i18n.getFixedT(lang)('nav.pricing'))],
  });
  return `${head}\n    ${priceWait(lang)}`;
};

/** Old links to the English part this page used to have. */
export const ENGLISH_REDIRECT = englishRedirect('/en/pricing/');
