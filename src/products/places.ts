import { GOOGLE_PLAY_URL, agentUrl, appStoreUrl, pricingUrl } from '../lib/crossLinks';
import { sitesUrl } from '../lib/siteLinks';
import type { ProductLang } from './frames';
import type { Place } from './types';

/** The address of a place, for a page in `lang`. */
export const hrefOf = (place: Place, lang: ProductLang): string => {
  switch (place) {
    case 'prices':
      return pricingUrl(lang);
    case 'sites':
      return sitesUrl(lang);
    case 'agent':
      return agentUrl(lang);
    case 'google-play':
      return GOOGLE_PLAY_URL;
    case 'app-store':
      return appStoreUrl(lang);
    default:
      return place;
  }
};

/** A store's page opens beside the site, as everywhere on it. */
export const beside = (place: Place) => (place === 'google-play' || place === 'app-store' ? { target: '_blank', rel: 'noopener noreferrer' } : {});

/** A post of the blog in `lang`. */
export const postUrl = (slug: string, lang: ProductLang): string => (lang === 'he' ? `/blog/${slug}/` : `/${lang}/blog/${slug}/`);
