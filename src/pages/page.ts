import i18n from '../i18n';
import { LIVE_SITES, liveBlurSrc, liveShotSrc } from '../components/liveSites';
import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/languages';
import { crumbsData, pageHead, questionsData, webPageData } from '../i18n/pageHead';
import { ORIGIN } from '../i18n/seo';
import { SUPPORT_MAIL, aboutUrl, agentUrl, helpUrl } from '../lib/crossLinks';
import { priceWait } from '../lib/priceWait';
import { DRAWN_IN, PRICES, fillText, keepNames, keepPrefix, mapText } from '../pricing/prices';
import type { AboutData, AboutSite, AgentData, HelpData } from './data';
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
 * file, so the six languages' words are not in its bundle. The documents'
 * facts are in documents.ts, those of the page for an address we do not have
 * in missing.ts.
 *
 * A new kind of page is an id and its words in types.ts and text/, its
 * address here, what it carries (data.ts, `pageData`), its structured data
 * (`searchData`), its component in PageApp.tsx, and its addresses in
 * public/sitemap.xml.
 */
export const TEXTS: Record<Lang, PagesText> = { en, he, ar, fr, es, ru };

/** Each page's address, by language. */
export const URL_OF: Record<PageId, (lang: Lang, origin?: string) => string> = { help: helpUrl, about: aboutUrl, agent: agentUrl };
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

/** A language's words, read as the pricing page's are: "Lightor+" keeps its plus in Hebrew and Arabic. */
const wordsIn = (lang: Lang): PagesText => mapText(fillText(TEXTS[lang], lang), keepPrefix);

export const pageData = (page: PageId, lang: Lang): HelpData | AboutData | AgentData => {
  const text = wordsIn(lang);
  switch (page) {
    case 'help':
      return { page, lang, text: text.help, ...(lang === DEFAULT_LANG ? { guides: GUIDES } : {}) };
    case 'about':
      return { page, lang, text: text.about, sites: sitesOf(lang) };
    case 'agent': {
      const { seo, ...words } = text.agent;
      return { page, lang, text: { seo, ...mapText(words, keepNames) }, plans: PRICES[DRAWN_IN[lang]].plans };
    }
  }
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

/** What the page is, for a search engine, word for word as the page shows it. */
const searchData = (data: HelpData | AboutData | AgentData, url: string): object[] => {
  const { lang } = data;
  const { seo } = data.text;
  const t = i18n.getFixedT(lang);
  switch (data.page) {
    case 'help':
      return [
        { ...webPageData('ContactPage', lang, url, seo), about: organization(lang) },
        questionsData(lang, url, data.text.faq.items),
        crumbsData(lang, url, t('footer.links.support')),
      ];
    case 'about':
      return [{ ...webPageData('AboutPage', lang, url, seo), mainEntity: organization(lang) }, crumbsData(lang, url, t('footer.links.about'))];
    case 'agent':
      // Its words again, before `keepNames`: that space is for the eye only.
      return [webPageData('WebPage', lang, url, seo), questionsData(lang, url, wordsIn(lang).agent.faq.items), crumbsData(lang, url, t('footer.links.agent'))];
  }
};

/** The page's <head> lines. The agent's page has a price in it, which waits where the visitor's own is surely another one. */
export const headOf = (data: HelpData | AboutData | AgentData): string => {
  const { page, lang } = data;
  const urlOf = URL_OF[page];
  const head = pageHead({ lang, urlOf, seo: data.text.seo, data: searchData(data, urlOf(lang, ORIGIN)) });
  return page === 'agent' ? `${head}\n    ${priceWait(lang)}` : head;
};
