import MailLink from '../components/MailLink';
import QuestionCard, { type QuestionLink } from '../components/QuestionCard';
import { pathFor } from '../i18n/languages';
import { dashboardUrl, legalUrl, pricingUrl, registerUrl } from '../lib/crossLinks';
import PageTop from './PageTop';
import type { HelpData } from './data';
import type { GuidesText } from './guides';
import type { HelpLink, HelpText } from './types';

const LIGHTY = { src: '/pages/lighty-cheer.webp', width: 547, height: 570 };

/** A photo guide's address. The blog that has them is the Hebrew one. */
const guideUrl = (slug: string): string => `/blog/${slug}/`;

/** One of the two ways on, under the top: a coloured card with a link. */
const Way = ({ look, href, title, text, link }: HelpText['start'] & { look: string; href: string }) => (
  <section className={`pg-card ${look}`}>
    <h2 className="pg-card-title">{title}</h2>
    <p>{text}</p>
    <a href={href} className="pg-go">
      {link}
    </a>
  </section>
);

/** Each guide is a card with a piece of the dashboard; the rest are links in the line under the cards. */
const Guides = ({ guides }: { guides: GuidesText }) => (
  <section className="pg-section" aria-labelledby="pg-guides">
    <h2 id="pg-guides" className="pg-title">
      {guides.title}
    </h2>
    <ul className="pg-guides">
      {guides.cards.map(({ name, slug, tint, width, height }) => (
        <li key={slug}>
          <a href={guideUrl(slug)} className={`pg-guide pg-${tint}`}>
            <b>{name}</b>
            <span>
              <img src={`/pages/${slug}.webp`} width={width} height={height} alt="" loading="lazy" decoding="async" />
            </span>
          </a>
        </li>
      ))}
    </ul>
    <p className="pg-more">
      {guides.more}
      {guides.links.map(({ name, slug }, at) => (
        <span key={slug}>
          {at ? ', ' : ' '}
          <a href={guideUrl(slug)}>{name}</a>
        </span>
      ))}
    </p>
  </section>
);

/**
 * LT-1012: "Help and contact", one page per language: how to write to us, the
 * photo guides (in Hebrew), and short answers. It took the place of the
 * support page.
 */
const HelpPage = ({ lang, text, guides }: HelpData) => {
  // A guide's link is on the page that has the guides, the Hebrew one.
  const guide = (slug: string) => (guides ? guideUrl(slug) : null);
  const hrefs: Record<HelpLink, string | null> = {
    dashboard: dashboardUrl(lang),
    pricing: pricingUrl(lang),
    refund: legalUrl('/refund.html', lang),
    deletion: legalUrl('/data-deletion.html', lang),
    guideEditor: guide('guide-site-editor'),
    guideDomain: guide('guide-connect-domain'),
    guideAlerts: guide('guide-owner-alerts'),
  };
  const linksOf = (keys: readonly HelpLink[] = []): QuestionLink[] =>
    keys.flatMap((key) => {
      const href = hrefs[key];
      return href ? [{ href, label: text.links[key] }] : [];
    });

  return (
    <>
      <PageTop h1={text.h1} lead={text.lead} picture={LIGHTY}>
        <MailLink className="pg-mail">
          <span>{text.mail.label}</span>
        </MailLink>
        <p className="pg-hint">{text.mail.hint}</p>
      </PageTop>

      <div className="pg-wrap">
        <div className="pg-ways">
          <Way {...text.start} href={registerUrl(lang)} look="pg-lavender" />
          <Way {...text.report} href={dashboardUrl(lang)} look="pg-peach" />
        </div>

        {guides && <Guides guides={guides} />}

        <section className="pg-section pg-faq" aria-labelledby="pg-questions">
          <h2 id="pg-questions" className="pg-title">
            {text.faq.title}
          </h2>
          <div>
            <div className="pg-questions">
              {text.faq.items.map(({ q, a, links }, at) => (
                <QuestionCard key={q} q={q} a={a} links={linksOf(links)} open={at === 0 || undefined} />
              ))}
            </div>
            <p className="pg-end">
              {text.faq.ask} <MailLink />
            </p>
            <a href={`${pathFor(lang)}#faq`} className="pg-go">
              {text.faq.home}
            </a>
          </div>
        </section>
      </div>
    </>
  );
};

export default HelpPage;
