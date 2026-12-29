/**
 * LT-944: the pricing page. One page per language, each with its words in a
 * file of its own (src/pricing/text/<lang>.ts), so the home and the blog do
 * not carry them.
 */

/** Every plan, in the order the cards and the table show them. */
export const PLAN_IDS = ['free', 'plus', 'pro', 'max'] as const;
export type PlanId = (typeof PLAN_IDS)[number];
export type PaidPlanId = Exclude<PlanId, 'free'>;
export const PAID_PLAN_IDS = PLAN_IDS.filter((id): id is PaidPlanId => id !== 'free');

/** A table cell: included, not included, or how much. */
export type Cell = boolean | string;

/** LT-1020: how much of a thing a plan has: "200", "bookings a month". The words follow the number (Arabic, Russian). */
export interface SizeText {
  count: string;
  what: string;
}

export interface PlanText {
  name: string;
  /** The name in the table's narrow heads, when it is shorter there. */
  short?: string;
  /** The yellow tag over the name. */
  tag?: string;
  /** The free plan only: "forever", where a paid one says "a month". */
  per?: string;
  /** Bookings a month and products, what tells the plans apart: beside the name, and in the table again. */
  sizes: SizeText[];
  /** A paid plan only, over its points: the plan whose all it has too. */
  more?: string;
  points: string[];
  button: string;
  /** Under the button: what is good to know before it is pressed. */
  next: string;
}

/** The agent's conversation, as its band draws it: a picture made of words. */
export interface ChatText {
  ask: string;
  offer: string;
  times: string[];
  booked: string;
}

/** An extra a plan can be bought with, in a band of its own. */
export interface AddonText {
  id: 'payments' | 'whatsapp';
  title: string;
  text: string;
  /** Sold in one country only: its price in words. Without it the band shows the price of the visitor's own country (AGENT_PRICES). */
  price?: string;
  /** What else is paid, or the plan that includes it, and where it is sold for now. */
  note: string;
  /** The link to the page that tells all of it. The payments' page is in Hebrew only, and so is its link. */
  link?: string;
  chat?: ChatText;
}

export interface TableText {
  title: string;
  /** The heading of the first column, for a screen reader. */
  feature: string;
  /** What ✓ and - say to a screen reader. */
  yes: string;
  no: string;
  /** A group is a drawer, and `hint` says what is in it. `why`: a few words under a row that is not clear by its name. */
  groups: { name: string; hint: string; rows: { label: string; why?: string; cells: Record<PlanId, Cell> }[] }[];
}

/** Where an answer can point: the refund policy, or the two store pages. */
export type AnswerLink = 'refund' | 'play' | 'appStore';

export interface Question {
  q: string;
  /** Paragraphs. The first one answers the question by itself. */
  a: string[];
  links?: AnswerLink[];
}

/** LT-1020: how many questions the page shows; the rest are behind one line (`more`). */
export const FIRST_QUESTIONS = 6;

/**
 * The page's words in one language. A price is never typed in a sentence: it
 * is a name in braces, such as {il.plusMonth} or {us.cents}, filled from
 * src/pricing/prices.ts, so an amount is written in one place. The Canadian
 * names are bare numbers: the sentence says "Canadian dollars" itself.
 */
export interface PricingText {
  seo: { title: string; description: string };
  /** The heading: plain words, then the part in the brand's violet. */
  h1: [string, string];
  lead: string;
  /** LT-1020: three things that set a mind at rest, before any price. */
  calm: { title: string; text: string }[];
  /** The switch between monthly and yearly prices. */
  billing: { label: string; month: string; year: string };
  per: { month: string; year: string };
  /** Once on the page, when its prices are in Canadian dollars. */
  cad: string;
  plans: Record<PlanId, PlanText>;
  account: string;
  addons: { title: string; items: AddonText[] };
  table: TableText;
  /** `ask` stands right before our address, with its own space after it; `answer` after it. */
  faq: { title: string; items: Question[]; more: string; ask: string; answer: string };
  end: { title: string; text: string; button: string };
  operator: string;
}
