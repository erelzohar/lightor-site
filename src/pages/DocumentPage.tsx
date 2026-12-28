import { isRtl } from '../i18n/languages';
import PageTop from './PageTop';
import { WORDS_ATTR, type DocumentData, type DocumentWords } from './data';

/** The text in one language, just as the build wrote it. The browser reads it back from here (entry-client.tsx). */
const Words = ({ lang, id, html }: { lang: 'he' | 'en'; id?: string; html: string }) => (
  <div id={id} lang={lang} dir={isRtl(lang) ? 'rtl' : 'ltr'} className="pg-text" {...{ [WORDS_ATTR]: lang }} dangerouslySetInnerHTML={{ __html: html }} />
);

/**
 * LT-1012: a document (terms, privacy): a low violet top and one column to
 * read. On the Hebrew page both texts, the English one under a line; on any
 * other the English one, with a line over it that says so where the page's
 * language is another. The words are in public/<name>.html (documents.ts).
 */
const DocumentPage = ({ title, updated, note, words }: DocumentData & { words: DocumentWords }) => (
  <>
    <PageTop h1={title}>
      <p className="pg-date">{updated}</p>
    </PageTop>
    <div className="pg-wrap pg-doc">
      {words.he !== undefined && (
        <>
          <p className="pg-langs">
            <a href="#english" lang="en" dir="ltr">
              English version below ↓
            </a>
          </p>
          <Words lang="he" html={words.he} />
        </>
      )}
      {note && <p className="pg-langs">{note}</p>}
      <Words lang="en" id={words.he === undefined ? undefined : 'english'} html={words.en} />
    </div>
  </>
);

export default DocumentPage;
