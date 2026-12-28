/**
 * LT-1012: the site's inner pages: "Help and contact" and "About us". Each is
 * one page per language, drawn to HTML when the site is built
 * (scripts/prerender-pages.mjs), like the pricing page. The same build draws
 * the documents (documents.ts) and the page for an address we do not have
 * (missing.ts).
 */
export type PageId = 'help' | 'about';

/**
 * Where an answer's link goes. The addresses, by the page's language, are in
 * HelpPage.tsx. The guides are written in Hebrew only: an answer names its
 * guide in every language, and the other languages leave the link out.
 */
export type HelpLink = 'dashboard' | 'pricing' | 'refund' | 'deletion' | 'guideEditor' | 'guideDomain' | 'guideAlerts';

export interface HelpAnswer {
  q: string;
  a: string[];
  links?: HelpLink[];
}

export interface Seo {
  title: string;
  description: string;
}

export interface HelpText {
  seo: Seo;
  h1: string;
  lead: string;
  /** Over the address, on the white card; and under it. */
  mail: { label: string; hint: string };
  /** No site yet; something is not working. */
  start: { title: string; text: string; link: string };
  report: { title: string; text: string; link: string };
  faq: {
    title: string;
    items: HelpAnswer[];
    /** Under the list: the address comes right after `ask`. */
    ask: string;
    home: string;
  };
  /** The words of the links under the answers. */
  links: Record<HelpLink, string>;
}

export interface AboutText {
  seo: Seo;
  h1: string;
  lead: string;
  story: { title: string; text: string[] };
  /** A name and a value a line. The address and the stores are the page's own. No person's or company's name (Erel, 2026-12-28). */
  facts: {
    title: string;
    languages: [name: string, value: string];
    contact: string;
    answer: [name: string, value: string];
    apps: string;
  };
  promises: { title: string; items: { title: string; text: string }[] };
  sites: { title: string; all: string };
}

/** The page for an address we do not have. The names of its other two cards are the bar's and the footer's. */
export interface MissingText {
  h1: string;
  lead: string;
  home: string;
}

export interface PagesText {
  help: HelpText;
  about: AboutText;
  missing: MissingText;
}
