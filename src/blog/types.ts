/**
 * LT-430: what scripts/blog/build.mjs hands a blog page (and, since LT-698,
 * a landing page at the site's root). It is rendered on
 * the build machine (entry-server) and embedded in the page as JSON, so the
 * browser (entry-client) takes over the same page without fetching anything.
 * Dates arrive already written out in the page's language, so the server and
 * the browser print the same text.
 */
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

export interface PostCard {
  slug: string;
  path: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  minutes: number;
  image: BlogImage;
  /** A guide shows how to do something in Lightor itself; an article is general advice. */
  kind: 'article' | 'guide';
  /** The article's first tag, shown as a chip. */
  tag?: string;
  /** Pinned to the top of the blog's page (`featured: true`). */
  featured?: boolean;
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

export interface ArticlePost extends PostCard {
  tags: string[];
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
  | { kind: 'article'; post: ArticlePost; related: PostCard[] }
  | { kind: 'index'; posts: PostCard[] }
  | { kind: 'landing'; page: LandingPage; related: PostCard[] }
) & { lang?: Exclude<BlogLang, 'he'> };

/** The element that holds an article's text, read back by the browser before it takes over. */
export const BODY_ATTR = 'data-blog-body';
export const DATA_ID = 'lt-blog-data';
