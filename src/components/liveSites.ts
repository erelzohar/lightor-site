import type { Lang } from '../i18n/languages';

/**
 * LT-969: the sites on the home page, each on a phone, right after the
 * opening. The first in every language is a customer's own site that is in
 * use (checked on 2026-12-26), and in Hebrew and English so are all those a
 * wide screen shows at once. A site of ours, made to show a trade or a
 * language, says "Example" under its name.
 *
 * Arabic, French and Spanish have no customers of their own yet, so they take
 * turns: a customer's site, then an example written in the language. Russian
 * has the English sites with Russian captions.
 *
 * Pictures: public/showcase/live/<sub>.webp, a whole phone screen (390 x 844,
 * saved 600 wide) with no phone number, e-mail address or price in it, as the
 * privacy page promises for lightor.app/sites. The landing pages and the
 * pricing page have their own set (./showcaseSites).
 *
 * The terms (section 5) let Lightor show a public site in its marketing; an
 * owner who asks to be left out is removed here by hand.
 */
export interface LiveSite {
  /** <sub>.lightor.app, and the picture's name. */
  sub: string;
  /** As the business writes it. */
  name: string;
  /** What it does, and the city when its site names one, in the page's language. */
  about: string;
  /** A site of ours, not a customer's: the caption says so. */
  example?: true;
}

export const LIVE_SITES: Record<Lang, readonly LiveSite[]> = {
  he: [
    { sub: 'arieledri', name: 'אריאל אדרי', about: 'מספרה, רמלה' },
    { sub: 'zoharsweets', name: 'Zohar Sweets', about: 'מאפייה וקונדיטוריה, רמלה' },
    { sub: 'yehonatan-barber', name: 'יהונתן עיצוב שיער', about: 'מספרה, רמלה' },
    { sub: 'peer-haktav', name: 'פאר הכתב', about: 'תשמישי קדושה, טבריה' },
    { sub: 'atelier-gifts', name: 'אטלייה מתנות ויצירה', about: 'חנות מתנות' },
    { sub: 'maison-studio-decor', name: 'Noam206', about: "גאדג'טים" },
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'צבע ושיפוצים, ונקובר' },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'משקאות אנרגיה' },
  ],
  en: [
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'House painting, Vancouver' },
    { sub: 'misslinzthemystic', name: 'Miss Linz The Mystic', about: 'Handmade tools and decor' },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'Energy drinks' },
    { sub: 'atelier-carthage', name: 'Gadget Findz Arena', about: 'Home and gadgets' },
    { sub: 'ecity-mechanical', name: 'E-City Mechanical', about: 'Workshop tools, Bangalore' },
    { sub: 'maison-vesper', name: 'Maison Vesper', about: 'Fashion' },
    { sub: 'tin-lantern-barber', name: 'Tin Lantern Barbershop', about: 'Barbershop', example: true },
    { sub: 'larkspur-yoga-loft', name: 'Larkspur Yoga Loft', about: 'Yoga studio', example: true },
  ],
  ar: [
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'دهان وترميم، فانكوفر' },
    { sub: 'layan-beauty-salon', name: 'صالون ليان للتجميل', about: 'صالون تجميل', example: true },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'مشروبات طاقة' },
    { sub: 'halawiyat-albahr', name: 'حلويات البحر', about: 'حلويات', example: true },
    { sub: 'atelier-carthage', name: 'Gadget Findz Arena', about: 'أدوات للمنزل' },
    { sub: 'ibtisama-dental', name: 'عيادة ابتسامة', about: 'عيادة أسنان', example: true },
    { sub: 'ecity-mechanical', name: 'E-City Mechanical', about: 'عدد وأدوات، بنغالور' },
    { sub: 'adv-rana-khoury', name: 'مكتب المحامية رنا خوري', about: 'مكتب محاماة', example: true },
  ],
  fr: [
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'Rénovation, Vancouver' },
    { sub: 'petite-boulangerie', name: 'La Petite Boulangerie', about: 'Boulangerie', example: true },
    { sub: 'misslinzthemystic', name: 'Miss Linz The Mystic', about: 'Créations artisanales' },
    { sub: 'studio-perle', name: 'Studio Perle', about: 'Onglerie', example: true },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'Boissons énergisantes' },
    { sub: 'force-club', name: 'Force Club', about: 'Salle de sport', example: true },
    { sub: 'atelier-carthage', name: 'Gadget Findz Arena', about: 'Maison et gadgets' },
    { sub: 'claire-benhamou-psy', name: 'Claire Benhamou', about: 'Psychologue', example: true },
  ],
  es: [
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'Remodelación, Vancouver' },
    { sub: 'barberia-el-porteno', name: 'Barbería El Porteño', about: 'Barbería', example: true },
    { sub: 'misslinzthemystic', name: 'Miss Linz The Mystic', about: 'Piezas hechas a mano' },
    { sub: 'lucia-moreno-foto', name: 'Lucía Moreno', about: 'Fotografía', example: true },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'Bebidas energéticas' },
    { sub: 'tinta-negra', name: 'Tinta Negra', about: 'Tatuajes', example: true },
    { sub: 'atelier-carthage', name: 'Gadget Findz Arena', about: 'Hogar y gadgets' },
    { sub: 'prana-yoga-telaviv', name: 'Prana Yoga', about: 'Yoga', example: true },
  ],
  ru: [
    { sub: 'avenor-painting', name: 'Avenor Painting', about: 'Ремонт, Ванкувер' },
    { sub: 'misslinzthemystic', name: 'Miss Linz The Mystic', about: 'Изделия ручной работы' },
    { sub: 'volt-energy', name: 'Volt Energy', about: 'Энергетические напитки' },
    { sub: 'atelier-carthage', name: 'Gadget Findz Arena', about: 'Дом и гаджеты' },
    { sub: 'ecity-mechanical', name: 'E-City Mechanical', about: 'Инструменты, Бангалор' },
    { sub: 'maison-vesper', name: 'Maison Vesper', about: 'Модная одежда' },
    { sub: 'tin-lantern-barber', name: 'Tin Lantern Barbershop', about: 'Барбершоп', example: true },
    { sub: 'larkspur-yoga-loft', name: 'Larkspur Yoga Loft', about: 'Студия йоги', example: true },
  ],
};

/** The pictures' date: a new set gets a new address, past the 4 h cache (LT-372). */
const LIVE_SHOTS = '2026-12-26';

/** A site's phone screen. */
export const liveShotSrc = (sub: string): string => `/showcase/live/${sub}.webp?v=${LIVE_SHOTS}`;

/** LT-898: its small blurred copy, written beside it by scripts/showcase-blur.mjs at build time. */
export const liveBlurSrc = (sub: string): string => `/showcase/live/${sub}.blur.webp?v=${LIVE_SHOTS}`;
