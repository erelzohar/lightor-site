import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '../i18n';
import '../index.css';
import './pages.css';
import PageApp from './PageApp';
import { DATA_ID, type PageData } from './data';
import { applyA11yPrefs } from '../services/a11yPrefs';

// LT-357: the visitor's accessibility choices are on <html> before React runs.
applyA11yPrefs();

/**
 * LT-1012: one entry for every inner page. The page arrives already drawn
 * (scripts/prerender-pages.mjs); React takes it over in place, with the words
 * it was drawn with, from the JSON beside it.
 */
const data = JSON.parse(document.getElementById(DATA_ID)?.textContent || '{}') as PageData;

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <PageApp data={data} />
  </StrictMode>
);
