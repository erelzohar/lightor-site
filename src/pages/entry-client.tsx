import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import i18n from '../i18n';
import '../index.css';
import '../components/question-lines.css';
import '../components/until-fonts.css';
import './pages.css';
import './agent.css';
import PageApp from './PageApp';
import { DATA_ID, WORDS_ATTR, type DocumentWords, type PageData } from './data';
import { applyA11yPrefs } from '../services/a11yPrefs';

// LT-357: the visitor's accessibility choices are on <html> before React runs.
applyA11yPrefs();

/**
 * LT-1012: one entry for every inner page. The page arrives already drawn
 * (scripts/prerender-pages.mjs); React takes it over in place, with the words
 * it was drawn with, from the JSON beside it. A document's text is read from
 * the page itself, as a blog article's is, so it is never sent twice.
 */
const data = JSON.parse(document.getElementById(DATA_ID)?.textContent || '{}') as PageData;
const parts = Array.from(document.querySelectorAll(`[${WORDS_ATTR}]`), (part) => [part.getAttribute(WORDS_ATTR), part.innerHTML]);
const words = Object.fromEntries(parts) as DocumentWords;

// The address of a page we do not have tells nothing of the language it was drawn in (missing.ts).
if (i18n.language !== data.lang) i18n.changeLanguage(data.lang);

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <PageApp data={data} words={words} />
  </StrictMode>
);
