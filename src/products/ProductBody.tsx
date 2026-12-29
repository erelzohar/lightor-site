import type { ReactNode } from 'react';
import { WORDS as SITE_WORDS } from '../blog/words';
import HowPanel from '../components/HowPanel';
import { LIVE_SITES } from '../components/liveSites';
import MailLink from '../components/MailLink';
import QuestionCard from '../components/QuestionCard';
import { SITES } from '../components/showcaseSites';
import { DRAWN_IN, PRICES, cardPrice } from '../pricing/prices';
import { PLAN_IDS, type PlanId } from '../pricing/types';
import { FRAMES, type ProductLang } from './frames';
import { hrefOf, postUrl } from './places';
import { rich } from './rich';
import { groundOf, picturesOf } from './shots';
import type { CardText, CardsPart, ComparePart, Drawer, Link, Note, OwnerPart, Part, PlansPart, ProductWords, Shot, StartPart, StepsPart, TopText } from './types';

/**
 * LT-1022: a product page, drawn from its words. It runs on the build machine
 * alone (render.tsx) and is handed over as HTML: the browser gets the words
 * and the drawing once, and only what moves with a finger comes with a script
 * (strips.ts). Its look is product.css, on top of what every inner page has
 * (src/pages/pages.css) and of the home's violet panel (how-panel.css).
 */
interface Page {
  lang: ProductLang;
  /** The signup wizard, on the page's entry. */
  start: string;
}

/** Everything under the top waits until it is near. */
const LATER = { loading: 'lazy', decoding: 'async' } as const;
/** The opening's own phone is part of what a visitor waits for, so its picture is fetched before the rest. (Lower case: React 18 knows the attribute by this name alone.) */
const FIRST = { fetchpriority: 'high' };
const LIGHTY = { cheer: { src: '/pages/lighty-cheer.webp', width: 547, height: 570 }, cast: { src: '/pages/lighty-cast.webp', width: 505, height: 497 } };

/* ---------- pieces ---------- */

const Pictures = ({ shot, lang, first }: { shot: Shot; lang: ProductLang; first?: boolean }) => (
  <>
    {picturesOf(shot, lang).map(({ src, width, height, blur }) => (
      <img
        key={src}
        src={src}
        width={width}
        height={height}
        alt=""
        {...(first ? FIRST : LATER)}
        {...(blur ? { 'data-lt-blur': 'wait', style: { backgroundImage: `url(${blur})`, backgroundSize: 'cover' } } : {})}
      />
    ))}
  </>
);

/** A site built with Lightor, a customer's (`live/`, the home page's list) or an example: its picture opens it. */
const SiteLink = ({ site, lang }: { site: string; lang: ProductLang }) => {
  const sub = site.replace(/^live\//, '');
  const known = (site === sub ? SITES : LIVE_SITES)[lang].find((s) => s.sub === sub);
  if (!known) throw new Error(`"${site}" is not a site this language shows`);
  return (
    <a href={`https://${sub}.lightor.app`} aria-label={SITE_WORDS[lang].landing.phoneAlt(known.name)}>
      <Pictures shot={`/showcase/${site}.webp`} lang={lang} />
    </a>
  );
};

/** A frame with a screen in it. The frame's lower edge cuts a tall screen; under a short one its own colour goes on. */
const Screen = ({ shot, lang, className }: { shot: Shot; lang: ProductLang; className: string }) => (
  <div className={className} style={{ background: groundOf(shot, lang) }}>
    <Pictures shot={shot} lang={lang} />
  </div>
);

const Phone = ({ shot, lang, className = '', first }: { shot: Shot; lang: ProductLang; className?: string; first?: boolean }) => (
  <div className={`pd-phone ${className}`}>
    <div style={{ background: groundOf(shot, lang) }}>
      <Pictures shot={shot} lang={lang} first={first} />
    </div>
  </div>
);

const Points = ({ points, lang }: { points: string[]; lang: ProductLang }) => (
  <ul className="pd-ticks">
    {points.map((point) => (
      <li key={point}>
        <p>{rich(point, lang)}</p>
      </li>
    ))}
  </ul>
);

/** A link on a line of its own, with an arrow the way the language reads. */
const Go = ({ text, to, lang }: Link & { lang: ProductLang }) => <Arrow href={hrefOf(to, lang)}>{text}</Arrow>;
const Arrow = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="pd-link">
    <span>{children}</span>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.5 6.5 15 12l-5.5 5.5" />
    </svg>
  </a>
);

const NoteLine = ({ note, lang }: { note: Note; lang: ProductLang }) => (
  <p className="pd-note">
    {rich(note.text, lang)}
    {note.go && (
      <>
        {' '}
        <Go {...note.go} lang={lang} />
      </>
    )}
  </p>
);

const DrawerLine = ({ drawer, lang }: { drawer: Drawer; lang: ProductLang }) => (
  <details className="pd-drawer">
    <summary>{rich(drawer.title, lang)}</summary>
    <div>
      <Points points={drawer.points} lang={lang} />
    </div>
  </details>
);

/** How many there are to the side of a strip, on a phone; strips.ts moves the long one along. */
const Dots = ({ count }: { count: number }) => (
  <p className="pd-dots" aria-hidden="true">
    {Array.from({ length: count }, (_, at) => (
      <i key={at} className={at ? undefined : 'is-here'} />
    ))}
  </p>
);

const Title = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="pg-title">
    {children}
  </h2>
);

/* ---------- the parts, in the order a page has them ---------- */

const Top = ({ top, lang, start }: { top: TopText } & Page) => {
  const frame = FRAMES[lang];
  return (
    <header className="pg-top">
      <div className="pg-wrap pd-open">
        <div className="pd-words">
          <h1 className="pg-h1">
            <span>{rich(top.h1, lang)}</span> <small>{top.sub}</small>
          </h1>
          <p className="pg-lead">{rich(top.lead, lang)}</p>
          <div className="pd-row">
            <a id="opening-start" href={start} className="pd-go">
              {frame.start} <small>{frame.free}</small>
            </a>
            <a href={hrefOf('sites', lang)} className="pd-have">
              {top.sites}
            </a>
          </div>
        </div>
        <div className="pd-stage" aria-hidden="true">
          <Phone shot={top.first} lang={lang} className="is-first" first />
          <Phone shot={top.second} lang={lang} className="is-second" />
          {top.alert && (
            <div className="pd-alert">
              <img src="/lightor192.png" width={192} height={192} alt="" />
              <div>
                <p>
                  <b>{top.alert.title}</b> <small>{frame.now}</small>
                </p>
                {top.alert.lines.map((line) => (
                  <p key={line}>{rich(line, lang)}</p>
                ))}
              </div>
            </div>
          )}
          {top.said && (
            <div className="pd-said">
              <img src="/lightor192.png" width={192} height={192} alt="" />
              <p>
                <b>{top.said.title}</b> {rich(top.said.text, lang)}
              </p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const Steps = ({ part, lang }: { part: StepsPart; lang: ProductLang }) => (
  <section className="pg-section" aria-labelledby="pd-steps">
    <Title id="pd-steps">{part.title}</Title>
    {part.lead && <p className="pd-lead">{rich(part.lead, lang)}</p>}
    <ol className="pd-steps" data-strip="" aria-labelledby="pd-steps">
      {part.steps.map((step, at) => (
        <li key={step.title} className={`pd-step pg-${step.tint}`}>
          <div className="pd-step-head">
            <span className="pd-turn" aria-hidden="true">
              {at + 1}
            </span>
            <div>
              <h3>{rich(step.title, lang)}</h3>
              <p>{rich(step.text, lang)}</p>
            </div>
          </div>
          <Screen shot={step.shot} lang={lang} className="pd-shot" />
        </li>
      ))}
    </ol>
    <Dots count={part.steps.length} />
  </section>
);

const Owner = ({ part, lang }: { part: OwnerPart; lang: ProductLang }) => (
  <section className="pd-owner" aria-labelledby="pd-owner">
    <div>
      <Title id="pd-owner">{part.title}</Title>
      <Points points={part.points} lang={lang} />
      {part.drawer && <DrawerLine drawer={part.drawer} lang={lang} />}
    </div>
    <div className="pd-owner-shots">
      <div className="pd-wide">
        <Pictures shot={part.wide} lang={lang} />
      </div>
      <Phone shot={part.phone} lang={lang} />
    </div>
  </section>
);

const Card = ({ card, lang, alone }: { card: CardText; lang: ProductLang; alone?: boolean }) => {
  const { look, points, numbered, messages, drawer, go } = card;
  return (
    <section className={`pd-card pg-${card.tint}${look ? ` is-${look}` : ''}${alone ? ' is-alone' : ''}`}>
      <div className="pd-card-words">
        <h3>{rich(card.title, lang)}</h3>
        <p>{rich(card.text, lang)}</p>
        {points && <Points points={points} lang={lang} />}
        {numbered && (
          <ol className="pd-numbered">
            {numbered.map((line, at) => (
              <li key={line}>
                <span aria-hidden="true">{at + 1}</span>
                <p>{rich(line, lang)}</p>
              </li>
            ))}
          </ol>
        )}
        {drawer && <DrawerLine drawer={drawer} lang={lang} />}
        {go && <Go {...go} lang={lang} />}
      </div>
      {messages && (
        <ol className="pd-texts">
          {messages.map(({ when, plan, text }) => (
            <li key={when}>
              <p>
                <b>{rich(when, lang)}</b> <span>{rich(plan, lang)}</span>
              </p>
              <p>{rich(text, lang)}</p>
            </li>
          ))}
        </ol>
      )}
      {card.shot && <Screen shot={card.shot} lang={lang} className={`pd-crop${card.low ? (card.low === 'end' ? ' is-end' : ' is-low') : ''}`} />}
      {card.beside && <Screen shot={card.beside} lang={lang} className="pd-crop is-beside" />}
    </section>
  );
};

/** On a tablet the cards stand two in a row, and some take a whole one. These are left there with no neighbour. */
const leftAlone = (cards: CardText[]): CardText[] => {
  const alone: CardText[] = [];
  let waits: CardText | undefined;
  for (const card of cards) {
    if (card.look !== 'band' && card.look !== 'wide') waits = waits ? undefined : card;
    else if (waits) {
      alone.push(waits);
      waits = undefined;
    }
  }
  return waits ? [...alone, waits] : alone;
};

const Cards = ({ part, lang }: { part: CardsPart; lang: ProductLang }) => {
  const alone = leftAlone(part.cards.flat());
  return (
    <section className="pg-section" aria-labelledby="pd-cards">
      <Title id="pd-cards">{part.title}</Title>
      <div className="pd-cards">
        {part.cards.map((card, at) =>
          Array.isArray(card) ? (
            <div key={at} className="pd-strip">
              <div data-strip="" role="group" aria-labelledby="pd-cards">
                {card.map((one) => (
                  <Card key={one.title} card={one} lang={lang} alone={alone.includes(one)} />
                ))}
              </div>
              <Dots count={card.length} />
            </div>
          ) : (
            <Card key={at} card={card} lang={lang} alone={alone.includes(card)} />
          ),
        )}
      </div>
    </section>
  );
};

/*
 * Real tables. The roles are written out, as on the pricing page: with no room
 * for columns the rows are laid out one under another, and a browser drops a
 * table's own roles once its `display` changes. There each value stands beside
 * its column's name (data-of).
 */
const Compare = ({ part, lang }: { part: ComparePart; lang: ProductLang }) => (
  <section className="pg-section" aria-labelledby="pd-compare">
    <Title id="pd-compare">{part.title}</Title>
    {part.lead && <p className="pd-lead">{rich(part.lead, lang)}</p>}
    <div className="pd-plans">
      <div className={`pd-table is-words${part.ours ? ' is-ours' : ''}`}>
        <table role="table" aria-labelledby="pd-compare">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">
                <span className="sr-only">{FRAMES[lang].compared}</span>
              </th>
              {part.names.map((name) => (
                <th key={name} role="columnheader" scope="col">
                  {rich(name, lang)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {part.rows.map(([label, ...cells]) => (
              <tr key={label} role="row">
                <th role="rowheader" scope="row">
                  {rich(label, lang)}
                </th>
                {cells.map((cell, at) => (
                  <td key={at} role="cell" data-of={part.names[at]}>
                    {rich(cell, lang)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <NoteLine note={part.note} lang={lang} />
    </div>
  </section>
);

/** ✓ and - are for the eye, a screen reader hears "included" or "not included". A number stands large, words small. */
const Has = ({ value, lang }: { value: boolean | string; lang: ProductLang }) => {
  if (typeof value === 'string') return /^[₪$\d]/.test(value) ? <>{value}</> : <small>{rich(value, lang)}</small>;
  return (
    <>
      <i className={value ? 'is-yes' : 'is-no'} aria-hidden="true">
        {value && (
          <svg viewBox="0 0 24 24">
            <path d="M6.5 12.5l3.6 3.6L17.8 8.2" />
          </svg>
        )}
      </i>
      <span className="sr-only">{value ? FRAMES[lang].yes : FRAMES[lang].no}</span>
    </>
  );
};

const PLAN_NAMES: Record<PlanId, string> = { free: '', plus: 'Lightor+', pro: 'Pro', max: 'Max' };

const Plans = ({ part, lang }: { part: PlansPart; lang: ProductLang }) => {
  const frame = FRAMES[lang];
  const { plans } = PRICES[DRAWN_IN[lang]];
  const columns = PLAN_IDS.map((id) => ({ id, name: PLAN_NAMES[id] || frame.freePlan, price: cardPrice(id, plans, lang).month }));
  return (
    <section className="pg-section" aria-labelledby="pd-plans">
      <Title id="pd-plans">{part.title}</Title>
      <div className="pd-plans">
        <div className="pd-table">
          <table role="table" aria-labelledby="pd-plans">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">
                  {frame.month}
                </th>
                {columns.map(({ id, name, price }) => (
                  <th key={id} role="columnheader" scope="col">
                    <bdi>{name}</bdi> <b>{price}</b>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {part.rows.map(({ name, plans: cells, big }) => (
                <tr key={name} role="row" className={big ? 'is-big' : undefined}>
                  <th role="rowheader" scope="row">
                    {rich(name, lang)}
                  </th>
                  {columns.map(({ id, name: plan }, at) => (
                    <td key={id} role="cell" data-of={plan}>
                      <Has value={cells[at]} lang={lang} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {part.notes.map((note) => (
          <NoteLine key={note.text} note={note} lang={lang} />
        ))}
        <DrawerLine drawer={part.drawer} lang={lang} />
      </div>
    </section>
  );
};

const Start = ({ part, lang, start }: { part: StartPart } & Page) => {
  const { who, found, how } = part;
  return (
    <div className="pd-two">
      {who && (
        <section className="pg-section" aria-labelledby="pd-who">
          <Title id="pd-who">{who.title}</Title>
          <div className="pd-who">
            <ul className="pd-who-sites" aria-label={SITE_WORDS[lang].landing.phones}>
              {who.sites.map((site) => (
                <li key={site}>
                  <SiteLink site={site} lang={lang} />
                </li>
              ))}
            </ul>
            <div>
              <Points points={who.points} lang={lang} />
              {who.note && <NoteLine note={who.note} lang={lang} />}
            </div>
          </div>
        </section>
      )}
      {found && (
        <section className="pd-found" aria-labelledby="pd-found">
          <div>
            <Title id="pd-found">{found.title}</Title>
            <p>{rich(found.text, lang)}</p>
          </div>
          <Points points={found.points} lang={lang} />
        </section>
      )}
      <div className="pd-start">
        <HowPanel
          id="pd-how"
          title={how.title}
          lead={how.lead}
          steps={how.steps}
          lighty={
            <div className="lt-lighty">
              <img {...LIGHTY[how.lighty ?? 'cheer']} alt="" {...LATER} />
            </div>
          }
        >
          <a href={start} className="pd-go">
            {FRAMES[lang].start}
          </a>
        </HowPanel>
      </div>
    </div>
  );
};

const PartOf = ({ part, lang, start }: { part: Part } & Page) => {
  switch (part.kind) {
    case 'steps':
      return <Steps part={part} lang={lang} />;
    case 'owner':
      return <Owner part={part} lang={lang} />;
    case 'cards':
      return <Cards part={part} lang={lang} />;
    case 'compare':
      return <Compare part={part} lang={lang} />;
    case 'plans':
      return <Plans part={part} lang={lang} />;
    case 'start':
      return <Start part={part} lang={lang} start={start} />;
  }
};

const ProductBody = ({ words, lang, start }: { words: ProductWords } & Page) => {
  const frame = FRAMES[lang];
  return (
    <>
      <Top top={words.top} lang={lang} start={start} />
      <div className="pg-wrap">
        {words.parts.map((part) => (
          <PartOf key={part.kind} part={part} lang={lang} start={start} />
        ))}

        <section className="pg-section pg-faq" aria-labelledby="pd-faq">
          <Title id="pd-faq">{words.faq.title}</Title>
          <div>
            <div className="lt-lines">
              {words.faq.items.map(({ q, a }, at) => (
                <QuestionCard key={q} q={q} a={[a]} open={at === 0 || undefined} />
              ))}
            </div>
            <p className="pg-end">
              {frame.ask}{' '}
              {/* The Hebrew prefix goes down to the next line with the address. */}
              <span className="inline-block max-w-full">
                {frame.askTo}
                <MailLink />
              </span>
            </p>
          </div>
        </section>

        <div className="pd-rest">
          <section aria-labelledby="pd-more">
            <Title id="pd-more">{frame.more}</Title>
            <ul className="pd-tiles">
              {words.more.map(({ tint, title, text, to }) => (
                <li key={title}>
                  <a href={hrefOf(to, lang)} className={`pg-${tint}`}>
                    <b>{title}</b> <span>{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="pd-reads">
            <Title id="pd-reads">{frame.reads}</Title>
            <ul className="pd-reads">
              {words.reads.map(({ text, post }) => (
                <li key={post}>
                  <Arrow href={postUrl(post, lang)}>{text}</Arrow>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
};

export default ProductBody;
