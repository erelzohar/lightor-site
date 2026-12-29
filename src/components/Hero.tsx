import { useTranslation } from 'react-i18next';
import { CheckCircle2 } from 'lucide-react';
import type { Lang } from '../i18n/languages';
import { registerUrl } from '../lib/crossLinks';
import { sitesUrl } from '../lib/siteLinks';
import { SplashButton } from './ui/splash-button';
import HowItWorks from './HowItWorks';
import RisingTitle from './RisingTitle';
import './until-fonts.css';
import './hero.css';

/**
 * The opening. LT-1002 (Erel): the home is the company's own site, so its
 * first screen says what Lightor does and shows how (HowItWorks), and one button
 * goes to the wizard, which asks its own questions. Its look is hero.css.
 */
const Hero = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Lang;
  const promises = t('hero.trust', { returnObjects: true }) as string[];

  return (
    <section id="home" className="lt-open" aria-labelledby="hero-title">
      <div className="lt-open-grid px-4 sm:px-6 lg:px-8">
        <div className="lt-open-words">
          <h1 id="hero-title" className="lt-open-title">
            <RisingTitle lines={[t('hero.title'), t('hero.titleHighlight')]} joined={lang === 'ar'} />
          </h1>
          <p className="lt-open-lead">{t('hero.subtitle')}</p>
          <p className="lt-open-for">{t('hero.audience')}</p>
          <div className="lt-open-go">
            <SplashButton id="opening-start" href={registerUrl(lang)} joined={lang === 'ar'}>
              {t('hero.cta')}
            </SplashButton>
            <a href={sitesUrl(lang)} className="lt-open-sites">
              {t('hero.sites')}
            </a>
          </div>
          <ul className="lt-trust">
            {promises.map((promise) => (
              <li key={promise}>
                <CheckCircle2 aria-hidden="true" />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </div>
        <HowItWorks />
      </div>
    </section>
  );
};

export default Hero;
