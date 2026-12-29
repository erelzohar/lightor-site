import HowPanel from '../components/HowPanel';
import MailLink from '../components/MailLink';
import QuestionCard from '../components/QuestionCard';
import { whole } from '../components/whole';
import { useCountryPrices } from '../hooks/useLocalPrices';
import { agentAddUrl, registerUrl } from '../lib/crossLinks';
import { agentPrice, priceText } from '../pricing/prices';
import type { AgentData } from './data';
import type { AgentChat, AgentPoint } from './types';

/** Lighty with a headset: at the top, and again on the first step. */
const LIGHTY = { src: '/pages/agent-lighty.webp', width: 720, height: 649, alt: '' };
/** Every picture under the top waits until it is near. */
const LATER = { loading: 'lazy', decoding: 'async' } as const;

/** The colours of what the agent does, in their order (pages.css). */
const TINTS = ['pg-lavender', 'pg-mint', 'pg-peach', 'pg-blue', 'pg-sand', 'pg-lilac'];

/** A few words in bold, and after them what they mean. */
const Point = ({ title, text }: AgentPoint) => (
  <>
    <b>{title}</b> <span>{whole(text)}</span>
  </>
);

/** A customer books in a talk with the agent: a picture, for the eye only, drawn from words so each language has its own. */
const Phone = ({ chat }: { chat: AgentChat }) => (
  <div className="ag-phone">
    <div className="ag-screen">
      <div className="ag-bar">
        <span className="ag-face">{chat.name[0]}</span>
        <p>
          <b>{chat.name}</b>
          <small>{chat.about}</small>
        </p>
      </div>
      <div className="ag-talk">
        <p className="ag-customer">{chat.ask}</p>
        <div className="ag-agent">
          <p>{chat.offer}</p>
          <p className="ag-times">
            {chat.times.map((time) => (
              <span key={time}>{time}</span>
            ))}
          </p>
        </div>
        <p className="ag-customer">{chat.times[1]}</p>
        <p className="ag-agent">{chat.booked}</p>
      </div>
    </div>
  </div>
);

/** A screen of the owner's dashboard, in the page's language (public/pages). */
const Screen = ({ name }: { name: string }) => <img src={`/pages/agent-${name}.webp`} width={600} height={960} alt="" {...LATER} />;

/**
 * LT-1020: the WhatsApp agent, one page per language: what it does for a
 * customer, what the owner sees, how to start beside what it costs, and
 * questions. Its price is the visitor's own country's, as on the pricing page.
 */
const AgentPage = ({ lang, text, plans }: AgentData) => {
  const { cost, acts, owner, how, price, faq } = text;
  const month = agentPrice(useCountryPrices()?.plans ?? plans);
  const amount = <b className="lt-amount">{priceText(month, lang)}</b>;

  return (
    <>
      <header className="pg-top">
        <div className="pg-wrap ag-open">
          <div className="ag-words">
            <h1 className="pg-h1">
              <span>{text.h1}</span>
            </h1>
            <p className="pg-lead">{text.lead}</p>
            <p className="ag-cost">
              {amount} <span>{cost.any}</span> <span>{whole(cost.max)}</span>
              {/* It comes with the visitor's prices, so it stands over the gap under these lines and moves nothing. */}
              {month.currency === 'CAD' && <small>{text.cad}</small>}
            </p>
            <div className="ag-row">
              <a id="opening-start" href={registerUrl(lang)} className="ag-go">
                {text.start}
              </a>
              <a href={agentAddUrl(lang)} className="ag-have">
                {text.have}
              </a>
            </div>
          </div>
          <div className="ag-stage" aria-hidden="true">
            <img {...LIGHTY} />
            <Phone chat={text.chat} />
          </div>
        </div>
      </header>

      <div className="pg-wrap">
        <section className="pg-section" aria-labelledby="ag-acts">
          <h2 id="ag-acts" className="pg-title">
            {acts.title}
          </h2>
          <ul className="ag-does">
            {acts.items.map((act, at) => (
              <li key={act.title} className="ag-act">
                <p lang={act.lang} dir={act.lang && 'ltr'}>
                  {act.ask}
                </p>
                <div className={TINTS[at]}>
                  <h3>{act.title}</h3>
                  <p>{act.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="ag-owner" aria-labelledby="ag-owner">
          <div>
            <h2 id="ag-owner" className="pg-title">
              {owner.title}
            </h2>
            <ul>
              {owner.items.map((item) => (
                <li key={item.title}>
                  <p>
                    <Point {...item} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="ag-shots">
            <Screen name={`list-${lang}`} />
            <Screen name={`chat-${lang}`} />
          </div>
        </section>

        <div className="ag-two">
          <div className="ag-start">
            <HowPanel
              id="ag-how"
              {...how}
              lighty={
                <div className="lt-lighty">
                  <img {...LIGHTY} {...LATER} />
                </div>
              }
            />
          </div>
          <section className="ag-price" aria-labelledby="ag-price">
            <div>
              <h2 id="ag-price" className="pg-title">
                {price.title}
              </h2>
              <p className="ag-big">
                {amount} <span>{text.month}</span>
              </p>
              <p className="ag-plans">{whole(price.plans)}</p>
            </div>
            <ul>
              {price.points.map((point) => (
                <li key={point.title}>
                  <Point {...point} />
                </li>
              ))}
            </ul>
            <a href={registerUrl(lang)} className="ag-go">
              {text.start}
            </a>
          </section>
        </div>

        <section className="pg-section pg-faq" aria-labelledby="pg-questions">
          <h2 id="pg-questions" className="pg-title">
            {faq.title}
          </h2>
          <div>
            <div className="lt-lines">
              {faq.items.map(({ q, a }, at) => (
                <QuestionCard key={q} q={q} a={a} open={at === 0 || undefined} />
              ))}
            </div>
            <p className="pg-end">
              {faq.ask}
              <MailLink />
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default AgentPage;
