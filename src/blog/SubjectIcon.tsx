import { AppWindow, Briefcase, CalendarCheck, ListChecks, Megaphone, MousePointerClick, Sparkles, Ticket, type LucideIcon } from 'lucide-react';
import type { SubjectSign } from './subjects.mjs';

const SIGNS: Record<Exclude<SubjectSign, 'lightor'>, LucideIcon> = {
  window: AppWindow,
  pointer: MousePointerClick,
  calendar: CalendarCheck,
  megaphone: Megaphone,
  sparkles: Sparkles,
  ticket: Ticket,
  checks: ListChecks,
  briefcase: Briefcase,
};

/** LT-1027: a subject's sign, on its tile and over an article's headline. The guides to Lightor have our own. */
const SubjectIcon = ({ icon }: { icon: SubjectSign }) => {
  if (icon === 'lightor') return <img src="/lightor192.png" width={192} height={192} alt="" />;
  const Sign = SIGNS[icon];
  return <Sign aria-hidden="true" />;
};

export default SubjectIcon;
