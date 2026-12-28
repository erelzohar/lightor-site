import i18n from '../i18n';
import type { Lang } from '../i18n/languages';
import { crumbsData, englishRedirect, pageHead, questionsData, versionsOf, webPageData } from '../i18n/pageHead';
import { ORIGIN } from '../i18n/seo';
import { pricingUrl } from '../lib/crossLinks';
import type { PricingData } from './data';
import { DRAWN_IN, PRICES, fillText } from './prices';
import type { PricingText } from './types';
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

export const pricingData = (lang: Lang): PricingData => ({ lang, text: fillText(TEXTS[lang], lang), plans: PRICES[DRAWN_IN[lang]].plans });

/** The six pages and x-default: the same list on every one of them and in the sitemap. */
export const alternates = (): [hreflang: string, href: string][] => versionsOf(pricingUrl);

/** The page's <head> lines, with its structured data word for word as the page shows it. */
export const pricingHead = ({ lang, text }: PricingData): string => {
  const url = pricingUrl(lang, ORIGIN);
  return pageHead({
    lang,
    urlOf: pricingUrl,
    seo: text.seo,
    data: [webPageData('WebPage', lang, url, text.seo), questionsData(lang, url, text.faq.items), crumbsData(lang, url, i18n.getFixedT(lang)('nav.pricing'))],
  });
};

/** Old links to the English part this page used to have. */
export const ENGLISH_REDIRECT = englishRedirect('/en/pricing/');
