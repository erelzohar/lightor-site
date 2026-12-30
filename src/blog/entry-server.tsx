import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../i18n';
import BlogApp from './BlogApp';
import type { BlogData, BlogLang } from './types';
import { SITES } from '../components/showcaseSites';
import ProductApp, { type ProductData } from '../products/ProductApp';

export { productPage } from '../products/render';
export { blogIndex } from './render';

/**
 * LT-430: built by `vite build --ssr` into dist-ssr/ and called by
 * scripts/blog/build.mjs, which writes each blog page with this HTML inside
 * #root. The browser's entry (entry-client) renders the same tree over it.
 * LT-715: in the page's language (the navbar and the footer follow it), as
 * the browser reads it from the page's address. LT-1022: a product page the
 * same, with an entry of its own (src/products/entry-client).
 */
export const render = async (data: BlogData | ProductData, html: string): Promise<string> => {
  await i18n.changeLanguage(data.lang ?? 'he');
  return renderToString(
    <StrictMode>
      {data.kind === 'product' ? <ProductApp data={data} html={html} /> : <BlogApp data={data} html={html} />}
    </StrictMode>
  );
};

/**
 * LT-698: the showcase sites a landing page may show (its `shots`), so
 * scripts/blog/build.mjs refuses one the page could not draw. LT-766: of the
 * page's language (Hebrew when none is named).
 */
export const showcaseSites = (lang: BlogLang = 'he'): { sub: string; name: string }[] =>
  SITES[lang].map(({ sub, name }) => ({ sub, name }));
