import type { ReactNode } from 'react';
import { whole } from './whole';
import './how-panel.css';

export interface Step {
  title: string;
  text: string;
}

interface HowPanelProps {
  id: string;
  title: string;
  lead: string;
  steps: Step[];
  lighty: ReactNode;
  /** LT-1022: under the steps, still on the violet: the product pages' start button. */
  children?: ReactNode;
}

/**
 * LT-1020: the violet panel with three steps, one for the home's opening
 * (HowItWorks), for the page of the WhatsApp agent and, LT-1022, for the
 * product pages. Each brings the Lighty who stands on the first step, in a box
 * `lt-lighty`: the live one, or a picture. Its look is how-panel.css, by the
 * width of the container `lt-open` it stands in.
 */
const HowPanel = ({ id, title, lead, steps, lighty, children }: HowPanelProps) => (
  <section id={id} className="lt-how" aria-labelledby={`${id}-title`}>
    <div className="lt-how-head">
      <div className="lt-how-words">
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{lead}</p>
      </div>
      {lighty}
    </div>
    <ol className="lt-steps">
      {steps.map((step, i) => (
        <li key={step.title} className="lt-step">
          <span className="lt-step-turn" aria-hidden="true">{i + 1}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{whole(step.text)}</p>
          </div>
        </li>
      ))}
    </ol>
    {children}
  </section>
);

export default HowPanel;
