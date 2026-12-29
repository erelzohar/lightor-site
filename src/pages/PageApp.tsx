import SiteShell from '../components/SiteShell';
import { pathFor } from '../i18n/languages';
import AboutPage from './AboutPage';
import AgentPage from './AgentPage';
import DocumentPage from './DocumentPage';
import HelpPage from './HelpPage';
import MissingPage from './MissingPage';
import type { DocumentWords, PageData } from './data';

interface PageAppProps {
  data: PageData;
  /** A document's text, which is not in its data (data.ts). */
  words?: DocumentWords;
}

const Content = ({ data, words }: PageAppProps) => {
  switch (data.page) {
    case 'help':
      return <HelpPage {...data} />;
    case 'about':
      return <AboutPage {...data} />;
    case 'agent':
      return <AgentPage {...data} />;
    case 'document':
      return <DocumentPage {...data} words={words!} />;
    case 'missing':
      return <MissingPage {...data} />;
  }
};

/** The page as the bar knows it, for its language switch: from an address we do not have it opens a language's home. */
const currentOf = (data: PageData) => (data.page === 'document' ? data.name : data.page === 'missing' ? undefined : data.page);

/**
 * LT-1012: the site's inner pages, inside the same frame as the home and the
 * blog; the documents in its quiet form (SiteShell). The JSON beside the page
 * says which one it is. Their looks are in pages.css, their words in text/,
 * the documents' in public/<name>.html. The agent's page has a start button in
 * its opening, and a style sheet of its own on top (agent.css).
 */
const PageApp = ({ data, words }: PageAppProps) => (
  <SiteShell home={pathFor(data.lang)} current={currentOf(data)} openingStart={data.page === 'agent'} top="violet" quiet={data.page === 'document'}>
    <div className={`pg pg-${data.page}`}>
      <Content data={data} words={words} />
    </div>
  </SiteShell>
);

export default PageApp;
