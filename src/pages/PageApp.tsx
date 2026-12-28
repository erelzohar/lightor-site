import SiteShell from '../components/SiteShell';
import { pathFor } from '../i18n/languages';
import AboutPage from './AboutPage';
import HelpPage from './HelpPage';
import type { PageData } from './data';

/**
 * LT-1012: the site's inner pages, inside the same frame as the home and the
 * blog. The JSON beside the page says which one it is. Their looks are in
 * pages.css, their words in text/.
 */
const PageApp = ({ data }: { data: PageData }) => (
  <SiteShell home={pathFor(data.lang)} current={data.page} top="violet">
    <div className={`pg pg-${data.page}`}>{data.page === 'help' ? <HelpPage {...data} /> : <AboutPage {...data} />}</div>
  </SiteShell>
);

export default PageApp;
