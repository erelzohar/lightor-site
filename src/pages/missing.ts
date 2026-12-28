import { DEFAULT_LANG, LANGS, type Lang } from '../i18n/languages';
import { DATA_ID, type MissingData } from './data';
import { TEXTS } from './page';

/**
 * LT-1012: the page for an address we do not have. nginx answers it, with
 * status 404, at that very address, so its language is not known when the site
 * is built: dist/404.html has all six drawings, the Hebrew one in its place
 * and the others each in a <template>. `PICK`, in the <head>, chooses the
 * visitor's language before anything is painted, and `SWAP`, after the
 * drawings, puts the chosen one in place; React then takes that one over. A
 * visitor without scripts gets the Hebrew one, with a line in each of the
 * other languages.
 *
 * Used only while the site is built and by the tests.
 */

/** The site in another language, for that line. */
const SITE_IN: Record<Exclude<Lang, 'he'>, string> = {
  en: 'Lightor in English',
  ar: 'لايتور بالعربية',
  fr: 'Lightor en français',
  es: 'Lightor en español',
  ru: 'Lightor на русском',
};

/** Every language but the default one: these have a folder of their own. */
const OTHERS = LANGS.filter((lang): lang is Exclude<Lang, 'he'> => lang !== DEFAULT_LANG);

export const missingData = (lang: Lang): MissingData => ({
  page: 'missing',
  lang,
  text: TEXTS[lang].missing,
  ...(lang === DEFAULT_LANG ? { others: OTHERS.map((l) => ({ lang: l, said: `${TEXTS[l].missing.h1}.`, link: SITE_IN[l] })) } : {}),
});

/** On <html> while the drawing in the page's place is not the chosen one, with the chosen language. */
const WAITING = 'data-lt-lang';

/** The language: the address's own (/fr/...), the one this person chose before (rememberLanguage), their browser's, and then Hebrew. */
export const PICK = `<script>(function(d){var m=/^\\/(${OTHERS.join('|')})(?:\\/|$)/.exec(location.pathname)||/(?:^|; )lt_lang=(${LANGS.join('|')})(?:;|$)/.exec(d.cookie),n=navigator.languages||[],i=0,l;for(;!m&&i<n.length;i++)m=/^(${LANGS.join('|')}|iw)\\b/i.exec(n[i]);l=m?m[1].toLowerCase():'';if(l&&l!=='${DEFAULT_LANG}'&&l!=='iw')d.documentElement.setAttribute('${WAITING}',l)})(document)</script>`;

export const SWAP = `<script>(function(d){var h=d.documentElement,t=d.querySelector('template[lang="'+h.getAttribute('${WAITING}')+'"]');if(t){d.getElementById('${DATA_ID}').remove();d.getElementById('root').replaceWith(t.content);h.lang=t.lang;h.dir=t.dir;d.title=t.title}h.removeAttribute('${WAITING}')})(document)</script>`;

export const missingTitle = (lang: Lang): string => `${TEXTS[lang].missing.h1} | Lightor`;

/** The page's <head> lines. No search engine keeps an address we do not have. */
export const MISSING_HEAD = [
  `<title>${missingTitle(DEFAULT_LANG)}</title>`,
  '<meta name="robots" content="noindex" />',
  PICK,
  `<style>html[${WAITING}] #root{display:none}</style>`,
].join('\n    ');
