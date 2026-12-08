import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { LanguageLinks, LanguageMenu } from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';
import { dashboardUrl, registerUrl } from '../lib/crossLinks';
import { blogPath, sitesUrl } from '../lib/siteLinks';
import type { Lang } from '../i18n/languages';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  /** LT-430: "" on the home page, "/" elsewhere, before the section anchors. */
  home?: string;
  current?: 'blog';
  /** LT-766: a landing page's entry into the wizard (`?for=shop|booking`), for its start buttons too. */
  entry?: 'shop' | 'booking';
}

const Navbar = ({ darkMode, toggleDarkMode, home = '', current, entry }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  // LT-710: the wizard and the dashboard open in the page's language.
  const REGISTER_URL = `${registerUrl(i18n.language as Lang)}${entry ? `&for=${entry}` : ''}`;
  const DASHBOARD_URL = dashboardUrl(i18n.language as Lang);
  const blog = blogPath(i18n.language as Lang);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    { href: sitesUrl(i18n.language as Lang), label: t('nav.sites') },
    // LT-430, LT-715: a language's bar links its own blog once it has one
    // (three posts: Hebrew, English, Arabic); the others reach the Hebrew
    // blog from the footer, marked as Hebrew.
    ...(blog ? [{ href: blog, label: t('nav.blog'), current: current === 'blog' }] : []),
  ];

  const iconButton =
    'rounded-xl p-2 text-gray-700 transition-colors hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      {/* The open menu is solid, never blurred, and only colour and shadow
          animate. At the top of the page the bar used to fade a backdrop-blur
          in over the live 3D Lighty right behind it, and phones froze while
          the menu opened. */}
      <nav
        aria-label={t('nav.main')}
        className={`mx-auto max-w-7xl rounded-2xl transition-[background-color,box-shadow] duration-300 ${
          open
            ? 'bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:bg-gray-950'
            : scrolled
              ? 'bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-lg dark:bg-black/80'
              : 'bg-transparent'
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-5">
          <a href={`${home}#home`} className="flex shrink-0 items-center gap-2.5" aria-label={t('nav.home')}>
            <img src="/lightor-logo.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-xl" />
            <span className="nav-brand-name text-xl font-bold text-gray-950 dark:text-white">Lightor</span>
          </a>

          {/* LT-357: the full bar from lg. With the accessibility button it no
              longer fits a 768px tablet, and in French and Spanish it never
              did: "start free" ran off the edge. Tablets get the phone bar. */}
          <div className="nav-desktop hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={l.current ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 font-medium transition-colors ${
                  l.current ? 'text-violet-700 dark:text-violet-300' : 'text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white'
                }`}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="nav-desktop hidden items-center gap-1.5 lg:flex">
            <AccessibilityMenu buttonClass={iconButton} />
            <button onClick={toggleDarkMode} className={iconButton} aria-label={darkMode ? t('nav.lightMode') : t('nav.darkMode')}>
              {darkMode ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>
            <LanguageMenu buttonClass={iconButton} />
            <a href={DASHBOARD_URL} className="rounded-lg px-3 py-2 font-medium text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white">
              {t('nav.signIn')}
            </a>
            <a
              href={REGISTER_URL}
              className="rounded-full bg-violet-600 px-5 py-2.5 font-semibold text-white shadow-md shadow-violet-600/20 transition hover:bg-violet-700 hover:shadow-lg"
            >
              {t('nav.start')}
            </a>
          </div>

          <div className="nav-phone flex items-center gap-1 lg:hidden">
            <button
              ref={buttonRef}
              onClick={() => setOpen((v) => !v)}
              className={iconButton}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t('nav.menu')}
            >
              {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
            <AccessibilityMenu buttonClass={iconButton} />
          </div>
        </div>

        <div
          ref={menuRef}
          id="mobile-menu"
          hidden={!open}
          className="nav-phone-menu border-t border-gray-200/70 px-4 pb-4 pt-2 lg:hidden dark:border-gray-800"
        >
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
            <button onClick={toggleDarkMode} className={iconButton} aria-label={darkMode ? t('nav.lightMode') : t('nav.darkMode')}>
              {darkMode ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
          <LanguageLinks />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
