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

export interface PlanText {
  name: string;
  /** The name in the table's narrow heads, when it is shorter there. */
  short?: string;
  /** Under the price: who the plan is for ("forever" on the free one). */
  note: string;
  points: string[];
  button: string;
  /** The yellow tag over the name. */
  tag?: string;
}

/** The agent's conversation, as the band draws it: a picture made of words. */
export interface ChatText {
  /** The name a customer sees over the chat. */
  name: string;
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
  scope: string;
  /** Under the price, as big as the text around it: what else is paid, or the plan that includes it. */
  note: string;
  where: string;
  chat?: ChatText;
}

export interface TableText {
  title: string;
  /** The heading of the first column, for a screen reader. */
  feature: string;
  /** What ✓ and - say to a screen reader. */
  yes: string;
  no: string;
  groups: { name: string; rows: { label: string; cells: Record<PlanId, Cell> }[] }[];
}

/** Where an answer can point: the refund policy, or the two store pages. */
export type AnswerLink = 'refund' | 'play' | 'appStore';

export interface Question {
  q: string;
  /** Paragraphs. The first one answers the question by itself. */
  a: string[];
  links?: AnswerLink[];
}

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
  /** The switch between monthly and yearly prices. */
  billing: { label: string; month: string; year: string };
  per: { month: string; year: string };
  /** Under a paid plan's price when it is in Canadian dollars. */
  cad: string;
  plans: Record<PlanId, PlanText>;
  signup: string;
  account: string;
  addons: AddonText[];
  table: TableText;
  faq: { title: string; items: Question[] };
  end: { title: string; text: string; button: string };
  operator: string;
}
