import React from 'react';
import { useTranslation } from 'react-i18next';
import { MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { useStill } from '../hooks/useA11yPrefs';
import { isRtl, type Lang } from '../i18n/languages';
import type { DocumentName } from '../lib/crossLinks';

interface SiteShellProps {
  children: React.ReactNode;
  /**
   * LT-430: where the home page's sections live. "" on the home page itself
   * (#how), "/" on the blog (/#how), so the same navbar and footer link back
   * to them.
   */
  home?: string;
  /** The page the navbar marks as current. LT-1012: the inner pages (src/pages) and the documents have no item in it to mark. */
  current?: 'blog' | 'pricing' | 'help' | 'about' | 'agent' | DocumentName;
  /** LT-766: a landing page's entry into the wizard, for the navbar's start buttons. */
  entry?: 'shop' | 'booking';
  /**
   * LT-976: the page opens with a start button of its own
   * (id="opening-start"): the phone bar's one comes in once that has left the
   * screen. Without it the bar has one from the start.
   */
  openingStart?: boolean;
  /** LT-1012: the page opens on violet, right behind the navbar, which is white over it. */
  top?: 'violet';
  /**
   * LT-1012: a document's frame (terms, privacy). The phone apps open these
   * pages from their buying screen, and the stores allow no way from there to
   * our prices: so the bar has the logo and the visitor's own choices alone,
   * and the footer how to reach us and the documents. Nothing in either leads
   * to the prices, the wizard, the dashboard or a store.
   */
  quiet?: boolean;
  /** LT-1022: a page that only some languages have: its address in each of them. The language switch opens it there, and a home in the others. */
  pages?: Partial<Record<Lang, string>>;
}

/**
 * The frame every lightor.app page shares: skip link, navbar, footer, dark
 * mode, the visitor's motion choice. The home page (App), the blog (src/blog),
 * the pricing page (src/pricing) and the inner pages (src/pages) all render
 * inside it.
 */
const SiteShell = ({ children, home = '', current, entry, openingStart, top, quiet, pages }: SiteShellProps) => {
  const { t, i18n } = useTranslation();
  const still = useStill();
  const [darkMode, setDarkMode] = React.useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    // Update theme-color meta tag
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', !darkMode ? '#000000' : '#ffffff');
    }
  };

  React.useEffect(() => {
    document.documentElement.dir = isRtl(i18n.language) ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    // LT-357: framer's reveals hold still when the device asks for less
    // motion, and always once the visitor chooses "stop animations".
    <MotionConfig reducedMotion={still ? 'always' : 'user'}>
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-white dark:bg-primary transition-colors duration-200">
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white dark:focus:bg-black focus:text-black dark:focus:text-white">
            {t('a11y.skip')}
          </a>
          <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} home={home} current={current} entry={entry} openingStart={openingStart} top={top} quiet={quiet} pages={pages} />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer home={home} quiet={quiet} />
        </div>
      </div>
    </MotionConfig>
  );
};

export default SiteShell;
