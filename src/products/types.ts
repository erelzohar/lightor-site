/**
 * LT-1022: the product pages (/booking-system/, /en/booking-system/ and their
 * like): one page per thing Lightor does, told with the system's own screens.
 * Each has its words in a file of its own, src/products/<lang>/<slug>.ts, and
 * its title, description and search phrase in blog/<lang>/pages/<slug>.md. The
 * words stay on the build machine: the browser gets them once, as the page's
 * HTML (scripts/blog/build.mjs).
 *
 * In a text: **bold**, [words](place) for a link (`Place`), ‹words that stay on
 * one line›, and {il.plusMonth} for a price of src/pricing/prices.ts. Plain "-"
 * only, never an em-dash (LT-350).
 */
export type Tint = 'lavender' | 'mint' | 'peach' | 'blue' | 'sand' | 'lilac';

/** A page of the site by its path, or by name where each language has its own (places.ts). */
export type Place = 'prices' | 'sites' | 'agent' | 'google-play' | 'app-store' | `/${string}/`;

export interface Link {
  text: string;
  to: Place;
}

/** A screen of the system by its name in shots.ts, or /showcase/<site>.webp; a few of them are one screen, put together under each other. */
export type Shot = string | readonly string[];

/** A line a few words of which are asked for, and it opens. */
export interface Drawer {
  title: string;
  points: string[];
}

export interface Note {
  text: string;
  go?: Link;
}

export interface TopText {
  h1: string;
  /** The rest of the headline, under it in smaller letters. */
  sub: string;
  lead: string;
  /** The link beside the start button, to the sites built with Lightor. */
  sites: string;
  /** The phone in the arch, and the one behind it on a computer. */
  first: Shot;
  second: Shot;
  /** What lands on the phone: an alert in the system's own words, or what was written to Lighty. */
  alert?: { title: string; lines: string[] };
  said?: { title: string; text: string };
}

export interface StepText {
  tint: Tint;
  title: string;
  text: string;
  shot: Shot;
}

/** The way through, a card with its screen for every step. */
export interface StepsPart {
  kind: 'steps';
  title: string;
  lead?: string;
  steps: StepText[];
}

/** What the owner has of it: the points, the dashboard on a computer, and on a phone. */
export interface OwnerPart {
  kind: 'owner';
  title: string;
  points: string[];
  drawer?: Drawer;
  wide: string;
  phone: string;
}

export interface CardText {
  tint: Tint;
  /**
   * On a computer: a card is a third of the row. `band` is the whole row,
   * `wide` too, with two screens beside its words, `side` two thirds with the
   * screen beside the words, `half` a half.
   */
  look?: 'band' | 'wide' | 'side' | 'half';
  title: string;
  text: string;
  shot?: Shot;
  /** `wide` only: the second screen. */
  beside?: Shot;
  /** On a phone the frame shows the screen from lower down, or `end`: its last part. */
  low?: boolean | 'end';
  points?: string[];
  numbered?: string[];
  /** Messages in the very words that are sent: when, in which plan, what it says. */
  messages?: { when: string; plan: string; text: string }[];
  drawer?: Drawer;
  go?: Link;
}

/** What else there is. A list among the cards is a row that a finger moves sideways on a phone. */
export interface CardsPart {
  kind: 'cards';
  title: string;
  cards: (CardText | CardText[])[];
}

/** Two things side by side, in words. */
export interface ComparePart {
  kind: 'compare';
  title: string;
  lead?: string;
  /** The two columns, and rows of: what is compared, and what each has. */
  names: [string, string];
  rows: [string, string, string][];
  /** The second column is ours. */
  ours?: boolean;
  note: Note;
}

/** A cell for each plan: has it, has it not, or how much. */
export type PlanCells = [boolean | string, boolean | string, boolean | string, boolean | string];

/** What each plan holds of it. The plans and their prices are the pricing page's (src/pricing). */
export interface PlansPart {
  kind: 'plans';
  title: string;
  rows: { name: string; plans: PlanCells; big?: boolean }[];
  notes: Note[];
  drawer: Drawer;
}

/** The last word before the questions: whom it is for, or how a site is found; and beside it how it starts. */
export interface StartPart {
  kind: 'start';
  who?: { title: string; sites: [string, string, string]; points: string[]; note?: Note };
  found?: { title: string; text: string; points: string[] };
  /** `lighty`: which picture of him stands on the first step; he cheers when none is named. */
  how: { title: string; lead: string; lighty?: 'cast'; steps: { title: string; text: string }[] };
}

export type Part = StepsPart | OwnerPart | CardsPart | ComparePart | PlansPart | StartPart;

export interface ProductWords {
  top: TopText;
  parts: Part[];
  faq: { title: string; items: { q: string; a: string }[] };
  /** Four other pages of ours. */
  more: { tint: Tint; title: string; text: string; to: Place }[];
  /** Posts of the page's blog worth reading, each under a short name. */
  reads: { text: string; post: string }[];
}

/** What is said around every page's own words. */
export interface ProductFrame {
  start: string;
  /** Under the start button's words. */
  free: string;
  /** When an alert came. */
  now: string;
  /** Over the plans' prices. */
  month: string;
  freePlan: string;
  /** What ✓ and - say to a screen reader. */
  yes: string;
  no: string;
  /** The heading of a comparison's first column, for a screen reader. */
  compared: string;
  /** Before our address. */
  ask: string;
  /** The prefix that goes with the address (Hebrew). */
  askTo: string;
  more: string;
  reads: string;
}
