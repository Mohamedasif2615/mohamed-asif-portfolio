import {
  GraduationCap, Layers, ShieldCheck, Workflow, Server, Users, CodeXml, Monitor,
  Database, ChartColumn, Wrench, FileText, KeyRound, BookOpen, Coffee, Brain, Puzzle,
} from 'lucide-react';

/* Maps string keys used in src/data/portfolio.js to Lucide icons,
   so content stays serialisable and tree-shaking stays effective. */
const icons = {
  GraduationCap, Layers, ShieldCheck, Workflow, Server, Users, CodeXml, Monitor,
  Database, ChartColumn, Wrench, FileText, KeyRound, BookOpen, Coffee, Brain, Puzzle,
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.75 }) {
  const Cmp = icons[name];
  if (!Cmp) return null;
  return <Cmp aria-hidden="true" size={size} strokeWidth={strokeWidth} className={className} />;
}
