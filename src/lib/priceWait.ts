import type { Lang } from '../i18n/languages';
import { DRAWN_IN } from '../pricing/prices';
import { CRAWLER, PRICES_WAIT } from './localPrices';

/** The longest the amounts wait: a slower answer changes them where they stand, as it always did. */
const LONGEST_MS = 3000;
/** The clocks of the countries with prices of their own (src/pricing/prices.ts), as a browser names them. */
const ISRAEL = 'Asia\\/(?:Jerusalem|Tel_Aviv)|Israel';
const CANADA =
  'Canada\\/.+|America\\/(?:Atikokan|Blanc-Sablon|Cambridge_Bay|Creston|Dawson|Dawson_Creek|Edmonton|Fort_Nelson|Glace_Bay|Goose_Bay|Halifax|Inuvik|Iqaluit|Moncton|Montreal|Nipigon|Rainy_River|Rankin_Inlet|Regina|Resolute|St_Johns|Swift_Current|Thunder_Bay|Toronto|Vancouver|Whitehorse|Winnipeg|Yellowknife)';

/**
 * LT-1020: a page is drawn with one country's prices, and the API answers for
 * the visitor's own a moment after it opens. Where the two surely differ, by
 * the visitor's clock (one in Toronto, on a page drawn in American dollars),
 * "$29" stood there and became "$39" before their eyes: there the amounts
 * (`lt-amount`, index.css) wait covered until they are final. Everyone else
 * sees them at once, and so do a search engine and a reader without scripts.
 * A line of the page's <head>, so it runs before anything is painted.
 */
export const priceWait = (lang: Lang): string => {
  const differs = DRAWN_IN[lang] === 'il' ? `z&&!/^(?:${ISRAEL})$/.test(z)` : `/^(?:${ISRAEL}|${CANADA})$/.test(z)`;
  return `<script>(function(){try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone,c=document.documentElement.classList;if(${differs}&&!${CRAWLER}.test(navigator.userAgent)){c.add('${PRICES_WAIT}');setTimeout(function(){c.remove('${PRICES_WAIT}')},${LONGEST_MS})}}catch(e){}})()</script>`;
};
