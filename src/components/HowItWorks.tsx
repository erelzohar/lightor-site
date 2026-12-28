import { useTranslation } from 'react-i18next';
import { CalendarCheck } from 'lucide-react';
import Lighty from './Lighty';

interface Step {
  title: string;
  text: string;
}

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
 * LT-260: three steps, from describing the business to the first booking or
 * inquiry. LT-1011 (Erel): they are what the opening shows, on the violet panel
 * with Lighty: beside the words on a computer, under them on a phone. The panel
 * had said in short what the page tells right after it, and the steps, a
 * section far below, told the opening again: now each is told once. Where a
 * step has room it is drawn too, on one studio; a screen reader skips the
 * drawing. Its look is hero.css.
 */
const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = t('how.steps', { returnObjects: true }) as Step[];

  const drawings = [
    <p className="lt-told">{t('how.told')}</p>,
    <div className="lt-made">
      <bdi dir="ltr">studio-ora.lightor.app</bdi>
      <div>
        <span><Bowl /></span>
        <span><Mug /></span>
      </div>
    </div>,
    <div className="lt-alert">
      <CalendarCheck />
      <div>
        <b>{t('how.alert.title')}</b>
        <small>{t('how.alert.text')}</small>
      </div>
    </div>,
  ];

  return (
    <section id="how" className="lt-how" aria-labelledby="how-title">
      <div className="lt-how-head">
        <div className="lt-how-words">
          <h2 id="how-title">{t('how.title')}</h2>
          <p>{t('how.subtitle')}</p>
        </div>
        <Lighty />
      </div>
      <ol className="lt-steps">
        {steps.map((step, i) => (
          <li key={step.title} className="lt-step">
            <span className="lt-step-turn" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <div className="lt-step-show" aria-hidden="true">{drawings[i]}</div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowItWorks;
