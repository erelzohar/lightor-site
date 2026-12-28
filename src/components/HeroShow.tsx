import { useTranslation } from 'react-i18next';
import { CalendarCheck, Globe, Inbox, MessageCircle, ShoppingBag, type LucideIcon } from 'lucide-react';
import Lighty from './Lighty';

/** A card with one thing to say: a title and a line under it. */
const NewsCard = ({ name, Icon, title, children }: { name: string; Icon: LucideIcon; title: string; children: React.ReactNode }) => (
  <div className={`lt-card lt-card-${name}`}>
    <span className="lt-tile"><Icon /></span>
    <div>
      <b>{title}</b>
      <small>{children}</small>
    </div>
  </div>
);

const Bowl = () => (
  <svg viewBox="0 0 48 32">
    <path d="M4 8h40c0 12-9 20-20 20S4 20 4 8Z" fill="#3b82f6" />
    <ellipse cx="24" cy="8" rx="20" ry="4.6" fill="#1d4ed8" />
  </svg>
);
const Mug = () => (
  <svg viewBox="0 0 48 32">
    <path d="M8 5h24v18a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" fill="#f59e0b" />
    <path d="M32 10h4a5 5 0 0 1 0 11h-4" fill="none" stroke="#f59e0b" strokeWidth="3.4" />
    <ellipse cx="20" cy="5" rx="12" ry="3" fill="#b45309" />
  </svg>
);

/**
 * LT-1002: the opening's picture on a computer. Lighty on a violet panel, and
 * in front of him five cards of what reaches an owner: the site, a booking,
 * the WhatsApp agent, the store and an inquiry. The cards are a drawing, so a
 * screen reader skips them: the words beside them say the same. LT-1011: only
 * beside the words. Under them, on a phone, it was a screen of its own that
 * said in short what the page tells right after it (Erel). Its look is hero.css.
 */
const HeroShow = () => {
  const { t } = useTranslation();

  return (
    <div className="lt-show">
      <Lighty />
      <div className="lt-cards" aria-hidden="true">
        <div className="lt-cards-top">
          <NewsCard name="site" Icon={Globe} title={t('features.demo.live')}>
            <bdi dir="ltr">studio-ora.lightor.app</bdi>
          </NewsCard>
          <NewsCard name="booking" Icon={CalendarCheck} title={t('hero.cards.booking.title')}>
            {t('hero.cards.booking.text')}
          </NewsCard>
        </div>
        <div className="lt-card lt-card-agent">
          <div className="lt-card-head">
            <span className="lt-tile"><MessageCircle /></span>
            <b>{t('hero.cards.agent.title')}</b>
          </div>
          <p>{t('hero.cards.agent.ask')}</p>
          <p>{t('hero.cards.agent.answer')}</p>
        </div>
        <div className="lt-card lt-card-shop">
          <div className="lt-card-head">
            <span className="lt-tile"><ShoppingBag /></span>
            <b>{t('hero.cards.shop.title')}</b>
          </div>
          <div className="lt-goods">
            <span><Bowl /></span>
            <span><Mug /></span>
            <strong>{t('hero.cards.shop.price')}</strong>
          </div>
        </div>
        <NewsCard name="lead" Icon={Inbox} title={t('hero.cards.lead.title')}>
          {t('hero.cards.lead.text')}
        </NewsCard>
      </div>
    </div>
  );
};

export default HeroShow;
