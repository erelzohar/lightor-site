import { useTranslation } from 'react-i18next';
import { FaApple, FaGooglePlay } from 'react-icons/fa6';
import type { Lang } from '../i18n/languages';
import { GOOGLE_PLAY_URL, appStoreUrl } from '../lib/crossLinks';

/**
 * LT-656: Lightor's apps in the stores (the FAQ's answer links the same).
 * LT-745: the App Store page of the page's language (src/lib/crossLinks.ts).
 */
const storesFor = (lang: Lang) => [
  { key: 'appStore', name: 'App Store', href: appStoreUrl(lang), Icon: FaApple },
  { key: 'googlePlay', name: 'Google Play', href: GOOGLE_PLAY_URL, Icon: FaGooglePlay },
] as const;

/**
 * LT-656: the two store buttons, in the site's own look (Apple's badge
 * service is gone, and nothing on the page loads from outside it): the
 * store's mark, a small line and the store's name, as the stores' own
 * badges read. `tone` is the surface they sit on.
 * LT-1020: the name never wraps: Safari can keep the width it had before the
 * page's letters arrived, a little too narrow for "App Store".
 */
const StoreLinks = ({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) => {
  const { t, i18n } = useTranslation();
  const look = tone === 'dark'
    ? 'border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 focus-visible:outline-white'
    : 'border-white/60 bg-black/80 text-white hover:bg-black focus-visible:outline-white';
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`} aria-label={t('stores.label')}>
      {storesFor(i18n.language as Lang).map(({ key, name, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-w-[10.5rem] items-center gap-3 rounded-xl border px-4 py-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${look}`}
          >
            <Icon aria-hidden="true" className="h-7 w-7 shrink-0" />
            <span className="flex flex-col text-start leading-tight">
              <span className="text-xs opacity-80">{t(`stores.${key}`)}</span>
              <span className="whitespace-nowrap text-lg font-semibold" dir="ltr">{name}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default StoreLinks;
