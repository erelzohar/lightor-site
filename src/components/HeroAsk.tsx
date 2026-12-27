import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { Lang } from '../i18n/languages';
import { kindUrl, registerUrl, sayUrl, START_KINDS } from '../lib/crossLinks';
import { SplashButton } from './ui/splash-button';

/** The box in the wizard takes no more (lightor-register ai-input-hero, PROMPT_MAX). */
const WORDS_MAX = 800;

/**
 * LT-997: the wizard's first question, answered right on the first screen.
 * Each answer is a plain link that opens the wizard on its second question;
 * the visitor's own words go with the button (or Enter), and the wizard
 * builds from them at once. Nothing typed is as it was: the button opens the
 * wizard on its first question, and so it does before any script runs.
 *
 * `askedBy` is the id of the question, which Lighty says beside it.
 */
const HeroAsk = ({ askedBy }: { askedBy: string }) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as Lang;
  const field = useRef<HTMLTextAreaElement>(null);

  /** The field grows with its words: hero.css draws them (and the hint) unseen under it, and they hold the room. */
  const grow = () => {
    const el = field.current;
    if (el?.parentElement) el.parentElement.dataset.words = el.value;
  };
  // Words typed before the page came alive, or put back by the browser on the way back.
  useEffect(grow, []);

  const typed = () => field.current?.value.trim() ?? '';
  // Never in the link itself, where the visit counters read it.
  const go = () => window.location.assign(sayUrl(lang, typed()));

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (typed()) go();
  };
  const onGo = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!typed() || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go();
  };

  return (
    <div className="lt-ask">
      <ul aria-labelledby={askedBy} className="lt-kinds">
        {START_KINDS.map((kind) => (
          <li key={kind}>
            <a href={kindUrl(lang, kind)} rel="nofollow" className="whitespace-nowrap">
              {t(`hero.kinds.${kind}`)}
            </a>
          </li>
        ))}
      </ul>
      <div className="lt-ask-line">
        <div className="lt-words" data-hint={t('hero.write')}>
          <label htmlFor="hero-words" className="sr-only">
            {t('hero.write')}
          </label>
          <textarea
            ref={field}
            id="hero-words"
            rows={1}
            maxLength={WORDS_MAX}
            placeholder={t('hero.write')}
            enterKeyHint="go"
            onInput={grow}
            onKeyDown={onKeyDown}
          />
        </div>
        <SplashButton id="opening-start" shape="box" href={registerUrl(lang)} onClick={onGo} joined={lang === 'ar'} className="lt-ask-go">
          {t('hero.cta')}
        </SplashButton>
      </div>
    </div>
  );
};

export default HeroAsk;
