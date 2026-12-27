import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ComponentProps, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarCheck, Globe, Inbox, MessageCircle, ShoppingBag, type LucideIcon } from 'lucide-react';
import { useStill } from '../hooks/useA11yPrefs';
import Poof from './Poof';

// three.js and the model load in their own chunk, after the page is up.
// A chunk that fails to load — a tab opened before a deploy asks for a hash
// the server no longer has, or a flaky phone connection — draws nothing, and
// the still Lighty stays: there is no error boundary on this page, so a
// rejected import used to blank all of it (LT-315).
type Lighty3DProps = ComponentProps<typeof import('./Lighty3D').default>;
const NoLighty3D = () => null;
const Lighty3D = lazy<ComponentType<Lighty3DProps>>(() =>
  import('./Lighty3D').catch(() => ({ default: NoLighty3D }))
);
// LT-388: the guardian, loaded only once Lighty has been tapped a couple of times.
type WarriorProps = ComponentProps<typeof import('./LightyWarrior').default>;
const LightyWarrior = lazy<ComponentType<WarriorProps>>(() =>
  import('./LightyWarrior').catch(() => ({ default: NoLighty3D as ComponentType<WarriorProps> }))
);

/**
 * LT-260: the still waves until the live Lighty is ready — or for good with
 * reduced motion or a data-saving connection (the model is 1.8 MB).
 */
const useLiveLighty = (): boolean => {
  const [mount, setMount] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 400));
    const id = idle(() => setMount(true));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id);
  }, []);
  return mount;
};

/** Lighty himself: the still, the live one over it, and the guardian he turns into. */
const Lighty = () => {
  const { t } = useTranslation();
  const lighty = useRef<HTMLDivElement>(null);
  // LT-357: "stop animations" in the accessibility menu puts the still back.
  const still = useStill();
  const mount3d = useLiveLighty() && !still;
  const [live, setLive] = useState(false);
  useEffect(() => { if (still) setLive(false); }, [still]);

  // LT-388: tap Lighty five times in a row and - poof - he is the guardian
  // from the payment page, who fights back. Half a minute without a click
  // and - poof - Lighty is back.
  const [form, setForm] = useState<'lighty' | 'warrior'>('lighty');
  const [poofKey, setPoofKey] = useState(0);
  const [loadWarrior, setLoadWarrior] = useState(false);
  const [warriorUp, setWarriorUp] = useState(false);
  const taps = useRef<number[]>([]);
  const idle = useRef(0);
  const poof = () => setPoofKey((k) => k + 1);
  const backToLighty = useCallback(() => {
    poof();
    window.setTimeout(() => {
      setForm('lighty');
      setLive(false);
      setWarriorUp(false);
      setLoadWarrior(false);
    }, 260);
  }, []);
  const stillPlaying = useCallback(() => {
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(backToLighty, 30_000);
  }, [backToLighty]);
  useEffect(() => () => window.clearTimeout(idle.current), []);
  useEffect(() => { if (still && form === 'warrior') backToLighty(); }, [still, form, backToLighty]);
  const onLightyTap = (e: React.MouseEvent) => {
    if (still || form !== 'lighty' || !mount3d) return;
    // When the tap happened, not when it was handled: loading the guardian
    // holds the page for a moment, and the taps queued meanwhile still count.
    const now = e.timeStamp;
    taps.current = [...taps.current.filter((at) => now - at < 3000), now];
    setLoadWarrior(true);
    if (taps.current.length >= 5) {
      taps.current = [];
      poof();
      window.setTimeout(() => setForm('warrior'), 260);
      stillPlaying();
    }
  };
  const showLighty = form === 'lighty';

  return (
    <div ref={lighty} onClick={onLightyTap} className={`lt-lighty ${mount3d ? 'cursor-pointer' : ''}`}>
      <div className="lt-lighty-stage">
        <img
          src="/lighty-wave.webp"
          alt={t('hero.lightyAlt')}
          width={1000}
          height={1000}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${live || !showLighty ? 'opacity-0' : 'opacity-100'}`}
        />
        {mount3d && showLighty && (
          <Suspense fallback={null}>
            <Lighty3D
              onReady={() => setLive(true)}
              tapOn={lighty}
              className={`absolute inset-0 transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`}
            />
          </Suspense>
        )}
        {poofKey > 0 && <div className="lt-poof-place"><Poof key={poofKey} /></div>}
      </div>
      {loadWarrior && (
        <Suspense fallback={null}>
          <LightyWarrior
            onReady={() => setWarriorUp(true)}
            onStrike={stillPlaying}
            active={form === 'warrior'}
            className={`lt-guardian z-10 transition-transform duration-300 ${form === 'warrior' && warriorUp ? 'scale-100' : 'pointer-events-none invisible scale-75'}`}
          />
        </Suspense>
      )}
    </div>
  );
};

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
 * LT-1002: the opening's picture. Lighty on a violet panel, and in front of
 * him five cards of what reaches an owner: the site, a booking, the WhatsApp
 * agent, the store and an inquiry. The cards are a drawing, so a screen reader
 * skips them: the words beside them say the same. Its look is hero.css.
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
