import { fillText, keepNames, keepPrefix, mapText, plain } from '../pricing/prices';
import type { ProductLang } from './frames';
import { bare } from './rich';
import type { ProductWords } from './types';
import bookingSystem from './he/booking-system';
import freeWebsiteBuilder from './he/free-website-builder';
import landingPage from './he/landing-page';
import leadsSystem from './he/leads-system';
import onlineStore from './he/online-store';
import websiteWithPayments from './he/website-with-payments';
import aiWebsiteBuilder from './en/ai-website-builder';
import bookingSystemEn from './en/booking-system';
import freeOnlineStore from './en/free-online-store';
import landingPageBuilder from './en/landing-page-builder';

/**
 * LT-1022: every product page's words, by its language and the name of its
 * file in blog/<lang>/pages, which is its address. Used only while the site
 * is built (scripts/blog/build.mjs, by src/blog/entry-server.tsx) and by the
 * tests: the browser never loads this file.
 */
export const PRODUCTS: Record<ProductLang, Record<string, ProductWords>> = {
  he: {
    'booking-system': bookingSystem,
    'free-website-builder': freeWebsiteBuilder,
    'landing-page': landingPage,
    'leads-system': leadsSystem,
    'online-store': onlineStore,
    'website-with-payments': websiteWithPayments,
  },
  en: {
    'ai-website-builder': aiWebsiteBuilder,
    'booking-system': bookingSystemEn,
    'free-online-store': freeOnlineStore,
    'landing-page-builder': landingPageBuilder,
  },
};

/** A picture's, a post's or a page's name: not something to read. */
const NAME = /^[a-z0-9/.-]+$/;

/** Names of two words that no line ends inside, and a price or a number that stays with the letter before it. */
const keepTogether = (text: string): string =>
  NAME.test(text)
    ? text
    : keepNames(keepPrefix(text))
        .replace(/(Google) (?=Calendar|Play)|(App) (?=Store)/g, '$1$2\u00a0')
        .replace(/([\u05d0-\u05ea]-)(?=[₪$])/g, '$1\u2060');

/** A page's words as it shows them, prices written in. */
export const wordsOf = (lang: ProductLang, slug: string): ProductWords | undefined => {
  const words = PRODUCTS[lang][slug];
  return words && mapText(fillText(words, lang), keepTogether);
};

/** The page's questions and answers as a reader sees them, for the data search engines read (scripts/blog/template.mjs). */
export const questionsOf = (lang: ProductLang, slug: string): { question: string; answer: string }[] =>
  fillText(PRODUCTS[lang][slug].faq.items, lang).map(({ q, a }) => ({ question: plain(bare(q)), answer: plain(bare(a)) }));
