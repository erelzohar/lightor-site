import { useTranslation } from 'react-i18next';
import Lighty from './Lighty';

interface Step {
  title: string;
  text: string;
}

/**
 * LT-260: three steps, from describing the business to the first booking or
 * inquiry. LT-1011 (Erel): they are what the opening shows, on the violet panel
 * with Lighty: beside the words on a computer, under them on a phone. The panel
 * had said in short what the page tells right after it, and the steps, a
 * section far below, told the opening again: now each is told once. Its look is
 * hero.css.
 */
const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = t('how.steps', { returnObjects: true }) as Step[];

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
          </li>
        ))}
      </ol>
    </section>
  );
};

export default HowItWorks;
