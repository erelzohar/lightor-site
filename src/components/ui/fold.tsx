import type { ReactElement, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

const SUMMARY =
  'flex cursor-pointer list-none items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current [&::-webkit-details-marker]:hidden';
const Mark = () => <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />;

/**
 * LT-1011 (Erel: drawers, so that the page is shorter and nothing is taken off
 * it): the handle of a card's drawer. In a section with room for one card in a
 * row, a phone's, what the card keeps (Folded) is closed until its handle is
 * tapped; in a wider one there is no handle, and all of it is open. The whole
 * mechanism is CSS (index.css, `.lt-folds`): the words are in the page from the
 * start, and a drawer opens before any script runs.
 */
export const Fold = ({ of, className = '', children }: { of: string; className?: string; children: ReactNode }) => (
  <details className={`lt-fold group ${className}`}>
    <summary className={`justify-between gap-3 rounded-2xl px-4 py-3 font-bold ${SUMMARY}`}>
      <span>
        {children}
        <span className="sr-only">: {of}</span>
      </span>
      <Mark />
    </summary>
  </details>
);

/** The same for a small card: its head is the handle, which lies over it and is called by the title in it (`lt-fold-title`). */
export const HeadFold = ({ titleId, open, className = '' }: { titleId: string; open?: boolean; className?: string }) => (
  <details open={open} className={`lt-fold lt-fold-over group ${className}`}>
    <summary aria-labelledby={titleId} className={`justify-end rounded-3xl px-5 ${SUMMARY}`}>
      <Mark />
    </summary>
  </details>
);

/** What a handle opens and closes. LT-1036: one element and no more, for its height is what moves; its margins are inside. */
export const Folded = ({ className = '', children }: { className?: string; children: ReactElement }) => (
  <div className={`lt-folded ${className}`.trim()}>{children}</div>
);
