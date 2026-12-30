/**
 * LT-430: what scripts/blog/build.mjs hands a blog page (and, since LT-698,
 * a landing page at the site's root). It is rendered on
 * the build machine (entry-server) and embedded in the page as JSON, so the
 * browser (entry-client) takes over the same page without fetching anything.
 * Dates arrive already written out in the page's language, so the server and
 * the browser print the same text.
 */
import type { Subject } from './subjects.mjs';

/** An article's photo, cut by the build into two 16:9 sizes (blog/images/<slug>.jpg). */
export interface BlogImage {
  src640: string;
  src1200: string;
  width: number;
  height: number;
  alt: string;
  /** LT-898: its blurred copy's address (a small webp beside the photo), drawn until the photo arrives. */
  blur?: string;
}

/** What a post says of itself, on a card and over its own text. */
interface PostText {
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  minutes: number;
  image: BlogImage;
}

export interface PostCard extends PostText {
  slug: string;
  path: string;
  /** A guide shows how to do something in Lightor itself; an article is general advice. */
  kind: 'article' | 'guide';
  /** The article's first tag, shown as a chip. */
  tag?: string;
}

/** LT-1027: a post as a row: a small picture, and its title in two lines (subjects.mjs, `titleLines`). */
export interface PostRow {
  path: string;
  lines: [string, string];
  thumb: string;
}

/** LT-1027: what the blog's page draws of a post, and what its order there is made from. */
export interface IndexPost extends Pick<PostCard, 'slug' | 'path' | 'title' | 'date' | 'kind'> {
  /** Its place on the page: subjects.mjs, blog/README.md "Subjects". */
  subject: string;
  place?: number;
  image: BlogImage & { thumb: string };
}

/** A short silent clip shown instead of the photo at the top (blog/videos/<name>). */
export interface BlogVideo {
  mp4: string;
  webm: string;
  /** The clip's last state, shown before it plays and to anyone who asked for less motion. */
  poster: string;
  width: number;
  height: number;
  /** What the clip shows, read out instead of it. */
  alt: string;
}

export interface ArticlePost extends PostText {
  /** LT-1027: over the headline and at the end, each a way to the rest of the subject. */
  subject: Subject;
  video?: BlogVideo;
  /** Who took the photo, as "Name / Unsplash". */
  credit: string;
  /** A guide: the day its steps were checked in the product. */
  verified?: string;
  verifiedLabel?: string;
  updated?: string;
  updatedLabel?: string;
  headings: { id: string; text: string }[];
  ctaTitle?: string;
  ctaText?: string;
}

/**
 * LT-698: a landing page at the site's root (blog/pages/<slug>.md served at
 * /<slug>/): one subject people search for, with the phones of sites built
 * with Lightor. No byline, date, photo or table of contents.
 */
export interface LandingPage {
  slug: string;
  path: string;
  title: string;
  description: string;
  /** The short line above the heading. */
  eyebrow: string;
  /** Showcase sites (src/components/showcaseSites, of the page's language) whose phones it shows. */
  shots: string[];
  /** LT-766: the wizard's entry its buttons open (`for:`, lightor-register LT-736). */
  entry?: 'shop' | 'booking';
  ctaTitle?: string;
  ctaText?: string;
}

/**
 * LT-715: the blog's languages. A page in English or Arabic carries its
 * `lang`; a Hebrew page has none (the blog was Hebrew before LT-715, and its
 * pages' data stays as it was). LT-766: the landing pages too (Hebrew and
 * English).
 */
export type BlogLang = 'he' | 'en' | 'ar';

export type BlogData = (
  | { kind: 'article'; post: ArticlePost; related: PostRow[] }
  /** LT-1027: the blog's page is all in its HTML (BlogIndex.tsx). */
  | { kind: 'index' }
  | { kind: 'landing'; page: LandingPage; related: PostCard[] }
) & { lang?: Exclude<BlogLang, 'he'> };

/** The element that holds a page's HTML (an article's text, the whole of the blog's page), read back by the browser before it takes over. */
export const BODY_ATTR = 'data-blog-body';
export const DATA_ID = 'lt-blog-data';
