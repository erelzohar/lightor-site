/** LT-1027: types for subjects.mjs. */
import type { BlogLang } from './types';

export type SubjectTint = 'lavender' | 'peach' | 'mint' | 'blue' | 'lilac' | 'sand';
export type SubjectSign = 'window' | 'pointer' | 'calendar' | 'megaphone' | 'sparkles' | 'ticket' | 'checks' | 'briefcase' | 'lightor';

export interface Subject {
  key: string;
  name: string;
  all: string;
  /** None: the guides, which stand on the page itself. */
  tint?: SubjectTint;
  icon: SubjectSign;
}

/** What the order is made from. */
interface Dated {
  slug: string;
  date: string;
  kind: string;
  subject: string;
  place?: number;
}

export type Shape = 'wide' | 'turned' | 'big' | 'small' | 'half';

export declare const GUIDES_SUBJECT: 'guides';
export declare const FRESH_DAYS: number;
export declare const SUBJECTS: Readonly<Record<BlogLang, readonly Subject[]>>;
export declare const subjectOf: (lang: BlogLang, key: string) => Subject | undefined;
/** `today`: YYYY-MM-DD. */
export declare const inOrder: <P extends Dated>(posts: readonly P[], today: string) => P[];
export declare const arrange: <P extends Dated>(posts: readonly P[], lang: BlogLang, today: string) => (Subject & { posts: P[] })[];
export declare const newestOf: (posts: readonly Dated[], today: string) => string[];
export declare const shapesOf: (rows: readonly number[]) => Shape[];
export declare const splitRows: <R>(rows: readonly R[], shape: Shape) => { first: R[]; more: R[]; rest: R[]; drawer: number };
/** What a title is about, and what is in it ("" when it says one thing). */
export declare const titleLines: (title: string) => [string, string];
