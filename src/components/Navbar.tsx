import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { LanguageLinks, LanguageMenu } from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';
import { Folded } from './ui/fold';
import { aboutUrl, agentUrl, dashboardUrl, helpUrl, isDocument, legalUrl, pricingUrl, registerUrl, type DocumentName } from '../lib/crossLinks';
import { blogPath, sitesUrl } from '../lib/siteLinks';
import { pathFor, type Lang } from '../i18n/languages';

/**
 * LT-944: with "Pricing" the links of some languages no longer fit a small
 * laptop on one line: those keep the phone bar up to xl, the others up to lg.
 * French, the longest, also has its links closer together on the smallest
 * screens of xl. Whole class names, so Tailwind finds them.
 */
const BARS = {
  short: { full: 'lg:flex', phone: 'lg:hidden', links: 'xl:gap-1', link: 'px-2 xl:px-3' },
  long: { full: 'xl:flex', phone: 'xl:hidden', links: 'gap-1', link: 'px-3' },
  longest: { full: 'xl:flex', phone: 'xl:hidden', links: '[@media(min-width:85rem)]:gap-1', link: 'px-2 [@media(min-width:85rem)]:px-3' },
};
const BAR_OF: Record<Lang, keyof typeof BARS> = { en: 'short', he: 'short', ar: 'short', fr: 'longest', es: 'long', ru: 'long' };

/**
 * The pages that are the same page in every language, the documents too: from them the language switch opens that page, from any other a language's home.
 * LT-1022: a page that some languages have says where it stands in them (`pages`).
 */
const PATH_OF = { pricing: pricingUrl, help: helpUrl, about: aboutUrl, agent: agentUrl };
const pathOfPage = (current: NavbarProps['current']): ((lang: Lang) => string) => {
  if (isDocument(current)) return (lang) => legalUrl(current, lang);
  return current && current !== 'blog' ? (lang) => PATH_OF[current](lang) : pathFor;
};

/**
 * LT-1012: the bar's colours: everywhere, and over a violet top, where it is
 * white and its start buttons are white with violet words. There a hover
 * darkens: a lighter violet would leave white words too little contrast.
 */
const LOOKS = {
  plain: {
    brand: 'text-gray-950 dark:text-white',
    icon: 'rounded-xl p-2 text-gray-700 transition-colors hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10',
    burger: 'shrink-0',
    link: 'text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white',
    signIn: 'text-gray-700 hover:text-black xl:px-3 dark:text-gray-300 dark:hover:text-white',
    start: 'bg-violet-600 px-4 py-2.5 font-semibold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700 hover:shadow-lg xl:px-5',
    startShort: 'bg-violet-600 font-semibold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700 hover:shadow-lg',
  },
  violet: {
    brand: 'text-white',
    icon: 'rounded-xl p-2 text-white transition-colors hover:bg-black/10',
    burger: 'shrink-0 bg-white/15',
    link: 'text-white hover:bg-black/10',
    signIn: 'text-white hover:bg-black/10 xl:px-3',
    start: 'bg-white px-4 py-2.5 font-semibold text-violet-700 shadow-md shadow-violet-950/20 transition hover:bg-violet-50 hover:shadow-lg xl:px-5',
    startShort: 'bg-white font-semibold text-violet-700 shadow-md shadow-violet-950/20 transition hover:bg-violet-50 hover:shadow-lg',
  },
};

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  /** LT-430: "" on the home page, "/" elsewhere, before the section anchors. */
  home?: string;
  current?: 'blog' | 'pricing' | 'help' | 'about' | 'agent' | DocumentName;
  /** LT-766: a landing page's entry into the wizard (`?for=shop|booking`), for its start buttons too. */
  entry?: 'shop' | 'booking';
  /** LT-976: the page has a start button of its own in its opening (SiteShell). */
  openingStart?: boolean;
  /** LT-1012: the page opens on violet, right behind the bar (SiteShell). */
  top?: 'violet';
  /** LT-1012: a document's bar: no links, no sign-in, no start button (SiteShell). */
  quiet?: boolean;
  /** LT-1022: the page's address in the languages that have it (SiteShell). */
  pages?: Partial<Record<Lang, string>>;
}

/** Dark mode, on and off: in the wide bar, in the phone's menu and in a document's bar. */
const DarkButton = ({ darkMode, toggleDarkMode, className }: Pick<NavbarProps, 'darkMode' | 'toggleDarkMode'> & { className: string }) => {
  const { t } = useTranslation();
  return (
    <button onClick={toggleDarkMode} className={className} aria-label={darkMode ? t('nav.lightMode') : t('nav.darkMode')}>
      {darkMode ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
};

const Navbar = ({ darkMode, toggleDarkMode, home = '', current, entry, openingStart = false, top, quiet = false, pages }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Lang;
  // LT-710: the wizard and the dashboard open in the page's language.
  const REGISTER_URL = `${registerUrl(lang)}${entry ? `&for=${entry}` : ''}`;
  const DASHBOARD_URL = dashboardUrl(lang);
  const blog = blogPath(lang);
  const pathOf = pages ? (l: Lang) => pages[l] ?? pathFor(l) : pathOfPage(current);
  const bar = BARS[BAR_OF[lang]];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // LT-1037: the menu is on the screen: open, or on its way back up. The bar keeps the open menu's solid look till it is up.
  const [shown, setShown] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // LT-976: while the opening's own start button is on the screen (at least
  // half of it, below the bar), the phone bar's one waits. Once the visitor
  // has gone past it, the bar's one comes in and stays for good. Where the
  // first screen ends above it (a short phone) the bar's one comes in too, but
  // only when the page has taken its shape: a landing page's opening slides in,
  // and the font can still change the lines above.
  const [waiting, setWaiting] = useState(openingStart);
  useEffect(() => {
    if (!waiting) return;
    const first = document.getElementById('opening-start');
    const bar = barRef.current;
    if (!first || !bar) {
      setWaiting(false);
      return;
    }
    // Measured once, with the menu closed: open, it is part of the bar's box.
    const edge = bar.getBoundingClientRect().bottom;
    let settled = false;
    const look = () => {
      // Safari lets a page be pulled down past its top. Older ones report it as
      // a scroll below zero, newer ones as a shorter window.innerHeight: so the
      // height of the screen is asked of the document, which stays as it was.
      if (window.scrollY < 0) return;
      const { top, height } = first.getBoundingClientRect();
      const middle = top + height / 2;
      if (middle < edge || (settled && middle > document.documentElement.clientHeight)) setWaiting(false);
    };
    const shape = window.setTimeout(async () => {
      await document.fonts.ready;
      settled = true;
      look();
    }, 1000);
    look();
    window.addEventListener('scroll', look, { passive: true });
    window.addEventListener('resize', look);
    return () => {
      window.clearTimeout(shape);
      window.removeEventListener('scroll', look);
      window.removeEventListener('resize', look);
    };
  }, [waiting]);

  useEffect(() => {
    if (open) {
      setShown(true);
      return;
    }
    const folded = menuRef.current?.firstElementChild;
    const seconds = folded ? parseFloat(getComputedStyle(folded).transitionDuration) : 0;
    const up = window.setTimeout(() => setShown(false), seconds * 1000);
    return () => window.clearTimeout(up);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const links: { href: string; label: string; current?: boolean }[] = [
    { href: `${home}#how`, label: t('nav.how') },
    { href: `${home}#lighty`, label: t('nav.lighty') },
    { href: `${home}#features`, label: t('nav.features') },
    // LT-715: English and Arabic have their own page of sites.
    { href: sitesUrl(lang), label: t('nav.sites') },
    { href: pricingUrl(lang), label: t('nav.pricing'), current: current === 'pricing' },
    // LT-430, LT-715: a language's bar links its own blog once it has one
    // (three posts: Hebrew, English, Arabic); the others reach the Hebrew
    // blog from the footer, marked as Hebrew.
    ...(blog ? [{ href: blog, label: t('nav.blog'), current: current === 'blog' }] : []),
  ];

  // LT-1012: the bar is white over a violet top until it has a background of
  // its own: scrolled, or with the menu open. The drawn HTML is neither.
  const overViolet = top === 'violet' && !scrolled;
  const solid = open || shown;
  const onViolet = overViolet && !solid;
  const look = LOOKS[onViolet ? 'violet' : 'plain'];

  return (
    <header data-over={overViolet ? 'violet' : undefined} className="lt-head fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      {/* The open menu is solid, never blurred, and only colour and shadow
          animate. At the top of the page the bar used to fade a backdrop-blur
          in over the live 3D Lighty right behind it, and phones froze while
          the menu opened. */}
      <nav
        ref={barRef}
        aria-label={t('nav.main')}
        data-on={onViolet ? 'violet' : undefined}
        className={`mx-auto max-w-7xl rounded-2xl transition-[background-color,box-shadow] duration-300 ${
          solid
            ? 'bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:bg-gray-950'
            : scrolled
              ? 'bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-lg dark:bg-black/80'
              : 'bg-transparent'
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-2 px-4 sm:px-5">
          {/* LT-976: where the bar has no room for both the word "Lightor" and
              the start button, the word gives way: it drops to a second line,
              which the link's height leaves out (the link is named anyway). */}
          <div className="min-w-9 flex-1 lg:flex-none">
            <a href={`${home}#home`} className="flex h-12 w-fit max-w-full flex-wrap content-start items-center gap-x-2.5 overflow-hidden" aria-label={t('nav.home')}>
              <img src="/lightor-logo.webp?v=2" alt="" width={36} height={36} className="my-1.5 h-9 w-9 shrink-0" />
              <span className={`nav-brand-name text-xl font-bold ${look.brand}`}>Lightor</span>
            </a>
          </div>

          {quiet ? (
            // Its looks are with the other pages' that open on violet (src/pages/pages.css).
            <div className="nav-quiet">
              <AccessibilityMenu buttonClass={look.icon} />
              <DarkButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} className={look.icon} />
              <LanguageMenu buttonClass={look.icon} pathOf={pathOf} />
            </div>
          ) : (
            <>
              {/* LT-357: the full bar from lg. With the accessibility button it no
                  longer fits a 768px tablet, and in French and Spanish it never
                  did: "start free" ran off the edge. Tablets get the phone bar.
                  LT-944: in some languages from xl (BARS). */}
              <div className={`nav-desktop hidden items-center ${bar.links} ${bar.full}`}>
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={l.current ? 'page' : undefined}
                    className={`whitespace-nowrap rounded-lg py-2 font-medium transition-colors ${bar.link} ${
                      // LT-1027: over the violet it is white, as the others are.
                      l.current && !onViolet ? 'text-violet-700 dark:text-violet-300' : look.link
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </div>

              <div className={`nav-desktop hidden items-center gap-0.5 xl:gap-1.5 ${bar.full}`}>
                <AccessibilityMenu buttonClass={look.icon} />
                <DarkButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} className={look.icon} />
                <LanguageMenu buttonClass={look.icon} pathOf={pathOf} />
                <a href={DASHBOARD_URL} className={`whitespace-nowrap rounded-lg px-2 py-2 font-medium ${look.signIn}`}>
                  {t('nav.signIn')}
                </a>
                <a
                  href={REGISTER_URL}
                  className={`whitespace-nowrap rounded-full ${look.start}`}
                >
                  {t('nav.start')}
                </a>
              </div>

              <div className={`nav-phone flex items-center gap-1 ${bar.phone}`}>
                {/* It rests while the menu is open: the menu has the big one. */}
                <a
                  href={REGISTER_URL}
                  data-waiting={open || waiting || (openingStart ? false : undefined)}
                  className={`nav-start rounded-full ${look.startShort}`}
                >
                  {t('nav.startShort')}
                </a>
                <button
                  ref={buttonRef}
                  onClick={() => setOpen((v) => !v)}
                  className={`${look.icon} ${look.burger}`}
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  aria-label={t('nav.menu')}
                >
                  {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
                </button>
                <AccessibilityMenu buttonClass={look.icon} />
              </div>
            </>
          )}
        </div>

        {!quiet && (
          <div ref={menuRef} id="mobile-menu" data-open={open || undefined} className={`nav-phone-menu ${bar.phone}`}>
            <Folded>
              <div className="border-t border-gray-200/70 px-4 pb-4 pt-2 dark:border-gray-800">
                <ul className="space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        aria-current={l.current ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-3 py-2.5 text-base font-medium text-gray-800 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={DASHBOARD_URL} className="block rounded-lg px-3 py-2.5 text-base font-medium text-gray-800 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10">
                      {t('nav.signIn')}
                    </a>
                  </li>
                </ul>
                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={REGISTER_URL}
                    className="flex-1 rounded-full bg-violet-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-violet-700"
                  >
                    {t('nav.start')}
                  </a>
                  {/* On the open menu's own background, never on violet. */}
                  <DarkButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} className={LOOKS.plain.icon} />
                </div>
                <LanguageLinks pathOf={pathOf} />
              </div>
            </Folded>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
