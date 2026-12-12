/**
 * LT-773: Lightor's own profiles, the one list for the footer (Footer.tsx),
 * the home's Organization sameAs (index.html, filled in by localizeHtml in
 * src/i18n/seo.ts) and the blog's publisher (scripts/blog/template.mjs).
 * Plain JavaScript so the blog build (plain Node) can import it too.
 *
 * Erel 2026-12-12: Hebrew pages link the Hebrew accounts, every other
 * language the English ones. LinkedIn is one company page for both.
 */

/** @typedef {'instagram' | 'facebook' | 'linkedin' | 'tiktok'} Network */

const LINKEDIN = 'https://www.linkedin.com/company/lightor/';

/** The accounts written in Hebrew. */
export const HEBREW_PROFILES = Object.freeze({
  instagram: 'https://www.instagram.com/lightor.ai/',
  facebook: 'https://www.facebook.com/profile.php?id=61590494095586',
  linkedin: LINKEDIN,
  tiktok: 'https://www.tiktok.com/@lightor.ai',
});

/** The accounts written in English, for every language but Hebrew. */
export const ENGLISH_PROFILES = Object.freeze({
  instagram: 'https://www.instagram.com/lightor_ai/',
  facebook: 'https://www.facebook.com/profile.php?id=61596628140165',
  linkedin: LINKEDIN,
  tiktok: 'https://www.tiktok.com/@lightor.app',
});

/** The order the footer shows them in, and sameAs lists them in. */
export const NETWORKS = Object.freeze(/** @type {const} */ (['instagram', 'facebook', 'linkedin', 'tiktok']));

/** The page language's accounts: Hebrew for `he`, English for anything else. */
export const profilesFor = (lang) => (lang === 'he' ? HEBREW_PROFILES : ENGLISH_PROFILES);

/** The page language's profile URLs, in NETWORKS order. */
export const profileUrls = (lang) => NETWORKS.map((network) => profilesFor(lang)[network]);
