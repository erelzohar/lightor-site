import { Home, LayoutTemplate, LifeBuoy } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isRtl, pathFor } from '../i18n/languages';
import { helpUrl } from '../lib/crossLinks';
import { sitesUrl } from '../lib/siteLinks';
import PageTop from './PageTop';
import type { MissingData } from './data';

const LIGHTY = { src: '/pages/lighty-cast.webp', width: 505, height: 497 };

/** LT-1012: the page for an address we do not have (missing.ts): three ways on. */
const MissingPage = ({ lang, text, others }: MissingData) => {
  const { t } = useTranslation();
  const ways = [
    { href: pathFor(lang), name: text.home, look: 'pg-lavender', Icon: Home },
    { href: sitesUrl(lang), name: t('nav.sites'), look: 'pg-peach', Icon: LayoutTemplate },
    { href: helpUrl(lang), name: t('footer.links.support'), look: 'pg-mint', Icon: LifeBuoy },
  ];
  return (
    <>
      <PageTop h1={text.h1} lead={text.lead} picture={LIGHTY} />
      <div className="pg-wrap">
        <ul className="pg-doors">
          {ways.map(({ href, name, look, Icon }) => (
            <li key={href}>
              <a href={href} className={`pg-card pg-door ${look}`}>
                <Icon aria-hidden="true" />
                <h2 className="pg-card-title">{name}</h2>
              </a>
            </li>
          ))}
        </ul>
        {others && (
          <noscript>
            {others.map(({ lang: other, said, link }) => (
              <p key={other} lang={other} dir={isRtl(other) ? 'rtl' : 'ltr'} className="pg-other">
                {said} <a href={pathFor(other)}>{link}</a>
              </p>
            ))}
          </noscript>
        )}
      </div>
    </>
  );
};

export default MissingPage;
