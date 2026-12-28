import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DEFAULT_LANG, isRtl, LANGS, type Lang } from '../i18n/languages';
import { LIVE_SITES, liveBlurSrc, liveShotSrc } from './liveSites';
import Lighty from './Lighty';
import { sitesUrl } from '../lib/siteLinks';

const ARROW =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-900 transition hover:border-violet-500 hover:text-violet-700 aria-disabled:pointer-events-none aria-disabled:opacity-40 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:border-violet-400 dark:hover:text-violet-300';

/**
 * LT-969: sites that are live now, each on a phone, right after the opening:
 * the page shows what Lightor makes before it tells about it. (LT-260's ring
 * turned small phones around, one of them readable at a time.)
 *
 * The strip is a plain sideways scroll that a finger, a trackpad and the Tab
 * key move on their own; it is all there before any script runs, and nothing
 * in it moves by itself. The arrows, for a mouse, only push it. Its look is
 * `.lt-live` and `.lt-phone` in index.css. LT-1011: on a phone and a tablet
 * Lighty stands on the phones, beside the title (`.lt-sites` in hero.css); on a
 * computer he is in the opening.
 */
const Showcase = () => {
  const { t, i18n } = useTranslation();
  const lang: Lang = (LANGS as readonly string[]).includes(i18n.language) ? (i18n.language as Lang) : DEFAULT_LANG;
  const rtl = isRtl(lang);
  const strip = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const read = () => {
      // Right to left, the scroll counts down from 0.
      const gone = Math.abs(el.scrollLeft);
      const start = gone < 2;
      const end = gone > el.scrollWidth - el.clientWidth - 2;
      setAt((was) => (was.start === start && was.end === end ? was : { start, end }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    const size = new ResizeObserver(read);
    size.observe(el);
    return () => {
      el.removeEventListener('scroll', read);
      size.disconnect();
    };
  }, [lang]);

  /** On by the phones that fit, less one, so the eye keeps its place. */
  const push = (way: 1 | -1) => {
    const el = strip.current;
    const [first, second] = el ? (Array.from(el.children) as HTMLElement[]) : [];
    if (!el || !first || !second) return;
    const step = Math.abs(second.offsetLeft - first.offsetLeft);
    const phones = Math.max(1, Math.floor(el.clientWidth / step) - 1);
    el.scrollBy({ left: way * (rtl ? -1 : 1) * phones * step });
  };

  /** A phone that the Tab key reaches comes in whole: a browser leaves one that is half in view as it is. */
  const show = (e: FocusEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    const phone = e.target.closest('li');
    if (!phone || !e.target.matches(':focus-visible')) return;
    const box = el.getBoundingClientRect();
    const { left, right } = phone.getBoundingClientRect();
    if (left < box.left || right > box.right) el.scrollTo({ left: phone.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft });
  };

  const Back = rtl ? ChevronRight : ChevronLeft;
  const On = rtl ? ChevronLeft : ChevronRight;

  return (
    <section id="showcase" className="lt-sites bg-violet-50 pb-14 sm:pb-16 lg:pb-20 dark:bg-gray-950" aria-labelledby="showcase-title">
      <div className="lt-sites-head mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lt-sites-words">
          <h2
            id="showcase-title"
            className="text-balance text-[clamp(1.9rem,1.35rem_+_2.3vw,3.1rem)] font-bold leading-[1.1] tracking-tight text-gray-950 dark:text-white"
          >
            {t('showcase.title')}
          </h2>
          <div className="flex shrink-0 items-center gap-5">
            <a
              href={sitesUrl(lang)}
              className="rounded-lg py-2.5 text-lg font-bold text-violet-700 transition hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200"
            >
              {t('showcase.all')}
            </a>
            {!(at.start && at.end) && (
              <div className="hidden gap-2.5 md:flex">
                <button type="button" onClick={() => push(-1)} aria-disabled={at.start} aria-label={t('showcase.prev')} className={ARROW}>
                  <Back className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => push(1)} aria-disabled={at.end} aria-label={t('showcase.next')} className={ARROW}>
                  <On className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="lt-sites-lighty">
          <Lighty />
        </div>
      </div>

      <ul ref={strip} onFocus={show} className="lt-live">
        {LIVE_SITES[lang].map((site) => (
          <li key={site.sub}>
            <a href={`https://${site.sub}.lightor.app`}>
              <span className="lt-phone">
                <span className="lt-phone-screen">
                  <img
                    src={liveShotSrc(site.sub)}
                    alt=""
                    width={600}
                    height={1298}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    data-lt-blur="wait"
                    style={{ backgroundImage: `url(${liveBlurSrc(site.sub)})`, backgroundSize: 'cover', backgroundPosition: 'top' }}
                    className="h-full w-full object-cover object-top"
                  />
                </span>
              </span>
              <span className="mt-5 block text-lg font-bold leading-snug text-gray-950 dark:text-white">
                <bdi>{site.name}</bdi>
              </span>
              <span className="mt-0.5 block text-base leading-snug text-gray-600 dark:text-gray-400">
                {site.example ? `${t('showcase.example')} · ${site.about}` : site.about}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Showcase;
