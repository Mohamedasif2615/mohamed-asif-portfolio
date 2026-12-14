import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, ImageIcon, Lock, ArrowRight, ArrowDown } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import SpotlightCard from '../components/SpotlightCard';
import TechIcon from '../components/TechIcon';
import Icon from '../components/Icon';
import { featuredProject as p, moreProjects, profile } from '../data/portfolio';

function LinkButton({ href, children, icon, primary }) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Link coming soon"
        className="btn-disabled"
      >
        {icon} {children}
        <span className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider">Soon</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={primary ? 'btn-primary' : 'btn-ghost'}>
      {icon} {children} <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Preview() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-electric/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-ink-950 shadow-2xl shadow-black/50">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-line bg-ink-850 px-4 py-3">
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-md bg-ink-950/80 px-3 py-1.5 font-mono text-[11px] text-subtle">
            <Lock size={11} aria-hidden="true" className="text-success" />
            {p.liveUrl ? p.liveUrl.replace(/^https?:\/\//, '') : 'medireach — live demo link coming soon'}
          </div>
        </div>

        {p.previewImage ? (
          <img
            src={p.previewImage}
            alt={`${p.name} application screenshot`}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          /* Clearly-labelled placeholder — swap in a real screenshot via previewImage in portfolio.js */
          <div className="relative aspect-[16/10] w-full">
            <div aria-hidden="true" className="absolute inset-0 grid grid-cols-[22%_1fr] gap-3 p-4 opacity-60">
              <div className="space-y-2.5 rounded-lg border border-line bg-ink-850/60 p-3">
                <div className="h-3 w-3/4 rounded bg-electric/40" />
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-2 rounded bg-white/10" style={{ width: `${85 - i * 9}%` }} />
                ))}
              </div>
              <div className="grid grid-rows-[auto_1fr] gap-3">
                <div className="grid grid-cols-3 gap-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-14 rounded-lg border border-line bg-ink-850/60 p-2.5">
                      <div className="h-2 w-1/2 rounded bg-white/10" />
                      <div className="mt-2 h-3.5 w-1/3 rounded bg-electric/35" />
                    </div>
                  ))}
                </div>
                <div className="space-y-2 rounded-lg border border-line bg-ink-850/60 p-3">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="h-2 w-1/4 rounded bg-white/10" />
                      <div className="h-2 w-1/3 rounded bg-white/[0.07]" />
                      <div className="ml-auto h-2 w-10 rounded bg-success/30" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent">
              <div className="flex items-center gap-2 rounded-full border border-line-strong bg-ink-900/90 px-4 py-2 text-xs text-muted backdrop-blur">
                <ImageIcon size={14} aria-hidden="true" className="text-electric-bright" />
                Project preview placeholder — screenshot coming soon
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Architecture() {
  const links = ['HTTPS · JWT Bearer token', 'SQL queries · CRUD'];
  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric-bright">Architecture overview</p>
          <h4 className="mt-2 text-xl font-semibold text-white">Three-tier, cloud-deployed stack</h4>
        </div>
        <p className="max-w-sm text-sm text-muted">Each request is authenticated with a JWT and authorised by role before it reaches the database.</p>
      </div>

      <ol className="mt-8 flex flex-col items-stretch gap-0 lg:flex-row lg:items-center">
        {p.architecture.map((t, i) => (
          <li key={t.tier} className="contents">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex-1 rounded-xl border border-line bg-ink-950/60 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  0{i + 1} · {t.tier}
                </span>
                <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] text-muted">{t.host}</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/[0.05]">
                  <TechIcon name={t.icon} size={20} />
                </span>
                <p className="font-semibold text-white">{t.tech}</p>
              </div>
              <p className="mt-3 text-sm text-muted">{t.detail}</p>
            </motion.div>

            {i < p.architecture.length - 1 && (
              <div aria-hidden="true" className="flex items-center gap-3 py-2 pl-8 lg:w-36 lg:flex-col lg:gap-2 lg:py-0 lg:pl-0">
                <div className="relative flex h-12 flex-col items-center lg:h-auto lg:w-full lg:flex-row">
                  <div className="relative h-full w-px overflow-hidden bg-line-strong lg:h-px lg:w-full">
                    <span className="packet absolute left-0 h-3 w-px bg-electric-bright lg:top-0 lg:h-px lg:w-6" />
                  </div>
                  <ArrowDown size={12} className="-mt-1.5 shrink-0 text-electric-bright lg:hidden" />
                  <ArrowRight size={12} className="-ml-1.5 hidden shrink-0 text-electric-bright lg:block" />
                </div>
                <span className="font-mono text-[10px] text-subtle lg:text-center">{links[i]}</span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div aria-hidden="true" className="absolute left-1/2 top-40 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-electric/[0.07] blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Real software, shipped end to end."
          intro="A full-stack healthcare platform and an AI-powered study assistant, built from the ground up."
        />

        <article aria-labelledby="medireach-title" className="space-y-6">
          {/* Showcase */}
          <div className="grid items-center gap-10 rounded-3xl border border-line bg-gradient-to-br from-ink-850 to-ink-900 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-12">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-electric-deep px-3 py-1 text-xs font-semibold text-white">{p.category}</span>
                <span className="chip">Healthcare · Secure data</span>
              </div>
              <h3 id="medireach-title" className="mt-5 text-4xl font-semibold text-white sm:text-5xl">{p.name}</h3>
              <p className="mt-2 text-lg font-medium text-electric-bright">{p.subtitle}</p>
              <p className="mt-5 leading-relaxed text-muted">{p.description}</p>

              <h4 className="sr-only">Technology stack</h4>
              <ul className="mt-7 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s.name} className="chip !py-1.5 !text-white/90">
                    <TechIcon name={s.icon} size={14} /> {s.name}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href={p.liveUrl} primary icon={<ExternalLink size={16} aria-hidden="true" />}>Live Demo</LinkButton>
                <LinkButton href={p.githubUrl} icon={<FaGithub size={16} aria-hidden="true" />}>GitHub Repository</LinkButton>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <Preview />
            </Reveal>
          </div>

          {/* Key features — interactive cards */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {p.features.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -6 }}
              >
                <SpotlightCard className="h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-electric/12 text-electric-bright transition-colors group-hover/spot:bg-electric group-hover/spot:text-white">
                    <Icon name={f.icon} size={20} />
                  </span>
                  <h4 className="mt-5 font-semibold text-white">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </SpotlightCard>
              </motion.li>
            ))}
          </ul>

          <Reveal>
            <Architecture />
          </Reveal>

          {/* Implementation details */}
          <div className="grid gap-6 lg:grid-cols-[1fr_0.42fr]">
            <Reveal className="card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-electric-bright">What I built</p>
              <h4 className="mt-2 text-xl font-semibold text-white">Implementation highlights</h4>
              <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-electric-bright" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-dashed border-line-strong bg-ink-850/40 p-6 transition-all hover:-translate-y-1 hover:border-electric/50 hover:bg-electric/[0.05] sm:p-8"
              >
                <FaGithub size={30} aria-hidden="true" className="text-white" />
                <div className="mt-10">
                  <p className="font-semibold text-white">More projects on GitHub</p>
                  <p className="mt-1.5 text-sm text-muted">Explore my repositories, experiments and ongoing work.</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-bright">
                    {profile.githubLabel}
                    <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </div>
              </a>
            </Reveal>
          </div>
        </article>

        {moreProjects.map((m) => (
          <Reveal key={m.id} className="mt-12">
            <article aria-labelledby={`${m.id}-title`} className="grid gap-8 rounded-3xl border border-line bg-gradient-to-br from-ink-850 to-ink-900 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
              <div>
                <span className="rounded-full bg-electric-deep px-3 py-1 text-xs font-semibold text-white">{m.category}</span>
                <h3 id={`${m.id}-title`} className="mt-5 text-3xl font-semibold text-white sm:text-4xl">{m.name}</h3>
                <p className="mt-2 text-lg font-medium text-electric-bright">{m.subtitle}</p>
                <p className="mt-5 leading-relaxed text-muted">{m.description}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {m.stack.map((s) => (
                    <li key={s.name} className="chip !py-1.5 !text-white/90">
                      <TechIcon name={s.icon} size={14} /> {s.name}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {m.liveUrl && (
                    <LinkButton href={m.liveUrl} primary icon={<ExternalLink size={16} aria-hidden="true" />}>Live Demo</LinkButton>
                  )}
                  <LinkButton href={m.githubUrl} icon={<FaGithub size={16} aria-hidden="true" />}>GitHub Repository</LinkButton>
                </div>
              </div>
              <ul className="space-y-4 self-center">
                {m.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-electric-bright" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
