import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { FAQ_LINKS } from '../components/Faq';
import QuestionCard, { type QuestionLink } from '../components/QuestionCard';
import SiteShell from '../components/SiteShell';
import { shotBlurSrc, shotSrc } from '../components/showcaseSites';
import { useCountryPrices } from '../hooks/useLocalPrices';
import { pathFor, type Lang } from '../i18n/languages';
import { accountUrl, legalUrl, registerUrl } from '../lib/crossLinks';
import type { PricingData } from './data';
import { DRAWN_IN, agentPrice, cardPrice, priceText, type PlanPrices } from './prices';
import { PLAN_IDS, type AddonText, type AnswerLink, type Cell, type ChatText, type PlanId, type PricingText } from './types';

/**
 * LT-944: the pricing page, one per language, inside the same frame as the
 * home and the blog. Drawn to HTML when the site is built, with the prices of
 * src/pricing/prices.ts; in the browser the cards take the prices of the
 * visitor's own country. Its looks are in pricing.css, its words in text/.
 */

/** How each plan's card looks: its colours (pricing.css) and its Lighty, a square picture. */
const LOOKS: Record<PlanId, { card: string; lighty: string; side: number }> = {
  free: { card: 'pr-free', lighty: '/lighty-wave.webp', side: 1000 },
  plus: { card: 'pr-main', lighty: '/lighty-cheer.webp', side: 800 },
  pro: { card: 'pr-pro', lighty: '/lighty-growth.webp', side: 640 },
  max: { card: 'pr-max', lighty: '/lighty-party.webp', side: 640 },
};

/** The plan the page puts forward: its column in the table is tinted, as its card stands out. */
const isMain = (id: PlanId) => LOOKS[id].card === 'pr-main';

/** The sites on the two phones in the payments band, in the page's language (src/components/showcaseSites.ts). */
const BAND_SITES: Record<Lang, readonly [string, string]> = {
  he: ['zoharsweets', 'noga-nails'],
  en: ['confetti-comet', 'coral-lacquer'],
  ar: ['halawiyat-albahr', 'layan-beauty-salon'],
  fr: ['petite-boulangerie', 'studio-perle'],
  es: ['lucia-moreno-foto', 'barberia-el-porteno'],
  ru: ['confetti-comet', 'coral-lacquer'],
};

/** The cards' and the table's columns follow the number of plans (pricing.css). */
const COLUMNS = { '--pr-plans': PLAN_IDS.length } as CSSProperties;

/**
 * Monthly or yearly prices: two real radio buttons, the halves of the pill
 * their labels. No state here: both prices are in the page, and the style
 * sheet shows the chosen one, so the switch works before the scripts load and
 * without them.
 */
const Switch = ({ billing }: { billing: PricingText['billing'] }) => (
  <fieldset className="pr-switch">
    <legend className="sr-only">{billing.label}</legend>
    <input type="radio" name="pr-billing" id="pr-month" defaultChecked className="sr-only" />
    <label htmlFor="pr-month">{billing.month}</label>
    <input type="radio" name="pr-billing" id="pr-year" className="sr-only" />
    <label htmlFor="pr-year">{billing.year}</label>
  </fieldset>
);

const PlanCard = ({ id, text, lang, plans }: { id: PlanId; text: PricingText; lang: Lang; plans: PlanPrices }) => {
  const { name, tag, note, points, button } = text.plans[id];
  const { card, lighty, side } = LOOKS[id];
  const price = cardPrice(id, plans, lang);
  return (
    <section className={`pr-card ${card}`} aria-labelledby={`pr-${id}`}>
      <img src={lighty} width={side} height={side} alt="" className="pr-lighty" />
      {tag && <p className="pr-tag">{tag}</p>}
      <h2 id={`pr-${id}`} className="pr-name">
        {name}
      </h2>
      {id === 'free' ? (
        <p className="pr-price">
          <b>{price.month}</b>
        </p>
      ) : (
        <>
          <p className="pr-price pr-by-month">
            <b>{price.month}</b> <span>{text.per.month}</span>
          </p>
          <p className="pr-price pr-by-year">
            <b>{price.year}</b> <span>{text.per.year}</span>
          </p>
        </>
      )}
      {price.canadian && <p className="pr-dollars">{text.cad}</p>}
      <p className="pr-note">{note}</p>
      <ul className="pr-points">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <a href={registerUrl(lang)} className="pr-button">
        {button}
      </a>
    </section>
  );
};

/** Two business sites, on phones. */
const Phones = ({ lang }: { lang: Lang }) => (
  <div className="pr-phones">
    {BAND_SITES[lang].map((sub) => (
      <img
        key={sub}
        src={shotSrc(sub)}
        width={520}
        height={1125}
        alt=""
        loading="lazy"
        decoding="async"
        data-lt-blur="wait"
        style={{ backgroundImage: `url(${shotBlurSrc(sub)})`, backgroundSize: 'cover', backgroundPosition: 'top' }}
      />
    ))}
  </div>
);

/** A customer books in a chat with the agent: a picture, for the eye only, drawn from words so each language has its own. */
const Chat = ({ chat }: { chat: ChatText }) => (
  <div className="pr-chat" aria-hidden="true">
    <p className="pr-chat-name">{chat.name}</p>
    <p className="pr-chat-mine">{chat.ask}</p>
    <div className="pr-chat-agent">
      <p>{chat.offer}</p>
      <p className="pr-chat-times">
        {chat.times.map((time) => (
          <span key={time}>{time}</span>
        ))}
      </p>
    </div>
    <p className="pr-chat-mine">{chat.times[1]}</p>
    <p className="pr-chat-agent">{chat.booked}</p>
  </div>
);

/** What a plan can be bought with, in a band. What else is paid, or the plan that includes it, stands on a line of its own, as big as the text around it. */
const AddonBand = ({ addon, text, lang, plans }: { addon: AddonText; text: PricingText; lang: Lang; plans: PlanPrices }) => {
  const own = addon.price ? null : agentPrice(plans);
  return (
    <section className={`pr-band pr-band-${addon.id}`} aria-labelledby={`pr-${addon.id}`}>
      <div className="pr-band-text">
        <h2 id={`pr-${addon.id}`} className="pr-title">
          {addon.title}
        </h2>
        <p className="pr-lead">{addon.text}</p>
        <p className="pr-band-price">
          <b>
            {own ? (
              <>
                <bdi>{priceText(own, lang)}</bdi> {text.per.month}
              </>
            ) : (
              addon.price
            )}
          </b>{' '}
          <span>{addon.scope}</span>
        </p>
        {own?.currency === 'CAD' && <p className="pr-band-where">{text.cad}</p>}
        <p className="pr-band-note">{addon.note}</p>
        <p className="pr-band-where">{addon.where}</p>
      </div>
      {addon.chat ? <Chat chat={addon.chat} /> : <Phones lang={lang} />}
    </section>
  );
};

/** A cell: ✓ and - are for the eye, a screen reader hears "included" or "not included". */
const CellValue = ({ value, table }: { value: Cell; table: PricingText['table'] }) => {
  if (typeof value === 'string') return <>{value}</>;
  return (
    <>
      {value ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="pr-yes">
          <path d="M5 12.5l4.6 4.6L19 7.4" />
        </svg>
      ) : (
        <span aria-hidden="true" className="pr-no">
          -
        </span>
      )}
      <span className="sr-only">{value ? table.yes : table.no}</span>
    </>
  );
};

/**
 * Every limit, plan by plan. A real table; the roles are written out because
 * the narrow layout lays its rows out as a grid, and a browser drops a table's
 * own roles once its `display` changes. There each group's row says the plans'
 * names again, for the eye only: the heads have scrolled away by then. With no
 * room for columns at all, each value stands beside its plan's name (data-plan).
 */
const PlansTable = ({ text }: { text: PricingText }) => {
  const { table, plans } = text;
  const columns = PLAN_IDS.map((id) => ({ id, name: plans[id].short ?? plans[id].name, look: isMain(id) ? 'pr-tint' : undefined }));
  return (
    <section className="pr-wrap pr-section" aria-labelledby="pr-table">
      <h2 id="pr-table" className="pr-title">
        {table.title}
      </h2>
      <table role="table" className="pr-table" data-plans={PLAN_IDS.length} style={COLUMNS}>
        <caption className="sr-only">{table.title}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              <span className="sr-only">{table.feature}</span>
            </th>
            {columns.map(({ id, name, look }) => (
              <th key={id} role="columnheader" scope="col" className={look}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        {table.groups.map((group) => (
          <tbody key={group.name} role="rowgroup">
            <tr role="row" className="pr-group">
              <th role="rowheader" scope="rowgroup" aria-colspan={columns.length + 1}>
                {group.name}
              </th>
              {columns.map(({ id, name, look }) => (
                <td key={id} aria-hidden="true" className={look}>
                  <span>{name}</span>
                </td>
              ))}
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} role="row">
                <th role="rowheader" scope="row">
                  {row.label}
                </th>
                {columns.map(({ id, name, look }) => (
                  <td key={id} role="cell" data-plan={name} className={look}>
                    <CellValue value={row.cells[id]} table={table} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </section>
  );
};

const Questions = ({ faq, lang }: { faq: PricingText['faq']; lang: Lang }) => {
  const { t } = useTranslation();
  const links: Record<AnswerLink, QuestionLink> = {
    refund: { href: legalUrl('/refund.html', lang), label: t('footer.links.refund') },
    play: { href: FAQ_LINKS.play(lang), label: t('faq.links.play'), store: true },
    appStore: { href: FAQ_LINKS.appStore(lang), label: t('faq.links.appStore'), store: true },
  };
  return (
    <section className="pr-wrap pr-section" aria-labelledby="pr-questions">
      <h2 id="pr-questions" className="pr-title">
        {faq.title}
      </h2>
      <div className="mx-auto max-w-3xl space-y-3">
        {faq.items.map((item) => (
          <QuestionCard key={item.q} q={item.q} a={item.a} links={item.links?.map((key) => links[key])} />
        ))}
      </div>
    </section>
  );
};

const PricingApp = ({ data }: { data: PricingData }) => {
  const { lang, text } = data;
  // Israel's prices too: some of the languages are drawn in dollars. Null
  // until the API answered, and for good when it did not: the page stays.
  const plans = useCountryPrices()?.plans ?? data.plans;
  // Payments are for businesses in Israel for now: right under the plans where
  // the page is drawn in shekels, after the table for everyone else. The
  // WhatsApp agent is under the plans on every page.
  const isLast = ({ id }: AddonText) => id === 'payments' && DRAWN_IN[lang] !== 'il';
  const bands = (addons: AddonText[]) =>
    addons.length > 0 && (
      <div className="pr-wrap pr-section pr-bands">
        {addons.map((addon) => (
          <AddonBand key={addon.id} addon={addon} text={text} lang={lang} plans={plans} />
        ))}
      </div>
    );

  return (
    <SiteShell home={pathFor(lang)} current="pricing">
      <div className="pr">
        <div className="pr-top">
          <header className="pr-wrap pr-head">
            <h1 className="pr-headline">
              {text.h1[0]} <span>{text.h1[1]}</span>
            </h1>
            <p className="pr-lead">{text.lead}</p>
            <Switch billing={text.billing} />
          </header>
          <div className="pr-wrap pr-cards" data-plans={PLAN_IDS.length} style={COLUMNS}>
            {PLAN_IDS.map((id) => (
              <PlanCard key={id} id={id} text={text} lang={lang} plans={plans} />
            ))}
          </div>
          <div className="pr-wrap pr-signup">
            <p>{text.signup}</p>
            <p>
              <a href={accountUrl(lang)}>{text.account}</a>
            </p>
          </div>
        </div>

        {bands(text.addons.filter((addon) => !isLast(addon)))}
        <PlansTable text={text} />
        {bands(text.addons.filter(isLast))}
        <Questions faq={text.faq} lang={lang} />

        <div className="pr-wrap">
          <section className="pr-end" aria-labelledby="pr-end">
            <div>
              <h2 id="pr-end" className="pr-title">
                {text.end.title}
              </h2>
              <p>{text.end.text}</p>
              <a href={registerUrl(lang)} className="pr-button">
                {text.end.button}
              </a>
            </div>
            <img src="/lighty-cheer.webp" width={800} height={800} alt="" loading="lazy" decoding="async" />
          </section>
          <p className="pr-operator">{text.operator}</p>
        </div>
      </div>
    </SiteShell>
  );
};

export default PricingApp;
