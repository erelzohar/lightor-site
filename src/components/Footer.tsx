import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok } from 'react-icons/fa6';
import MailLink from './MailLink';
import StoreLinks from './StoreLinks';
import type { Lang } from '../i18n/languages';
import { aboutUrl, agentUrl, dashboardUrl, helpUrl, isDocument, legalUrl, pricingUrl, registerUrl } from '../lib/crossLinks';
import { blogPath, otherBlogPath, sitesUrl } from '../lib/siteLinks';
import { profilesFor } from '../lib/socialProfiles.mjs';

/**
 * LT-652: Lightor's own profiles, as icons. LT-773: the URLs come from
 * src/lib/socialProfiles.mjs (also the home's and the blog's sameAs): Hebrew
 * accounts on a Hebrew page, English ones in every other language.
 */
const PROFILES = [
  { network: 'instagram', name: 'Instagram', Icon: FaInstagram },
  { network: 'facebook', name: 'Facebook', Icon: FaFacebook },
  { network: 'linkedin', name: 'LinkedIn', Icon: FaLinkedin },
  { network: 'tiktok', name: 'TikTok', Icon: FaTiktok },
] as const;

/**
 * `own`: shown only in a language that has its text (LT-698: the landing
 * pages are written per language, so each language shows its own: the Hebrew
 * ones in Hebrew, since LT-766 the English ones in English).
 * `quiet`: LT-1012: 'too' is in a document's quiet footer as well (SiteShell),
 * 'only' is in no other.
 */
type FooterLink = { key: string; href: string; own?: boolean; quiet?: 'too' | 'only' };

/** LT-1020: the agent's page is linked once: with what can be built, or after the prices in a language that has no such group. */
const AGENT: FooterLink = { key: 'agent', href: 'https://lightor.app/whatsapp-agent/' };

/** LT-1012: what the site is, what can be built with it (a language with no pages of its own shows no such group), help, and the documents (named as their files are). */
const LINKS: Record<'product' | 'build' | 'help' | 'legal', readonly FooterLink[]> = {
  product: [
    { key: 'how', href: '#how' },
    { key: 'lighty', href: '#lighty' },
    { key: 'features', href: '#features' },
    { key: 'sites', href: 'https://lightor.app/sites' },
    { key: 'pricing', href: 'https://lightor.app/pricing.html' },
    AGENT,
    { key: 'blog', href: 'https://lightor.app/blog/' },
  ],
  build: [
    { key: 'freeSite', href: 'https://lightor.app/free-website-builder/', own: true },
    { key: 'landingPage', href: 'https://lightor.app/landing-page/', own: true },
    { key: 'bookingSystem', href: 'https://lightor.app/booking-system/', own: true },
    { key: 'leadsSystem', href: 'https://lightor.app/leads-system/', own: true },
    { key: 'onlineStore', href: 'https://lightor.app/online-store/', own: true },
    // LT-790: the Hebrew page for "בניית אתר עם סליקה".
    { key: 'websiteWithPayments', href: 'https://lightor.app/website-with-payments/', own: true },
    // LT-766: the English landing pages, in English only.
    { key: 'aiWebsiteBuilder', href: 'https://lightor.app/en/ai-website-builder/', own: true },
    { key: 'smallBusinessWebsite', href: 'https://lightor.app/en/small-business-website/', own: true },
    { key: 'landingPageBuilder', href: 'https://lightor.app/en/landing-page-builder/', own: true },
    { key: 'freeOnlineStore', href: 'https://lightor.app/en/free-online-store/', own: true },
    // LT-780: the English booking page.
    { key: 'onlineBookingSystem', href: 'https://lightor.app/en/booking-system/', own: true },
    // LT-807: the English page on building and running a site from the phone.
    { key: 'websiteBuilderApp', href: 'https://lightor.app/en/website-builder-app/', own: true },
    AGENT,
  ],
  help: [
    // LT-710: these (the questions apart) and the documents take the page's language (`hrefFor`).
    { key: 'support', href: 'https://lightor.app/support.html', quiet: 'too' },
    { key: 'about', href: 'https://lightor.app/about/', quiet: 'too' },
    { key: 'faq', href: '#faq' },
    { key: 'start', href: 'https://register.lightor.app' },
    { key: 'signIn', href: 'https://dashboard.lightor.app' },
  ],
  legal: [
    { key: 'terms', href: 'https://lightor.app/terms.html', quiet: 'too' },
    { key: 'privacy', href: 'https://lightor.app/privacy.html', quiet: 'too' },
    { key: 'refund', href: 'https://lightor.app/refund.html', quiet: 'too' },
    { key: 'data-deletion', href: 'https://lightor.app/data-deletion.html', quiet: 'only' },
    { key: 'accessibility', href: 'https://lightor.app/accessibility.html', quiet: 'too' },
  ],
};

/** LT-430: `home` is "" on the home page and "/" elsewhere, before its section anchors. LT-1012: `quiet` on a document (SiteShell). */
const Footer = ({ home = '', quiet = false }: { home?: string; quiet?: boolean }) => {
  const { t, i18n } = useTranslation();
  const shown = ({ key, own, quiet: inQuiet }: FooterLink) =>
    quiet ? !!inQuiet : inQuiet !== 'only' && (!own || !!i18n.getResource(i18n.language, 'translation', `footer.links.${key}`));
  const lang = i18n.language as Lang;
  // LT-715: a language with a blog of its own links it, named as in the navbar; the rest link the Hebrew one, marked as Hebrew
  // (LT-793: Russian the English one, marked as English).
  const ownBlog = blogPath(lang);
  const profiles = profilesFor(lang);
  const hrefFor = ({ key, href }: FooterLink): string => {
    if (href.startsWith('#')) return `${home}${href}`;
    if (key === 'start') return registerUrl(lang);
    if (key === 'signIn') return dashboardUrl(lang);
    if (key === 'blog') return `https://lightor.app${ownBlog ?? otherBlogPath(lang)}`;
    if (key === 'sites') return sitesUrl(lang);
    if (key === 'pricing') return pricingUrl(lang, 'https://lightor.app');
    if (key === 'agent') return agentUrl(lang, 'https://lightor.app');
    if (key === 'support') return helpUrl(lang, 'https://lightor.app');
    if (key === 'about') return aboutUrl(lang, 'https://lightor.app');
    return isDocument(key) ? legalUrl(key, lang, 'https://lightor.app') : href;
  };
  const labelFor = ({ key }: FooterLink): string => (key === 'blog' && ownBlog && lang !== 'he' ? t('nav.blog') : t(`footer.links.${key}`));
  const withAgent = LINKS.build.some((link) => link.own && shown(link)) ? 'build' : 'product';
  const groups = (Object.keys(LINKS) as (keyof typeof LINKS)[])
    .map((group) => ({ group, links: LINKS[group].filter((link) => shown(link) && (link !== AGENT || group === withAgent)) }))
    .filter(({ links }) => links.length > 0);

  return (
    <footer className="lt-foot bg-black text-[1.05rem] text-white" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* LT-1012: how many stand in a row is in index.css, `.lt-foot-groups`. */}
        <div className="lt-foot-groups" style={{ '--groups': groups.length } as CSSProperties}>
          <div>
            <a href={`${home}#home`} className="inline-flex items-center gap-2.5" aria-label="Lightor">
              <img src="/lightor-logo.webp?v=2" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="text-xl font-bold">Lightor</span>
            </a>
            <p className="mt-4 max-w-xs text-gray-400">{t('footer.tagline')}</p>
            <ul className="mt-5 flex gap-3" aria-label={t('footer.profiles')}>
              {PROFILES.map(({ network, name, Icon }) => (
                <li key={name}>
                  <a
                    href={profiles[network]}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={t('footer.profile', { network: name })}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gray-300 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
            {/* LT-656: the apps, under the profiles. LT-1012: not on a document: the iPhone app opens it, and Apple allows no other store's name in an app. */}
            {!quiet && (
              <>
                <p className="mt-6 text-sm font-semibold text-gray-300">{t('stores.footer')}</p>
                <StoreLinks tone="dark" className="mt-3" />
              </>
            )}
          </div>
          {groups.map(({ group, links }) => (
            <nav key={group} aria-label={t(`footer.${group}`)}>
              <h3 className="text-[1.1rem] font-bold">{t(`footer.${group}`)}</h3>
              <ul className="mt-2">
                {links.map((link) => (
                  <li key={link.key}>
                    <a href={hrefFor(link)} className="block py-[0.32rem] text-gray-400 transition-colors hover:text-white">
                      {labelFor(link)}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {/* LT-1012: what Lightor is and the one way to reach us. It names no person and no company (Erel, 2026-12-28). */}
        <div className="mt-[1.6rem] border-t border-white/10 pt-[1.1rem] text-center leading-[1.7] text-gray-400">
          <p>
            {t('footer.ask')} <MailLink className="whitespace-nowrap py-2 underline underline-offset-4 transition-colors hover:text-white" />
          </p>
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
