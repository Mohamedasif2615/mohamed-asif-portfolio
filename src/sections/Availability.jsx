import { motion } from 'framer-motion';
import { Briefcase, MapPin, Clock, Plane, Languages, Sparkles, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { languages, strengths, targetRoles, profile } from '../data/portfolio';

export default function Availability() {
  return (
    <section aria-labelledby="availability-heading" className="relative py-20 md:py-28">
      <div className="container-x">
        {/* UAE availability banner */}
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-electric/30 bg-gradient-to-br from-electric-deep/40 via-ink-850 to-ink-900 p-7 sm:p-10 lg:p-14">
            <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
            <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-electric/25 blur-[100px]" />

            <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="eyebrow">Open to opportunities</p>
                <h2 id="availability-heading" className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Ready to join a software team in <span className="text-gradient">Dubai &amp; the UAE</span> — immediately.
                </h2>
                <p className="mt-5 max-w-xl leading-relaxed text-white/80">
                  I'm currently in {profile.location} and available to start right away, on-site or hybrid, anywhere across the Emirates.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Target roles">
                  {targetRoles.map((r) => (
                    <li key={r} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-sm font-medium text-white">
                      <Briefcase size={14} aria-hidden="true" className="text-electric-bright" /> {r}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn-primary group mt-8">
                  Start a conversation
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>

              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1" aria-label="Availability details">
                {[
                  { Icon: MapPin, k: 'Current location', v: profile.location },
                  { Icon: Clock, k: 'Availability', v: `${profile.availability} joining` },
                  { Icon: Plane, k: 'Visa status', v: profile.visa },
                ].map(({ Icon: I, k, v }) => (
                  <li key={k} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-950/50 p-4 backdrop-blur">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric/15 text-electric-bright">
                      <I size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-subtle">{k}</p>
                      <p className="font-semibold text-white">{v}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Languages + strengths */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Languages size={18} aria-hidden="true" className="text-electric-bright" /> Languages
            </h3>
            <ul className="mt-6 space-y-5">
              {languages.map((l) => (
                <li key={l.name}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-medium text-white">{l.name}</span>
                    <span className="font-mono text-xs text-muted">{l.level}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]" aria-hidden="true">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-electric to-cyan"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="card p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Sparkles size={18} aria-hidden="true" className="text-electric-bright" /> Core strengths
            </h3>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {strengths.map((s) => (
                <li key={s.name} className="flex items-center gap-3 rounded-xl border border-line bg-ink-950/50 p-3.5 transition-colors hover:border-electric/40 lg:flex-col lg:items-start lg:gap-3 lg:p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-electric/12 text-electric-bright">
                    <Icon name={s.icon} size={17} />
                  </span>
                  <span className="text-sm font-medium text-white">{s.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
