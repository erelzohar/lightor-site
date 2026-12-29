import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '../i18n';
import '../index.css';
import '../components/how-panel.css';
import '../components/question-lines.css';
import '../components/until-fonts.css';
import '../pages/pages.css';
import './product.css';
import { BODY_ATTR, DATA_ID } from '../blog/types';
import { applyA11yPrefs } from '../services/a11yPrefs';
import ProductApp, { type ProductData } from './ProductApp';

// LT-357: the visitor's accessibility choices are on <html> before React runs.
applyA11yPrefs();

/**
 * LT-1022: the page arrives already drawn (scripts/blog/build.mjs) and React
 * takes it over in place. Its content is read from the page itself, as a blog
 * article's is (src/blog/entry-client.tsx).
 */
const data = JSON.parse(document.getElementById(DATA_ID)?.textContent || '{}') as ProductData;
const html = document.querySelector(`[${BODY_ATTR}]`)?.innerHTML ?? '';

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <ProductApp data={data} html={html} />
  </StrictMode>
);
