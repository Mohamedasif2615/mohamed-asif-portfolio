import { ArrowUp } from 'lucide-react';
import SocialIcons from './SocialIcons';
import { navLinks, profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line bg-ink-950">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label="Back to top">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-electric/40 bg-electric/10 font-display text-sm font-bold text-white">MA</span>
              <span className="font-display text-lg font-semibold text-white">{profile.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Full-Stack Software Developer building scalable web applications with React.js, Node.js, Express.js and PostgreSQL. Based in {profile.location}.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-wider text-subtle">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="inline-flex min-h-8 items-center text-sm text-muted transition-colors hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-subtle">Connect</p>
            <SocialIcons className="mt-4" />
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-white">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
