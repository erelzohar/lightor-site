import i18n from '../i18n';
import { LIVE_SITES, liveBlurSrc, liveShotSrc } from '../components/liveSites';
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/languages';
import { crumbsData, englishRedirect, pageHead, questionsData, webPageData } from '../i18n/pageHead';
import { ORIGIN } from '../i18n/seo';
import { SUPPORT_MAIL, aboutUrl, helpUrl } from '../lib/crossLinks';
import { fillText, mapText } from '../pricing/prices';
import type { AboutSite, PageData } from './data';
import { GUIDES } from './guides';
import type { PageId, PagesText } from './types';
import ar from './text/ar';
import en from './text/en';
import es from './text/es';
import fr from './text/fr';
import he from './text/he';
import ru from './text/ru';

/**
 * LT-1012: an inner page's facts and its <head>, used only while the site is
 * built (entry-server.ts) and by the tests. The browser never loads this
 * file, so the six languages' words are not in its bundle.
 *
 * A new kind of page is an id and its words in types.ts and text/, its
 * address here, what it carries (data.ts, `pageData`), its structured data
 * (`headOf`), its component in PageApp.tsx, and its addresses in
 * public/sitemap.xml.
 */
export const TEXTS: Record<Lang, PagesText> = { en, he, ar, fr, es, ru };

/** Each page's address, by language. */
export const URL_OF: Record<PageId, (lang: Lang, origin?: string) => string> = { help: helpUrl, about: aboutUrl };
export const PAGE_IDS = Object.keys(URL_OF) as PageId[];

/** The colour behind each site's picture: it stands well with the site's own. */
const TILES: Record<string, string> = {
  arieledri: '#d9b26a',
  zoharsweets: '#f0cf9a',
  'yehonatan-barber': '#d98a86',
  'peer-haktav': '#cdb8f7',
  'avenor-painting': '#cfe08a',
  misslinzthemystic: '#e6b98f',
  'volt-energy': '#93c4a8',
  'atelier-carthage': '#e3b7ad',
  'ecity-mechanical': '#8fb3cf',
};

/** The sites the about page shows: up to four customers' own ones, never an example of ours. */
const sitesOf = (lang: Lang): AboutSite[] =>
  LIVE_SITES[lang]
    .filter(({ example }) => !example)
    .slice(0, 4)
    .map(({ sub, name, about }) => {
      if (!TILES[sub]) throw new Error(`LT-1012: no colour for ${sub} on the about page (src/pages/page.ts)`);
      return { sub, name, about, shot: liveShotSrc(sub), blur: liveBlurSrc(sub), tile: TILES[sub] };
    });

/** "ה-AI", "e-mail", "6-digit": a browser may end a line after such a hyphen, and leave a letter or two there alone. This invisible mark keeps them with their word. */
const keepPrefix = (text: string): string => text.replace(/([\u05d0-\u05ea]-|(?<![\p{L}\p{N}])[\p{L}\p{N}]-)(?=[\p{L}\p{N}])/gu, '$1\u2060');

export const pageData = (page: PageId, lang: Lang): PageData => {
  // The same reading as the pricing page's words: "Lightor+" keeps its plus in Hebrew and Arabic.
  const text = mapText(fillText(TEXTS[lang], lang), keepPrefix);
  return page === 'help'
    ? { page, lang, text: text.help, ...(lang === DEFAULT_LANG ? { guides: GUIDES } : {}) }
    : { page, lang, text: text.about, sites: sitesOf(lang) };
};

/**
 * Lightor for a search engine, the same organization the home page tells of
 * (index.html). It names no person and no company, and the one way to reach
 * us is the address (Erel, 2026-12-28).
 */
const organization = (lang: Lang): object => ({
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: 'Lightor',
  url: `${ORIGIN}/`,
  logo: { '@type': 'ImageObject', url: `${ORIGIN}/lightor192.png`, width: 192, height: 192 },
  email: SUPPORT_MAIL,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: SUPPORT_MAIL,
    url: helpUrl(lang, ORIGIN),
    availableLanguage: LANGS,
  },
});

/** The page's <head> lines, with its structured data word for word as the page shows it. */
export const headOf = (data: PageData): string => {
  const { page, lang } = data;
  const { seo } = data.text;
  const urlOf = URL_OF[page];
  const url = urlOf(lang, ORIGIN);
  const t = i18n.getFixedT(lang);
  return pageHead({
    lang,
    urlOf,
    seo,
    data:
      data.page === 'help'
        ? [
            { ...webPageData('ContactPage', lang, url, seo), about: organization(lang) },
            questionsData(lang, url, data.text.faq.items),
            crumbsData(lang, url, t('footer.links.support')),
          ]
        : [{ ...webPageData('AboutPage', lang, url, seo), mainEntity: organization(lang) }, crumbsData(lang, url, t('footer.links.about'))],
  });
};

/** Old links to the English part the support page used to have. */
export const ENGLISH_REDIRECT = englishRedirect(helpUrl('en'));
