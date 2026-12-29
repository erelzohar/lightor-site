import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import i18n from '../i18n';
import type { PricingData } from './data';
import PricingApp from './PricingApp';

export { DEFAULT_LANG, LANGS, isRtl } from '../i18n/languages';
export { SUPPORT_MAIL, accountUrl, agentUrl, pricingUrl, registerUrl } from '../lib/crossLinks';
export { DATA_ID } from './data';
export { ENGLISH_REDIRECT, pricingData, pricingHead } from './page';
export { agentPrice, cardPrice, priceText } from './prices';
export { PLAN_IDS } from './types';

/**
 * LT-944: a pricing page as HTML. Built by `vite build --ssr` into
 * dist-ssr-pricing/ and called by scripts/prerender-pricing.mjs, which writes
 * it inside #root of the language's page. entry-client.tsx takes the drawn
 * page over in the browser.
 */
export const render = async (data: PricingData): Promise<string> => {
  await i18n.changeLanguage(data.lang);
  return renderToString(createElement(StrictMode, null, createElement(PricingApp, { data })));
};
