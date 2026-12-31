import { Fragment, useEffect, useRef, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FAQ_LINKS } from '../components/Faq';
import MailLink from '../components/MailLink';
import QuestionCard, { type QuestionLink } from '../components/QuestionCard';
import SiteShell from '../components/SiteShell';
import { shotBlurSrc, shotSrc } from '../components/showcaseSites';
import { Folded, HeadFold } from '../components/ui/fold';
import { whole } from '../components/whole';
import { useCountryPrices } from '../hooks/useLocalPrices';
import { isRtl, pathFor, type Lang } from '../i18n/languages';
import { accountUrl, agentUrl, legalUrl, registerUrl } from '../lib/crossLinks';
import type { PricingData } from './data';
import { DRAWN_IN, agentPrice, cardPrice, priceText, type PlanPrices } from './prices';
import { FIRST_QUESTIONS, PLAN_IDS, type AddonText, type AnswerLink, type Cell, type ChatText, type PlanId, type PricingText, type Question } from './types';

/**
 * LT-944: the pricing page, one per language, inside the same frame as the
 * home and the blog. Drawn to HTML when the site is built, with the prices of
 * src/pricing/prices.ts; in the browser the cards take the prices of the
 * visitor's own country. Its looks are in pricing.css, its words in text/.
 * LT-1020: most of it waits in drawers, so that it is short: the plans' on a
 * phone, the table's and the later questions' everywhere. They open without a
 * script, and their words are in the page's HTML while closed.
 */

/** The icons of the calm strip, in the order of its texts: an arrow that turns back, a site's window, a shield. */
const CALM_ICONS = [
  ['M3.5 12a8.5 8.5 0 1 0 2.6-6.1', 'M3.2 4.2v4h4'],
  ['M6 4.5h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3z', 'M3 9.2h18', 'M9 14.6l2 2 4-4'],
  ['M12 3.2l7.2 2.7v5.5c0 4.4-3 7.8-7.2 9.4-4.2-1.6-7.2-5-7.2-9.4V5.9z', 'M8.8 11.9l2.3 2.3 4.2-4.3'],
];

/** How each plan's card looks: its colours (pricing.css) and its Lighty, a square picture. */
const LOOKS: Record<PlanId, { card: string; lighty: string; side: number }> = {
  free: { card: 'pr-free', lighty: '/lighty-wave.webp', side: 1000 },
  plus: { card: 'pr-main', lighty: '/lighty-cheer.webp', side: 800 },
  pro: { card: 'pr-pro', lighty: '/lighty-growth.webp', side: 640 },
  max: { card: 'pr-max', lighty: '/lighty-party.webp', side: 640 },
};

/** The plan the page puts forward: its card stands out, and is the open one on a phone; its column in the table is tinted. */
const isMain = (id: PlanId) => LOOKS[id].card === 'pr-main';

/**
 * The page where a business in Israel learns how payments work (blog/). It is
 * in Hebrew only, and so are the words of the link to it.
 */
const PAYMENTS_URL = '/website-with-payments/';

/**
 * Payments are for businesses in Israel for now: a page drawn in dollars
 * tells of them in a slim band, without a picture.
 */
const isAbroad = (lang: Lang) => DRAWN_IN[lang] !== 'il';

/** The sites on the payments band's two phones (src/components/showcaseSites.ts), in the page's language: on the pages drawn in shekels only. */
const BAND_SITES: Partial<Record<Lang, readonly [string, string]>> = {
  he: ['zoharsweets', 'noga-nails'],
  ar: ['halawiyat-albahr', 'layan-beauty-salon'],
  ru: ['confetti-comet', 'coral-lacquer'],
};

/** The cards' and the tables' columns follow the number of plans (pricing.css). */
const COLUMNS = { '--pr-plans': PLAN_IDS.length } as CSSProperties;

/** "60 days of Lightor+ on us. No credit card." as its sentences: a narrow screen ends the line between them (pricing.css). */
const sentencesOf = (text: string) => (text.match(/[^.]+\.?/g) ?? []).map((sentence) => sentence.trim());

/** LT-1020: what sets a mind at rest, before any price. */
const Calms = ({ calm }: { calm: PricingText['calm'] }) => (
  <ul className="pr-calms">
    {calm.map(({ title, text }, at) => (
      <li key={title}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {CALM_ICONS[at].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
        <b>{title}</b> <span>{text}</span>
      </li>
    ))}
  </ul>
);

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

/** An amount, and what it buys: "a month", "a year", "forever". It follows the visitor's country, so it may wait covered (src/lib/priceWait.ts). */
const Price = ({ amount, per, by }: { amount: string; per: string; by?: 'month' | 'year' }) => (
  <p className={by ? `pr-price pr-by-${by}` : 'pr-price'}>
    <b className="lt-amount">{amount}</b> <span>{per}</span>
  </p>
);

/**
 * LT-1020: on a phone a plan is a row, and the row is the handle of a drawer
 * with the rest of the card (ui/fold.tsx); on a wider page the same markup is
 * a whole card, all of it open.
 */
const PlanCard = ({ id, text, lang, plans }: { id: PlanId; text: PricingText; lang: Lang; plans: PlanPrices }) => {
  const { name, tag, per, sizes, more, points, button, next } = text.plans[id];
  const { card, lighty, side } = LOOKS[id];
  const { month, year } = cardPrice(id, plans, lang);
  return (
    <section className={`pr-card ${card} lt-fold-card`} aria-labelledby={`pr-${id}`}>
      {tag && <p className="pr-tag">{tag}</p>}
      <div className="pr-face">
        <img src={lighty} width={side} height={side} alt="" className="pr-lighty" />
        <h2 id={`pr-${id}`} className="pr-name">
          {name}
        </h2>
        <ul className="pr-sizes">
          {sizes.map(({ count, what }) => (
            <li key={what}>
              <span className="pr-count">{count}</span> <span>{what}</span>
            </li>
          ))}
        </ul>
        {per ? (
          <Price amount={month} per={per} />
        ) : (
          <>
            <Price amount={month} per={text.per.month} by="month" />
            <Price amount={year} per={text.per.year} by="year" />
          </>
        )}
        <HeadFold titleId={`pr-${id}`} open={isMain(id)} className="pr-fold" />
      </div>
      <Folded>
        <div className="pr-inside">
          <div className="pr-gets">
            {more && <p className="pr-more">{whole(more)}</p>}
            <ul className="pr-points">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <a href={registerUrl(lang)} className="pr-button">
            {button}
          </a>
          <p className="pr-next">{next}</p>
        </div>
      </Folded>
    </section>
  );
};

/** Two business sites, on phones. */
const Phones = ({ sites }: { sites: readonly string[] }) => (
  <div className="pr-phones">
    {sites.map((sub) => (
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

/** What a plan can be bought with, in a band. */
const AddonBand = ({ addon, text, lang, plans }: { addon: AddonText; text: PricingText; lang: Lang; plans: PlanPrices }) => {
  const { id, title, price, note, link, chat } = addon;
  // Sold in one country: its price is in words, the amount first. The agent's is the one of the visitor's own country, as on the cards.
  const [amount, per] = price ? price.split(/ (.*)/) : [priceText(agentPrice(plans), lang), text.per.month];
  const Arrow = isRtl(lang) ? ArrowLeft : ArrowRight;
  const sites = BAND_SITES[lang];
  return (
    <section className={`pr-band pr-band-${id}`} aria-labelledby={`pr-${id}`}>
      <div className="pr-band-words">
        <div className="pr-band-head">
          <h3 id={`pr-${id}`} className="lt-letters">
            {title}
          </h3>
          <p className="pr-band-price">
            <b className={price ? undefined : 'lt-amount'}>{amount}</b> <span>{per}</span>
          </p>
        </div>
        <p className="pr-band-text">{addon.text}</p>
        <p className="pr-band-note">{whole(note)}</p>
        {link && (
          <a href={id === 'whatsapp' ? agentUrl(lang) : PAYMENTS_URL} className="pr-band-go">
            {link}
            <Arrow aria-hidden="true" />
          </a>
        )}
      </div>
      {chat ? <Chat chat={chat} /> : sites && <Phones sites={sites} />}
    </section>
  );
};

const Addons = ({ text, lang, plans }: { text: PricingText; lang: Lang; plans: PlanPrices }) => (
  <section className="pr-wrap pr-section" aria-labelledby="pr-addons">
    <h2 id="pr-addons" className="pr-title">
      {text.addons.title}
    </h2>
    <div className={isAbroad(lang) ? 'pr-bands pr-bands-abroad' : 'pr-bands'}>
      {text.addons.items.map((addon) => (
        <AddonBand key={addon.id} addon={addon} text={text} lang={lang} plans={plans} />
      ))}
    </div>
  </section>
);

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
 * Every limit, plan by plan: a drawer for each group, with a table of its own
 * (LT-1020). Real tables; the roles are written out because the narrow layout
 * lays the rows out as a grid, and a browser drops a table's own roles once
 * its `display` changes. With no room for columns at all, each value stands
 * beside its plan's name (data-plan).
 */
const PlansTable = ({ text }: { text: PricingText }) => {
  const { table, plans } = text;
  const columns = PLAN_IDS.map((id) => ({ id, name: plans[id].short ?? plans[id].name, look: isMain(id) ? 'pr-tint' : undefined }));
  const first = useRef<HTMLDetailsElement>(null);
  // A wide page has room for the first group: it opens there once the scripts
  // run. The page's own width decides, as in the style sheet, which says so in
  // `--pr-wide`. Not under the reader's eyes: what is below it would jump.
  useEffect(() => {
    const drawer = first.current;
    if (drawer && getComputedStyle(drawer).getPropertyValue('--pr-wide') && drawer.getBoundingClientRect().top > window.innerHeight) drawer.open = true;
  }, []);
  return (
    <section className="pr-wrap pr-section" aria-labelledby="pr-table">
      <h2 id="pr-table" className="pr-title">
        {table.title}
      </h2>
      <div className="pr-drawers">
        {table.groups.map(({ name: group, hint, rows }, at) => (
          <details key={group} ref={at ? undefined : first} className="pr-drawer">
            <summary>
              <h3>{group}</h3> <span className="pr-hint">{hint}</span>
              <ChevronDown aria-hidden="true" className="pr-turn" />
            </summary>
            <div className="pr-drawer-in">
              <table role="table" className="pr-table" style={COLUMNS}>
                <caption className="sr-only">{group}</caption>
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
                <tbody role="rowgroup">
                  {rows.map(({ label, why, cells }) => (
                    <tr key={label} role="row">
                      <th role="rowheader" scope="row">
                        {label}
                        {why && (
                          <>
                            {' '}
                            <span className="pr-why">{why}</span>
                          </>
                        )}
                      </th>
                      {columns.map(({ id, name, look }) => (
                        <td key={id} role="cell" data-plan={name} className={look}>
                          <CellValue value={cells[id]} table={table} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

/** The first questions are lines on the page; the rest are the same lines, in a drawer under them. */
const Questions = ({ faq, lang }: { faq: PricingText['faq']; lang: Lang }) => {
  const { t } = useTranslation();
  const links: Record<AnswerLink, QuestionLink> = {
    refund: { href: legalUrl('refund', lang), label: t('footer.links.refund') },
    play: { href: FAQ_LINKS.play(lang), label: t('faq.links.play'), store: true },
    appStore: { href: FAQ_LINKS.appStore(lang), label: t('faq.links.appStore'), store: true },
  };
  const lines = (items: Question[]) => (
    <div className="lt-lines">
      {items.map((item) => (
        <QuestionCard key={item.q} q={item.q} a={item.a} links={item.links?.map((key) => links[key])} />
      ))}
    </div>
  );
  return (
    <section className="pr-wrap pr-section pr-faq" aria-labelledby="pr-questions">
      <h2 id="pr-questions" className="pr-title">
        {faq.title}
      </h2>
      <div>
        {lines(faq.items.slice(0, FIRST_QUESTIONS))}
        <details className="pr-rest">
          <summary>
            {faq.more}
            <ChevronDown aria-hidden="true" className="pr-turn" />
          </summary>
          {lines(faq.items.slice(FIRST_QUESTIONS))}
        </details>
        <p className="pr-write">
          {faq.ask}
          <MailLink /> <span>{faq.answer}</span>
        </p>
      </div>
    </section>
  );
};

const PricingApp = ({ data }: { data: PricingData }) => {
  const { lang, text } = data;
  // Israel's prices too: some of the languages are drawn in dollars. Null
  // until the API answered, and for good when it did not: the page stays.
  const plans = useCountryPrices()?.plans ?? data.plans;

  return (
    <SiteShell home={pathFor(lang)} current="pricing">
      <div className="pr lt-folds">
        <div className="pr-top">
          <header className="pr-wrap pr-head">
            <h1 className="pr-headline">
              {text.h1[0]} <span>{text.h1[1]}</span>
            </h1>
            <p className="pr-lead">
              {sentencesOf(text.lead).map((sentence, at) => (
                <Fragment key={sentence}>
                  {at > 0 && ' '}
                  <span>{whole(sentence)}</span>
                </Fragment>
              ))}
            </p>
            <Calms calm={text.calm} />
            <Switch billing={text.billing} />
            {/* A "$" that is not the American one: which dollars they are, once for all the cards (LT-760). */}
            {plans.plus.month.currency === 'CAD' && <p className="pr-dollars">{text.cad}</p>}
          </header>
          <div className={`pr-wrap pr-cards${plans.plus.month.currency === 'ILS' ? ' pr-cards-ils' : ''}`} style={COLUMNS}>
            {PLAN_IDS.map((id) => (
              <PlanCard key={id} id={id} text={text} lang={lang} plans={plans} />
            ))}
          </div>
          <p className="pr-wrap pr-account">
            <a href={accountUrl(lang)}>{text.account}</a>
          </p>
        </div>

        <Addons text={text} lang={lang} plans={plans} />
        <PlansTable text={text} />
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
