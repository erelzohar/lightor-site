import { renderToStaticMarkup } from 'react-dom/server';
import { withEntry } from '../blog/words';
import { registerUrl } from '../lib/crossLinks';
import ProductBody from './ProductBody';
import type { ProductLang } from './frames';
import { questionsOf, wordsOf } from './words';

/** What scripts/blog/build.mjs needs of a product page: its content as HTML, its questions, and the posts it sends the reader to. */
export interface ProductPage {
  html: string;
  faq: { question: string; answer: string }[];
  posts: string[];
}

/** A product page's content, or undefined for a page that is written in Markdown. */
export const productPage = (lang: ProductLang, slug: string, entry?: 'shop' | 'booking'): ProductPage | undefined => {
  const words = wordsOf(lang, slug);
  return (
    words && {
      html: renderToStaticMarkup(<ProductBody words={words} lang={lang} start={withEntry(registerUrl(lang), entry)} />),
      faq: questionsOf(lang, slug),
      posts: words.reads.map(({ post }) => post),
    }
  );
};
