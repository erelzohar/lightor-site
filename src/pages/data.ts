import type { Lang } from '../i18n/languages';
import type { GuidesText } from './guides';
import type { AboutText, HelpText } from './types';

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

/**
 * LT-1012: what an inner page carries beside its HTML, so the browser can
 * take the drawn page over: which page it is, and the words of that page in
 * its own language, no others.
 */
export type PageData = HelpData | AboutData;

/** The id of the JSON beside the page. */
export const DATA_ID = 'lt-page-data';
