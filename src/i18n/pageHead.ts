import { plain } from '../pricing/prices';
import { LANGS, X_DEFAULT_LANG, pathFor, type Lang } from './languages';
import { ORIGIN, SEO, esc } from './seo';

/**
 * LT-944, LT-1012: the <head> of an inner page that has one version per
 * language: the pricing page (src/pricing) and the pages of src/pages. Used
 * only while the site is built and by the tests: the browser never loads this
 * file.
 */

/** A page's address in a language (src/lib/crossLinks.ts): `pricingUrl`, `helpUrl`, `aboutUrl`, `agentUrl`, a document's `legalUrl`. */
type UrlOf = (lang: Lang, origin?: string) => string;

interface SeoWords {
  title: string;
  description: string;
}

/** The brand as the breadcrumb's first step writes it (as scripts/blog/languages.mjs `crumbHome`). */
const HOME_CRUMB: Partial<Record<Lang, string>> = { he: 'לייטור', ar: 'لايتور' };

const jsonLd = (value: object): string => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...value }).replace(/</g, '\\u003c')}</script>`;

/** The page's versions, one per language in `langs`, and x-default (English, LT-921): the same list on every one of them and in the sitemap. */
export const versionsOf = (urlOf: UrlOf, langs: readonly Lang[] = LANGS): [hreflang: string, href: string][] => [
  ...langs.map((l): [string, string] => [l, urlOf(l, ORIGIN)]),
  ['x-default', urlOf(X_DEFAULT_LANG, ORIGIN)],
];

/** What the page is, for a search engine. */
export const webPageData = (type: 'WebPage' | 'ContactPage' | 'AboutPage', lang: Lang, url: string, seo: SeoWords): object => ({
  '@type': type,
  '@id': url,
  url,
  name: plain(seo.title),
  description: plain(seo.description),
  inLanguage: lang,
  isPartOf: { '@type': 'WebSite', name: 'Lightor', url: `${ORIGIN}/` },
  publisher: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'Lightor', url: `${ORIGIN}/` },
});

/** The page's questions, word for word as it shows them. */
export const questionsData = (lang: Lang, url: string, items: readonly { q: string; a: string[] }[]): object => ({
  '@type': 'FAQPage',
  url,
  inLanguage: lang,
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: plain(q),
    acceptedAnswer: { '@type': 'Answer', text: plain(a.join(' ')) },
  })),
});

/** The way to the page: the home, then the page by its `name`. */
export const crumbsData = (lang: Lang, url: string, name: string): object => {
  const steps: [string, string][] = [
    [HOME_CRUMB[lang] ?? 'Lightor', `${ORIGIN}${pathFor(lang)}`],
    [name, url],
  ];
  return { '@type': 'BreadcrumbList', itemListElement: steps.map(([step, item], at) => ({ '@type': 'ListItem', position: at + 1, name: step, item })) };
};

interface PageHead {
  lang: Lang;
  urlOf: UrlOf;
  /** The languages the page is written in, when not in all six: in any other it is the English one again, and says so (canonical). */
  langs?: readonly Lang[];
  seo: SeoWords;
  data: object[];
}

/** The page's <head> lines: title, description, canonical, versions, share card, and the structured data. */
export const pageHead = ({ lang, urlOf, langs = LANGS, seo, data }: PageHead): string => {
  const url = urlOf(lang, ORIGIN);
  const isVersion = langs.includes(lang);
  const title = plain(seo.title);
  const description = plain(seo.description);
  const { ogLocale, image, imageAlt } = SEO[lang];
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${isVersion ? url : urlOf(X_DEFAULT_LANG, ORIGIN)}" />`,
    ...(isVersion ? versionsOf(urlOf, langs) : []).map(([hreflang, href]) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`),
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Lightor" />',
    `<meta property="og:locale" content="${ogLocale}" />`,
    ...langs.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${SEO[l].ogLocale}" />`),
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
    ...data.map(jsonLd),
  ].join('\n    ');
};

/**
 * Old links reach the English part the pricing and the support page used to
 * have, and the documents still have (#english): they open the English page
 * (`path`), with the query an ad or an email put on them (?utm_source=...). In
 * the Hebrew page only, before anything else in its <head>, so nothing of the
 * Hebrew page is seen on the way.
 */
export const englishRedirect = (path: string): string => `<script>if(location.hash==='#english')location.replace('${path}'+location.search)</script>`;
