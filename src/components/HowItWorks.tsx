import { useTranslation } from 'react-i18next';
import HowPanel, { type Step } from './HowPanel';
import Lighty from './Lighty';

/**
 * LT-260: three steps, from describing the business to the first booking or
 * inquiry. LT-1011 (Erel): they are what the opening shows, on the violet panel
 * with Lighty: beside the words on a computer, under them on a phone. The panel
 * had said in short what the page tells right after it, and the steps, a
 * section far below, told the opening again: now each is told once. The panel
 * is HowPanel, and its steps come in one after another here alone (hero.css).
 */
const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = t('how.steps', { returnObjects: true }) as Step[];

  return <HowPanel id="how" title={t('how.title')} lead={t('how.subtitle')} steps={steps} lighty={<Lighty />} />;
};

export default HowItWorks;
