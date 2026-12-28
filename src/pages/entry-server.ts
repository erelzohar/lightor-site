import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../i18n';
import type { PageData } from './data';
import PageApp from './PageApp';

export { DEFAULT_LANG, LANGS, isRtl } from '../i18n/languages';
export { DATA_ID } from './data';
export { ENGLISH_REDIRECT, PAGE_IDS, URL_OF, headOf, pageData } from './page';

/**
 * LT-1012: an inner page as HTML. Built by `vite build --ssr` into
 * dist-ssr-pages/ and called by scripts/prerender-pages.mjs, which writes it
 * inside #root of the page. entry-client.tsx takes the drawn page over in the
 * browser.
 */
export const render = async (data: PageData): Promise<string> => {
  await i18n.changeLanguage(data.lang);
  return renderToString(createElement(StrictMode, null, createElement(PageApp, { data })));
};
