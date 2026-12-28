import i18n from '../i18n';
import type { Lang } from '../i18n/languages';
import { crumbsData, pageHead, webPageData } from '../i18n/pageHead';
import { ORIGIN } from '../i18n/seo';
import { isDocument, legalUrl, type DocumentName } from '../lib/crossLinks';
import type { DocumentData, DocumentWords } from './data';
import type { Seo } from './types';

/**
 * LT-1012: the documents (terms, privacy, refund, data deletion,
 * accessibility) inside the site's frame. Their words have one source,
 * public/<name>.html, in Hebrew and in English: the build
 * (scripts/prerender-pages.mjs) reads them there and draws one page per
 * language. The Hebrew page has both texts, like the file; every other one has
 * the English text, in a frame of its own language. Not a letter of a text
 * changes on the way (tests/documents.test.mjs): only the links between the
 * documents do, and what a phone and a screen reader need is added to the
 * tables and the lists of contents.
 *
 * Used only while the site is built and by the tests: the browser never loads
 * this file.
 */

/** The languages the documents are written in. */
const WRITTEN_IN = ['en', 'he'] as const;
type Written = (typeof WRITTEN_IN)[number];
const isWritten = (lang: Lang): lang is Written => (WRITTEN_IN as readonly Lang[]).includes(lang);

/** What the file does not have: its description for a search engine, in English. */
const DESCRIPTION: Record<DocumentName, string> = {
  terms: "Lightor's terms of service: what the service includes, plans, billing and cancellation, your content, your end customers, and liability.",
  privacy: "Lightor's privacy policy: what information is collected, what for, who it is shared with, how long it is kept, and what your rights are.",
  refund: "Lightor's cancellation and refund policy: cancel at any time, and a full refund of the first charge within 14 days.",
  'data-deletion': 'How to delete a Lightor account and the data in it: in the app or the dashboard, by email, Facebook data, and what about the customers of a business.',
  accessibility: "Lightor's accessibility statement: what we did so that everyone can use the site and the signup, and who to contact about accessibility.",
};

/** The line over the English text, where the page's language is another. */
const NOTE: Partial<Record<Lang, string>> = {
  ar: 'هذه الوثيقة متاحة بالإنجليزية والعبرية.',
  fr: 'Ce document est disponible en anglais et en hébreu.',
  es: 'Este documento está disponible en inglés y en hebreo.',
  ru: 'Документ доступен на английском и иврите.',
};

/** The words before the date, in the languages the file does not write it in. */
const UPDATED: Record<Exclude<Lang, Written>, string> = {
  ar: 'آخر تحديث:',
  fr: 'Dernière mise à jour\u00a0:',
  es: 'Última actualización:',
  ru: 'Последнее обновление:',
};

export interface DocumentSource {
  /** The file's own title, with both its names, and its description: the Hebrew page keeps them. */
  seo: Seo;
  title: Record<Written, string>;
  updated: Record<Written, string>;
  /** The day of `updated`. */
  day: Date;
  /** The HTML inside its two parts. */
  words: Record<Written, string>;
}

/** The words of a public/<name>.html. A file that is not built like the others stops the build. */
export const readDocument = (html: string): DocumentSource => {
  const only = (what: string, pattern: RegExp): string => {
    const found = [...html.matchAll(pattern)];
    if (found.length !== 1) throw new Error(`LT-1012: a document has one ${what}, this one has ${found.length}`);
    return found[0][1];
  };
  /** Words for React to write: an entity in them would be shown as it is. */
  const plainWords = (what: string, pattern: RegExp): string => {
    const words = only(what, pattern);
    if (words.includes('&')) throw new Error(`LT-1012: the ${what} of a document has an entity in it: ${words}`);
    return words;
  };
  const updated = {
    he: plainWords('date in Hebrew', /<p class="updated"><bdi>([^<]+)<\/bdi>/g),
    en: plainWords('date in English', /<p class="updated">.*<bdi dir="ltr">([^<]+)<\/bdi><\/p>/g),
  };
  const day = new Date(`${updated.en.replace(/^Last updated: /, '')} UTC`);
  if (Number.isNaN(day.getTime())) throw new Error(`LT-1012: no date in "${updated.en}"`);
  return {
    seo: {
      title: plainWords('title', /<title>([^<]+)<\/title>/g),
      description: plainWords('description', /<meta name="description" content="([^"]+)" \/>/g),
    },
    title: {
      he: plainWords('headline', /<h1>([^<]+)<\/h1>/g),
      en: plainWords('name in English', /<title>[^<]+ · ([^<·]+) · Lightor<\/title>/g),
    },
    updated,
    day,
    words: {
      he: only('part in Hebrew', /<section lang="he">([\s\S]*?)<\/section>/g),
      en: only('part in English', /<section class="en" id="english" lang="en">([\s\S]*?)<\/section>/g),
    },
  };
};

/** On a phone each row of a table is a card (pages.css), and every cell in it says which column it is of. */
const nameCells = (table: string): string => {
  const names = [...table.matchAll(/<th>([^<"]+)<\/th>/g)].map(([, name]) => name);
  let at = 0;
  const named = table.replace(/<td>/g, () => `<td data-name="${names[at++ % names.length]}">`);
  if (!names.length || at % names.length) throw new Error(`LT-1012: ${at} cells do not fill the columns "${names.join('", "')}"`);
  return named;
};

/** What a text gets on its way into the frame, none of it a word: no size of its old page's, its contents named for a screen reader, its tables ready for a phone. */
const framed = (html: string): string =>
  html
    .replace(/ style="[^"]*"/g, '')
    .replace(/<nav class="toc">(?=\s*<strong>([^<"]+)<\/strong>)/g, '<nav class="toc" aria-label="$1">')
    .replace(/<table>[\s\S]*?<\/table>/g, nameCells);

/** The links to another document, or to a place in one (`#en-sms`): to the page a reader of this one would get. */
const linkedIn = (lang: Lang, html: string): string =>
  html.replace(/ href="(?:https:\/\/lightor\.app)?\/([\w-]+)\.html(#[\w-]+)?"/g, (link: string, name: string, place = '') =>
    isDocument(name) ? ` href="${legalUrl(name, lang)}${place === '#english' ? '' : place}"` : link
  );

/** Three of the files open their English part with its name: on the English page that is the headline over it. */
const withoutName = (name: string, html: string): string => {
  const first = html.match(/^\s*<h2>([^<]+)<\/h2>/);
  return first?.[1] === name ? html.slice(first[0].length) : html;
};

/** A document's page in a language: its frame, and its text. */
export const documentPage = (name: DocumentName, lang: Lang, source: DocumentSource): { data: DocumentData; words: DocumentWords } => {
  const { title, updated, day, words } = source;
  const english = linkedIn(lang === 'he' ? 'en' : lang, framed(words.en));
  const note = NOTE[lang];
  return {
    data: {
      page: 'document',
      name,
      lang,
      title: isWritten(lang) ? title[lang] : i18n.getFixedT(lang)(`footer.links.${name}`),
      // Arabic with the digits the rest of the site has.
      updated: isWritten(lang) ? updated[lang] : `${UPDATED[lang]} ${new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : lang, { dateStyle: 'long', timeZone: 'UTC' }).format(day)}`,
      ...(note ? { note } : {}),
    },
    words: lang === 'he' ? { he: framed(words.he), en: english } : { en: lang === 'en' ? withoutName(title.en, english) : english },
  };
};

/**
 * How much of the screen the fixed bar covers, so that what a link leads to
 * stops under it. As a margin over each place it was not enough: the letters
 * can arrive after the jump, the lines above change, and the browser then
 * keeps still the paragraph that ends behind the bar and not the place itself.
 * Here and not in pages.css, which is the help and about pages' too, and where
 * a rule for a page with a document in it (:has) comes too late in Safari.
 */
const UNDER_BAR = '<style>html{scroll-padding-top:4.75rem}</style>';

/** The page's <head> lines. A search engine is told of the Hebrew page and the English one; the others send it to the English one. */
export const documentHead = ({ name, lang, title, note }: DocumentData, source: DocumentSource): string => {
  const urlOf = (l: Lang, origin?: string) => legalUrl(name, l, origin);
  const url = urlOf(lang, ORIGIN);
  const seo = lang === 'he' ? source.seo : { title: `${title} | Lightor`, description: note ?? DESCRIPTION[name] };
  const data = isWritten(lang) ? [webPageData('WebPage', lang, url, seo), crumbsData(lang, url, title)] : [];
  return `${pageHead({ lang, urlOf, langs: WRITTEN_IN, seo, data })}\n    ${UNDER_BAR}`;
};
