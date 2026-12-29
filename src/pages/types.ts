/**
 * LT-1012: the site's inner pages: "Help and contact", "About us" and, since
 * LT-1020, the WhatsApp agent. Each is one page per language, drawn to HTML
 * when the site is built
 * (scripts/prerender-pages.mjs), like the pricing page. The same build draws
 * the documents (documents.ts) and the page for an address we do not have
 * (missing.ts).
 */
export type PageId = 'help' | 'about' | 'agent';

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

/** A few words in bold, and what they mean. */
export interface AgentPoint {
  title: string;
  text: string;
}

/** What a customer writes to the agent, and what the agent does with it. `lang`: the message is in another language than the page's. */
export interface AgentAct extends AgentPoint {
  ask: string;
  lang?: 'en' | 'es';
}

/** The conversation on the phone at the top: a picture made of words. */
export interface AgentChat {
  /** The business, and under its name what WhatsApp says about the number. */
  name: string;
  about: string;
  ask: string;
  offer: string;
  times: string[];
  booked: string;
}

/**
 * LT-1020: the WhatsApp agent's page. Every sentence is a fact of
 * blog/FACTS.md ("The WhatsApp agent"). Its price is not here: it follows the
 * visitor's country, as on the pricing page (src/pricing/prices.ts).
 */
export interface AgentText {
  seo: Seo;
  h1: string;
  lead: string;
  /** After the price: on which plans, and the plan that has the agent in its own price. */
  cost: { any: string; max: string };
  month: string;
  /** Under the price, when it is in Canadian dollars. */
  cad: string;
  /** No site yet, and a site already. */
  start: string;
  have: string;
  chat: AgentChat;
  acts: { title: string; items: AgentAct[] };
  /** The owner's side: the conversations in the dashboard. */
  owner: { title: string; items: AgentPoint[] };
  how: { title: string; lead: string; steps: AgentPoint[] };
  price: { title: string; plans: string; points: AgentPoint[] };
  /** `ask` stands right before our address, with its own space after it. */
  faq: { title: string; items: { q: string; a: string[] }[]; ask: string };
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
  agent: AgentText;
  missing: MissingText;
}
