import i18n from '../i18n';
import { LANGS, X_DEFAULT_LANG, pathFor, type Lang } from '../i18n/languages';
import { ORIGIN, SEO, esc } from '../i18n/seo';
import { pricingUrl } from '../lib/crossLinks';
import type { PricingData } from './data';
import { DRAWN_IN, PRICES, fillText, plain } from './prices';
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

/** The brand as the breadcrumb's first step writes it (as scripts/blog/languages.mjs `crumbHome`). */
const HOME_CRUMB: Partial<Record<Lang, string>> = { he: 'לייטור', ar: 'لايتور' };

const jsonLd = (value: object): string => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...value }).replace(/</g, '\\u003c')}</script>`;

/** The six pages and x-default (English, LT-921): the same list on every one of them and in the sitemap. */
export const alternates = (): [hreflang: string, href: string][] => [
  ...LANGS.map((l): [string, string] => [l, pricingUrl(l, ORIGIN)]),
  ['x-default', pricingUrl(X_DEFAULT_LANG, ORIGIN)],
];

/** The page's <head> lines: title, description, canonical, versions, share card, and the structured data, word for word as the page shows it. */
export const pricingHead = ({ lang, text }: PricingData): string => {
  const url = pricingUrl(lang, ORIGIN);
  const title = plain(text.seo.title);
  const description = plain(text.seo.description);
  const { ogLocale, image, imageAlt } = SEO[lang];
  const webPage = {
    '@type': 'WebPage',
    '@id': url,
    url,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { '@type': 'WebSite', name: 'Lightor', url: `${ORIGIN}/` },
    publisher: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'Lightor', url: `${ORIGIN}/` },
  };
  const questions = {
    '@type': 'FAQPage',
    url,
    inLanguage: lang,
    mainEntity: text.faq.items.map(({ q, a }) => ({
      '@type': 'Question',
      name: plain(q),
      acceptedAnswer: { '@type': 'Answer', text: plain(a.join(' ')) },
    })),
  };
  const crumbs: [string, string][] = [
    [HOME_CRUMB[lang] ?? 'Lightor', `${ORIGIN}${pathFor(lang)}`],
    [i18n.getFixedT(lang)('nav.pricing'), url],
  ];
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates().map(([hreflang, href]) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Lightor" />',
    `<meta property="og:locale" content="${ogLocale}" />`,
    ...LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${SEO[l].ogLocale}" />`),
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    jsonLd(webPage),
    jsonLd(questions),
    jsonLd({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], at) => ({ '@type': 'ListItem', position: at + 1, name, item })) }),
  ].join('\n    ');
};

/**
 * Old links reach the English part this page used to have (#english): they
 * open the English page, with the query an ad or an email put on them
 * (?utm_source=...). In the Hebrew page only, before anything else in its
 * <head>, so nothing of the Hebrew page is seen on the way.
 */
export const ENGLISH_REDIRECT = "<script>if(location.hash==='#english')location.replace('/en/pricing/'+location.search)</script>";
