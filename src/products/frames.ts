import type { ProductFrame } from './types';

/** The languages that have product pages. */
export type ProductLang = 'he' | 'en';

export const FRAMES: Record<ProductLang, ProductFrame> = {
  he: {
    start: 'מתחילים בחינם',
    free: 'בלי כרטיס אשראי',
    now: 'עכשיו',
    month: 'מחיר לחודש',
    freePlan: 'חינם',
    yes: 'כלול',
    no: 'לא כלול',
    compared: 'מה משווים',
    ask: 'לא מצאתם? כתבו לנו',
    askTo: 'ל-',
    more: 'עוד ב-Lightor',
    reads: 'כדאי לקרוא',
  },
  en: {
    start: 'Start free',
    free: 'No credit card',
    now: 'now',
    month: 'US price a month',
    freePlan: 'Free',
    yes: 'Included',
    no: 'Not included',
    compared: 'What is compared',
    ask: 'Did not find an answer? Write to us:',
    askTo: '',
    more: 'More from Lightor',
    reads: 'Worth reading',
  },
};
