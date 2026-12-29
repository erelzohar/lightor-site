import type { Lang } from '../i18n/languages';

/**
 * LT-710: the language travels with every link that leaves the site
 * (lightor-qa-lt703/language-spec.md, sections 2 and 3). The page's language
 * is its address; the wizard and the dashboard read `?lang=` at boot.
 */
export const registerUrl = (lang: Lang): string => `https://register.lightor.app/?lang=${lang}`;

export const dashboardUrl = (lang: Lang): string => `https://dashboard.lightor.app/?lang=${lang}`;

/** LT-944: the account settings in the dashboard, where a plan is bought, changed and cancelled. */
export const accountUrl = (lang: Lang): string => `https://dashboard.lightor.app/account?lang=${lang}`;

/**
 * LT-1012: the documents, by the name of their file in public/, where their
 * words are, in Hebrew and in English. The build puts them into the site's
 * frame, one page per language (src/pages/documents.ts). The Hebrew one keeps
 * the address the stores, Google, Meta and AWS have.
 */
export const DOCUMENTS = ['terms', 'privacy', 'refund', 'data-deletion', 'accessibility'] as const;
export type DocumentName = (typeof DOCUMENTS)[number];
export const isDocument = (name: string | undefined): name is DocumentName => (DOCUMENTS as readonly (string | undefined)[]).includes(name);
export const legalUrl = (name: DocumentName, lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/${name}.html` : `${origin}/${lang}/${name}/`);

/**
 * LT-944: the pricing page in `lang`, one page per language (src/pricing).
 * The Hebrew one keeps the address it always had.
 */
export const pricingUrl = (lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/pricing.html` : `${origin}/${lang}/pricing/`);

/**
 * LT-1012: "Help and contact" and "About us" in `lang`, one page per language
 * (src/pages). The Hebrew help page has the address of the support page it
 * took the place of.
 */
export const helpUrl = (lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/support.html` : `${origin}/${lang}/support/`);
export const aboutUrl = (lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/about/` : `${origin}/${lang}/about/`);

/** LT-1020: the page about the WhatsApp agent in `lang`, one page per language (src/pages). */
export const agentUrl = (lang: Lang, origin = ''): string => (lang === 'he' ? `${origin}/whatsapp-agent/` : `${origin}/${lang}/whatsapp-agent/`);
/** LT-1020: the agent's page in the dashboard: who has no agent yet adds it there (lightor-dashboard, WhatsappInbox.tsx). */
export const agentAddUrl = (lang: Lang): string => `https://dashboard.lightor.app/whatsapp?lang=${lang}`;

/** LT-1012: the one way to reach us, in every language. In a page it is written with src/components/MailLink.tsx. */
export const SUPPORT_MAIL = 'support@lightor.app';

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
