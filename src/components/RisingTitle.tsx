import { Fragment, type CSSProperties } from 'react';

interface RisingTitleProps {
  /** Each is drawn on a line of its own. */
  lines: string[];
  /** Joined scripts (Arabic) are never cut into letters: there a word rises whole. */
  joined?: boolean;
}

/** What rises as one: a letter, or a number, whose digits would change places if they were cut in a line that runs from right to left. */
const partsOf = (word: string, joined: boolean): string[] => (joined ? [word] : word.match(/\d+|\D/gu) ?? []);

/**
 * LT-1011 (Erel): the headline's letters rise into their places one after
 * another while the page opens, once. The move is CSS alone (hero.css), so it
 * starts with the page's first picture and waits for no script; whoever asked
 * for less motion sees the words standing. The words themselves are in the page
 * once, whole, for a screen reader and for a search engine: what moves is a
 * drawing of them, letters that hero.css writes from `data-part`.
 */
const RisingTitle = ({ lines, joined = false }: RisingTitleProps) => {
  const parts = lines.map((line) => line.split(' ').map((word) => partsOf(word, joined)));
  const turns = parts.flat(2).length;
  /** The turn of a word's first part: how many came before it. */
  const turnOf = (line: number, word: number) => [...parts.slice(0, line).flat(), ...parts[line].slice(0, word)].flat().length;

  return (
    <>
      <span className="sr-only">{lines.join(' ')}</span>
      <span className="lt-rise" aria-hidden="true" style={{ '--turns': turns } as CSSProperties}>
        {parts.map((words, line) => (
          <span key={line} className="lt-rise-line">
            {words.map((word, n) => (
              <Fragment key={n}>
                {n > 0 && ' '}
                <span className="lt-rise-word">
                  {word.map((part, i) => (
                    <span key={i} data-part={part} style={{ '--i': turnOf(line, n) + i } as CSSProperties} />
                  ))}
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </>
  );
};

export default RisingTitle;
