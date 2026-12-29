import type { ReactNode } from 'react';

/** A plan's name, with what stands against it: "ב-Lightor Max.", "Lightor+,". */
const NAME = /((?:[\u05d0-\u05ea]+-\u2060?)?\u2066?Lightor(?:\+|\u00a0(?:Max|Pro))\u2069?[.,:;?!)]*)/;

/**
 * LT-1020: a text in which a plan's name is never cut between two lines. The
 * marks inside the text (`keepPlus` and `keepNames`, src/pricing/prices.ts)
 * are enough for Chrome; Safari ends a Hebrew line before the "+" all the
 * same, or between "Lightor" and "Max". Put it in an element of its own, as
 * the parts of a grid or of a flex row each stand alone.
 */
export const whole = (text: string): ReactNode =>
  text.split(NAME).map((part, at) => (at % 2 ? <span key={at} className="whitespace-nowrap">{part}</span> : part));
