import type { CSSProperties, FocusEvent } from 'react';
import MailLink from '../components/MailLink';
import { GOOGLE_PLAY_URL, appStoreUrl } from '../lib/crossLinks';
import { sitesUrl } from '../lib/siteLinks';
import PageTop from './PageTop';
import type { AboutData, AboutSite } from './data';

/** Made from the logo's master file: the small one of the bar is 128 px wide. */
const LOGO = { src: '/pages/lightor-logo.webp', width: 600, height: 612 };

/** The promises' colours, in their order (pages.css). */
const LOOKS = ['pg-lavender', 'pg-peach', 'pg-mint', 'pg-blue'];

/** A card the Tab key reaches comes in whole: a browser leaves one that is half in view as it is. */
const show = (e: FocusEvent<HTMLUListElement>) => e.target.closest('li')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });

/** A customer's site: the top of its phone picture on a coloured tile, its name and what it is, one link. */
const Site = ({ sub, name, about, shot, blur, tile }: AboutSite) => (
  <li>
    <a href={`https://${sub}.lightor.app`} className="pg-site">
      <span className="pg-tile" style={{ '--pg-tile': tile } as CSSProperties}>
        <img
          src={shot}
          width={600}
          height={1298}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          data-lt-blur="wait"
          style={{ backgroundImage: `url(${blur})`, backgroundSize: 'cover', backgroundPosition: 'top' }}
        />
      </span>
      <b>
        <bdi>{name}</bdi>
      </b>
      <span>{about}</span>
    </a>
  </li>
);

/**
 * LT-1012: "About us", one page per language: why Lightor was built, the
 * facts, what to expect from us, and sites it built. It names no person and
 * no company (Erel, 2026-12-28).
 */
const AboutPage = ({ lang, text, sites }: AboutData) => {
  const { story, facts, promises } = text;
  return (
    <>
      <PageTop h1={text.h1} lead={text.lead} picture={LOGO} />

      <div className="pg-wrap">
        <div className="pg-story">
          <section aria-labelledby="pg-why">
            <h2 id="pg-why" className="pg-title">
              {story.title}
            </h2>
            {story.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
          <section className="pg-facts pg-lavender" aria-labelledby="pg-facts">
            <h2 id="pg-facts" className="sr-only">
              {facts.title}
            </h2>
            <dl>
              <div className="pg-long">
                <dt>{facts.languages[0]}</dt>
                <dd>{facts.languages[1]}</dd>
              </div>
              <div>
                <dt>{facts.contact}</dt>
                <dd>
                  <MailLink />
                </dd>
              </div>
              <div>
                <dt>{facts.answer[0]}</dt>
                <dd>{facts.answer[1]}</dd>
              </div>
              <div>
                <dt>{facts.apps}</dt>
                <dd>
                  <a href={appStoreUrl(lang)} target="_blank" rel="noopener noreferrer">
                    <bdi>App Store</bdi>
                  </a>
                  {lang === 'ar' ? '، ' : ', '}
                  <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
                    <bdi>Google Play</bdi>
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <section className="pg-section" aria-labelledby="pg-promises">
          <h2 id="pg-promises" className="pg-title">
            {promises.title}
          </h2>
          <ul className="pg-promises">
            {promises.items.map((promise, at) => (
              <li key={promise.title} className={`pg-card ${LOOKS[at]}`}>
                <h3 className="pg-card-title">{promise.title}</h3>
                <p>{promise.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pg-section" aria-labelledby="pg-sites">
          <div className="pg-head">
            <h2 id="pg-sites" className="pg-title">
              {text.sites.title}
            </h2>
            <a href={sitesUrl(lang)} className="pg-go">
              {text.sites.all}
            </a>
          </div>
          <ul className="pg-strip" onFocus={show}>
            {sites.map((site) => (
              <Site key={site.sub} {...site} />
            ))}
          </ul>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
