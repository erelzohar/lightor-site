import type { Lang } from '../i18n/languages';
import type { DocumentName } from '../lib/crossLinks';
import type { PlanPrices } from '../pricing/prices';
import type { GuidesText } from './guides';
import type { AboutText, AgentText, HelpText, MissingText } from './types';

/**
 * A customer's site on the about page: <sub>.lightor.app, its name, what it
 * is, its phone picture with the blurred one that stands in for it until it
 * arrives, and the colour behind them.
 */
export interface AboutSite {
  sub: string;
  name: string;
  about: string;
  shot: string;
  blur: string;
  tile: string;
}

export interface HelpData {
  page: 'help';
  lang: Lang;
  text: HelpText;
  /** The photo guides: on the Hebrew page only, they are written in Hebrew. */
  guides?: GuidesText;
}

export interface AboutData {
  page: 'about';
  lang: Lang;
  text: AboutText;
  sites: AboutSite[];
}

/** LT-1020: the agent's price follows the plans', as on the pricing page: `plans` are the ones the page is drawn with. */
export interface AgentData {
  page: 'agent';
  lang: Lang;
  text: AgentText;
  plans: PlanPrices;
}

/** A document's frame. Its text is not here but in the page alone (`DocumentWords`). */
export interface DocumentData {
  page: 'document';
  name: DocumentName;
  lang: Lang;
  title: string;
  /** "Last updated: December 27, 2026", in the page's language. */
  updated: string;
  /** In which languages the text is there to read, where the page's own is none of them. */
  note?: string;
}

/** The page for an address we do not have. */
export interface MissingData {
  page: 'missing';
  lang: Lang;
  text: MissingText;
  /** The same in the other languages: on the Hebrew page only, the one a visitor without scripts gets in any language. */
  others?: { lang: Lang; said: string; link: string }[];
}

/**
 * LT-1012: what an inner page carries beside its HTML, so the browser can
 * take the drawn page over: which page it is, and the words of that page in
 * its own language, no others.
 */
export type PageData = HelpData | AboutData | AgentData | DocumentData | MissingData;

/** The id of the JSON beside the page. */
export const DATA_ID = 'lt-page-data';

/** A document's text, as HTML: in Hebrew and in English on the Hebrew page, in English on the others. */
export interface DocumentWords {
  he?: string;
  en: string;
}

/** On each part of a document's text, with its language: the browser reads the text there, so the page never carries it twice. */
export const WORDS_ATTR = 'data-lt-words';
