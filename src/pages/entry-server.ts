import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../i18n';
import type { DocumentWords, PageData } from './data';
import PageApp from './PageApp';

export { DEFAULT_LANG, LANGS, isRtl } from '../i18n/languages';
export { englishRedirect } from '../i18n/pageHead';
export { DOCUMENTS, agentAddUrl, legalUrl, registerUrl } from '../lib/crossLinks';
export { agentPrice, priceText } from '../pricing/prices';
export { DATA_ID } from './data';
export { documentHead, documentPage, readDocument } from './documents';
export { MISSING_HEAD, SWAP, missingData, missingTitle } from './missing';
export { PAGE_IDS, URL_OF, headOf, pageData } from './page';

/**
 * LT-1012: an inner page as HTML, a document with its text (`words`). Built by
 * `vite build --ssr` into dist-ssr-pages/ and called by
 * scripts/prerender-pages.mjs, which writes it inside #root of the page.
 * entry-client.tsx takes the drawn page over in the browser.
 */
export const render = async (data: PageData, words?: DocumentWords): Promise<string> => {
  await i18n.changeLanguage(data.lang);
  return renderToString(createElement(StrictMode, null, createElement(PageApp, { data, words })));
};
