import type { Lang } from '../i18n/languages';

/** Set by vite.config.ts (`define`); undefined where the code runs without it. */
declare const __LT_BLOG_LANGS__: string[] | undefined;

/**
 * LT-715: the languages whose blog the navbar and the footer link, named by
 * the build (vite.config.ts, `__LT_BLOG_LANGS__`): a language with at least
 * three published posts. Hebrew alone where the build named none (the site's
 * tests load the code without the config).
 */
const BUILT_BLOG_LANGS: readonly string[] = typeof __LT_BLOG_LANGS__ === 'undefined' ? ['he'] : __LT_BLOG_LANGS__;

/** The blog in a language (/blog/, /en/blog/, /ar/blog/), or null when that language has none yet. */
export const blogPath = (lang: Lang, langs: readonly string[] = BUILT_BLOG_LANGS): string | null =>
  !langs.includes(lang) ? null : lang === 'he' ? '/blog/' : `/${lang}/blog/`;

/**
 * The blog a language with none of its own links (the footer, the crawlable
 * summary): the Hebrew one, marked as Hebrew. LT-793 (D6): Russian links the
 * English one instead, and never a Russian blog that does not exist.
 */
const READS_BLOG_OF: Partial<Record<Lang, Lang>> = { ru: 'en' };
export const otherBlogPath = (lang: Lang, langs: readonly string[] = BUILT_BLOG_LANGS): string =>
  blogPath(READS_BLOG_OF[lang] ?? 'he', langs) ?? '/blog/';

/**
 * The sites built with Lightor (LT-715): English and Arabic have their own
 * page, served by lightor-edge like /sites. LT-913: French, Spanish and
 * Russian too (/fr/sites, /es/sites, /ru/sites), each listing every site
 * like the Hebrew one; until then they linked the Hebrew or English one.
 */
const SITES_PAGE: Partial<Record<Lang, string>> = { en: '/en', ar: '/ar', fr: '/fr', es: '/es', ru: '/ru' };
export const sitesUrl = (lang: Lang): string => `https://lightor.app${SITES_PAGE[lang] ?? ''}/sites`;
