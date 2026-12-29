import { shotBlurSrc, shotSrc } from '../components/showcaseSites';
import type { ProductLang } from './frames';
import type { Shot } from './types';

/**
 * LT-1022: the system's own screens, photographed with made-up customers:
 * public/products/<lang>/<name>.webp. Each with its width, its height and the
 * colour that goes on under it where a frame is taller than the picture; the
 * ones that stand in a phone, or are the dashboard on a computer, need none.
 * tests/products.test.mjs holds the list against the files.
 */
type Screen = readonly [width: number, height: number, ground?: string];

export const SCREENS: Record<ProductLang, Record<string, Screen>> = {
  he: {
    'book-top': [900, 1574],
    'book-service': [900, 1398, '#fffef9'],
    'book-day': [900, 1232, '#fffef9'],
    'book-time': [900, 1013, '#fffef9'],
    'book-details': [900, 1332, '#fffef9'],
    'book-code': [900, 1129, '#fffef9'],
    'book-done': [900, 905, '#fffef9'],
    'calendar-phone': [900, 1948],
    'calendar-wide': [1400, 1141],
    'customer-card': [900, 881, '#fff'],
    'hours-day': [900, 547, '#fff'],
    'hours-vacation': [900, 326, '#fff'],
    'booking-questions': [900, 843, '#fff'],
    'class-list': [900, 1434, '#efeafc'],
    'book-paid': [900, 925, '#fffef9'],
    'form-top': [900, 1948],
    'form-filled': [900, 1478, '#fff'],
    'lead-alert': [900, 1052, '#efeafc'],
    'lead-answers': [900, 1092, '#efeafc'],
    'lead-reply': [900, 1057, '#efeafc'],
    'lead-status': [900, 1062, '#efeafc'],
    'lead-customer': [900, 959, '#efeafc'],
    'leads-phone': [900, 1948],
    'leads-wide': [1400, 1041],
    'leads-home': [900, 1948],
    'form-questions': [900, 1172, '#fff'],
    'form-preview': [810, 1062, '#fff'],
    'lead-product': [900, 1190, '#efeafc'],
    'lead-topics': [900, 664, '#efeafc'],
    'site-button': [520, 500, '#fcfaf5'],
    'shop-top': [900, 1948],
    'shop-grid': [900, 1195, '#f7f0e4'],
    'shop-product': [900, 1015, '#f7f0e4'],
    'shop-cart': [900, 1246, '#f7f0e4'],
    'shop-delivery': [900, 1131, '#f7f0e4'],
    'shop-sum': [900, 282, '#fefaf2'],
    'shop-pay': [900, 656, '#fefaf2'],
    'shop-ordered': [900, 1410, '#f7f0e4'],
    'order-phone': [900, 1948],
    'orders-wide': [1400, 1041],
    'product-edit': [900, 1371, '#fff'],
    'product-options': [900, 876, '#fff'],
    'shop-sold-out': [900, 1020, '#f7f0e4'],
    'product-list': [900, 1071, '#efeafc'],
    'landing-bar': [900, 185],
    'landing-top': [900, 1255],
    'landing-title': [900, 1149, '#faf3e7'],
    'landing-gallery': [900, 1477, '#faf3e7'],
    'landing-facts': [900, 1048, '#faf3e7'],
    'landing-questions': [900, 1108, '#faf3e7'],
    'landing-button': [630, 648, '#faf3e7'],
    'landing-form': [900, 1232, '#3a2c22'],
    'site-bar': [478, 101],
    'site-top': [478, 913],
    'wizard-top': [900, 1648, '#000'],
    'wizard-words': [900, 983, '#120a26'],
    'wizard-building': [900, 511, '#120a26'],
    'wizard-wait': [440, 160, '#120a26'],
    'site-ready': [478, 1082, '#bcd9da'],
    'wizard-redesign': [900, 784, '#120a26'],
    'wizard-signup': [900, 755, '#120a26'],
    'editor-sections': [760, 1160, '#fff'],
    'pay-top': [900, 1948],
    'payments-phone': [900, 1948],
    'pay-service': [900, 1072, '#efeafc'],
    'pay-price': [900, 1084, '#fffef9'],
    'pay-details': [900, 1428, '#fffef9'],
    'payments-list': [900, 1085, '#efeafc'],
    'pay-refund': [900, 916, '#efeafc'],
    'pay-deposit': [900, 728, '#efeafc'],
  },
  en: {
    'book-top': [840, 1430],
    'calendar-phone': [840, 1818],
    'book-service': [840, 1375, '#fff'],
    'book-day': [840, 1150, '#fff'],
    'book-time': [840, 1011, '#fff'],
    'book-details': [840, 1284, '#fdfdfd'],
    'book-code': [840, 1100, '#fff'],
    'book-done': [840, 845, '#fff'],
    'calendar-wide': [1360, 1109],
    'customer-card': [840, 894, '#efeff1'],
    'hours-day': [840, 513, '#fbfcff'],
    'hours-vacation': [840, 312, '#fcfaff'],
    'booking-questions': [840, 1020, '#fdfdfd'],
    'class-list': [840, 1519, '#eceff3'],
    'book-manage': [840, 947, '#fff'],
    'shop-top': [840, 1818],
    'products-phone': [840, 1818],
    'product-edit': [840, 1149, '#fff'],
    'product-words': [840, 973, '#fff'],
    'product-options': [840, 827, '#fff'],
    'shop-pictures': [840, 1249, '#f8f1e5'],
    'shop-product': [840, 633, '#f8f1e5'],
    'shop-more': [840, 1366, '#f8f1e5'],
    'products-wide': [1360, 918],
    'shop-home': [840, 1818, '#fdf9f1'],
    'shop-grid': [840, 1008, '#f8f1e5'],
    'shop-sold-out': [840, 775, '#f8f1e5'],
    'product-list': [840, 1053, '#efeafc'],
    'landing-bar': [840, 172],
    'landing-top': [840, 1172],
    'leads-phone': [840, 1818, '#e2d6f2'],
    'landing-title': [840, 1081, '#f8f1e5'],
    'landing-gallery': [840, 1378, '#f6f2ea'],
    'landing-facts': [840, 978, '#f8f1e5'],
    'landing-questions': [840, 1047, '#fdf9f1'],
    'landing-button': [714, 372, '#f8f1e5'],
    'landing-form': [840, 1292, '#392e25'],
    'form-filled': [840, 1488, '#fff'],
    'site-bar': [840, 207],
    'site-top': [840, 1611],
    'wizard-top': [840, 1538, '#000'],
    'wizard-words': [840, 894, '#040307'],
    'wizard-building': [1346, 760, '#06040b'],
    'wizard-wait': [684, 170, '#150c2d'],
    'site-ready': [840, 1818, '#f2ede4'],
    'wizard-redesign': [1360, 1104, '#120a26'],
    'wizard-signup': [1120, 1032, '#120a26'],
    'editor-sections': [760, 1160, '#fff'],
  },
};

export interface Picture {
  src: string;
  width: number;
  height: number;
  /** A small blurred copy that stands in until the picture arrives: a site's phone has one (LT-898). */
  blur?: string;
}

/** A site on a phone: the four of a language's own set, or one of the home page's, which are larger (public/showcase/live). */
const SITE = /^\/showcase\/((live\/)?[a-z0-9-]+)\.webp$/;

/** A picture's address and size. A name that is not in the list stops the build. */
const pictureOf = (name: string, lang: ProductLang): Picture => {
  const [, site, live] = SITE.exec(name) ?? [];
  if (site) return { src: shotSrc(site), width: live ? 600 : 520, height: live ? 1298 : 1125, blur: shotBlurSrc(site) };
  const screen = SCREENS[lang][name];
  if (!screen) throw new Error(`LT-1022: no screen is called "${name}" (${lang}, src/products/shots.ts)`);
  return { src: `/products/${lang}/${name}.webp`, width: screen[0], height: screen[1] };
};

const namesOf = (shot: Shot): readonly string[] => (typeof shot === 'string' ? [shot] : shot);

export const picturesOf = (shot: Shot, lang: ProductLang): Picture[] => namesOf(shot).map((name) => pictureOf(name, lang));

/** The colour under a screen: its last picture's. */
export const groundOf = (shot: Shot, lang: ProductLang): string | undefined => SCREENS[lang][namesOf(shot)[namesOf(shot).length - 1]]?.[2];
