import type { Lang } from '../i18n/languages';
import type { PlanPrices } from './prices';
import type { PricingText } from './types';

/**
 * LT-944: what a pricing page carries beside its HTML, so the browser can take
 * the drawn page over without the other languages' words: its own words, the
 * prices already written in, and the plans' prices it was drawn with.
 */
export interface PricingData {
  lang: Lang;
  text: PricingText;
  plans: PlanPrices;
}

/** The id of the JSON beside the page. */
export const DATA_ID = 'lt-pricing-data';
