import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ComponentProps, type ComponentType, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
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

/**
 * LT-1011: the home page has two places for him, beside the words on a
 * computer (HeroShow) and on the live sites on a phone and a tablet (Showcase),
 * and hero.css shows one of the two. Only the one that is shown comes to life.
 */
const useShown = (place: RefObject<HTMLElement>): boolean => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = place.current;
    if (!el) return;
    const look = () => setShown(el.getClientRects().length > 0);
    look();
    const size = new ResizeObserver(look);
    size.observe(el);
    return () => size.disconnect();
  }, [place]);
  return shown;
};

/** Lighty himself: the still, the live one over it, and the guardian he turns into. */
const Lighty = () => {
  const { t } = useTranslation();
  const lighty = useRef<HTMLDivElement>(null);
  // LT-357: "stop animations" in the accessibility menu puts the still back.
  const still = useStill();
  const shown = useShown(lighty);
  const mount3d = useLiveLighty() && !still && shown;
  const [live, setLive] = useState(false);
  useEffect(() => { if (!mount3d) setLive(false); }, [mount3d]);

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
  useEffect(() => { if ((still || !shown) && form === 'warrior') backToLighty(); }, [still, shown, form, backToLighty]);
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

export default Lighty;
