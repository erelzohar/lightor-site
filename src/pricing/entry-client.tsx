import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '../i18n';
import '../index.css';
import '../components/until-fonts.css';
import '../components/question-lines.css';
import './pricing.css';
import PricingApp from './PricingApp';
import { DATA_ID, type PricingData } from './data';
import { applyA11yPrefs } from '../services/a11yPrefs';

// LT-357: the visitor's accessibility choices are on <html> before React runs.
applyA11yPrefs();

/**
 * LT-944: the page arrives already drawn (scripts/prerender-pricing.mjs).
 * React takes it over in place, with the words and the prices it was drawn
 * with, from the JSON beside it.
 */
const data = JSON.parse(document.getElementById(DATA_ID)?.textContent || '{}') as PricingData;

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <PricingApp data={data} />
  </StrictMode>
);
