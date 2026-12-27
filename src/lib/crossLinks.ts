import type { Lang } from '../i18n/languages';

/**
 * LT-710: the language travels with every link that leaves the site
 * (lightor-qa-lt703/language-spec.md, sections 2 and 3). The page's language
 * is its address; the wizard and the dashboard read `?lang=` at boot.
 */
export const registerUrl = (lang: Lang): string => `https://register.lightor.app/?lang=${lang}`;

/**
 * LT-997: the home page asks the wizard's first question on its own first
 * screen. The answers to tap, by the wizard's own keys and in its order
 * (lightor-register src/lib/guided.ts, KIND_KEYS).
 */
export const START_KINDS = ['salon', 'shop', 'food', 'beauty', 'fitness', 'therapy', 'event'] as const;
export type StartKind = (typeof START_KINDS)[number];

/** The wizard with its first question answered: it opens on the second (lightor-register src/lib/homeAnswer.ts). */
export const kindUrl = (lang: Lang, kind: StartKind): string => `${registerUrl(lang)}&kind=${kind}`;

/** The wizard with the visitor's own words, which it builds from at once: in the fragment, that no server and no other page is told. */
export const sayUrl = (lang: Lang, words: string): string => `${registerUrl(lang)}#${new URLSearchParams({ say: words })}`;

export const dashboardUrl = (lang: Lang): string => `https://dashboard.lightor.app/?lang=${lang}`;

/** LT-944: the account settings in the dashboard, where a plan is bought, changed and cancelled. */
export const accountUrl = (lang: Lang): string => `https://dashboard.lightor.app/account?lang=${lang}`;

/**
 * The two-language pages (terms, privacy, refund, support, accessibility):
 * Hebrew as they are, any other language at their English part, the
 * `#english` section each of them has.
 */
export const legalUrl = (href: string, lang: Lang): string => (lang === 'he' ? href : `${href}#english`);

/**
 * LT-944: the pricing page in `lang`, one page per language (src/pricing).
 * The Hebrew one keeps the address it always had.
 */
export const pricingUrl = (lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/pricing.html` : `${origin}/${lang}/pricing/`);

/** LT-656: Lightor's app on Google Play (the address Erel gave): one page for every country. */
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=app.lightor.dashboard';

/**
 * LT-745: the App Store keeps a page per country. Hebrew and Arabic pages
 * link Israel's; English, French and Spanish pages the United States' one.
 * LT-793: Russian Israel's, like its shekel prices (D10).
 */
const APP_STORE_COUNTRY: Record<Lang, 'il' | 'us'> = { he: 'il', ar: 'il', en: 'us', fr: 'us', es: 'us', ru: 'il' };

/** The app's App Store page for a page in `lang`. */
export const appStoreUrl = (lang: Lang): string =>
  `https://apps.apple.com/${APP_STORE_COUNTRY[lang] ?? 'il'}/app/lightor/id6819305092`;

/**
 * The person's own pick, the cookie `lt_lang` shared by lightor.app and its
 * subdomains (the wizard, the dashboard, the edge's root redirect read it).
 * Written only by the language switch; the page works without it.
 */
export const rememberLanguage = (lang: Lang): void => {
  try {
    const host = window.location.hostname;
    const onLightor = host === 'lightor.app' || host.endsWith('.lightor.app');
    const secure = onLightor || window.location.protocol === 'https:';
    document.cookie = [
      `lt_lang=${lang}`,
      ...(onLightor ? ['Domain=.lightor.app'] : []),
      'Path=/',
      'Max-Age=31536000',
      'SameSite=Lax',
      ...(secure ? ['Secure'] : []),
    ].join('; ');
  } catch {
    /* no cookies here */
  }
};
