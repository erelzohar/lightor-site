import type { TFunction } from 'i18next';
import type { FaqItem } from '../components/Faq';
import type { Lang } from '../i18n/languages';
import { DRAWN_IN, PRICES, planWords, type PlanPrices } from '../pricing/prices';

/**
 * The home's questions as the page in `lang` prints them. The plan prices in
 * an answer are those of the visitor's country once the API sent them
 * (`plans`, LT-695). Until then they are the ones the language's pricing page
 * is drawn with (LT-944): shekels in Hebrew, Arabic and Russian, US dollars in
 * English, French and Spanish. Everything that reads the questions goes
 * through here: the page, and its FAQPage data (entry-server.tsx), which
 * always has the drawn prices.
 */
export const faqItems = (t: TFunction, lang: Lang, plans?: PlanPrices | null): FaqItem[] =>
  t('faq.items', { returnObjects: true, ...planWords(plans ?? PRICES[DRAWN_IN[lang]].plans, lang) }) as FaqItem[];
