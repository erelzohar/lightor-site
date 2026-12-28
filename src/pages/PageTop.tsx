import type { ReactNode } from 'react';

interface PageTopProps {
  h1: string;
  lead?: string;
  /** The picture in the arch (public/pages), with its size. */
  picture?: { src: string; width: number; height: number };
  /** Between the lead and the arch. */
  children?: ReactNode;
}

/**
 * LT-1012: the violet top every inner page opens with, one centred column:
 * the headline in the letters of the signup wizard's, a sentence or two, and
 * an arch that stands on the violet's lower edge: Lighty is in it, or our
 * logo. It starts behind the fixed bar, which is white over it (SiteShell,
 * `top`). A document's is low: the headline and its date, no lead and no arch.
 */
const PageTop = ({ h1, lead, picture, children }: PageTopProps) => (
  <header className="pg-top">
    <div className="pg-wrap">
      <h1 className="pg-h1">
        <span>{h1}</span>
      </h1>
      {lead && <p className="pg-lead">{lead}</p>}
      {children}
      {picture && (
        <div className="pg-arch">
          <img {...picture} alt="" />
        </div>
      )}
    </div>
  </header>
);

export default PageTop;
