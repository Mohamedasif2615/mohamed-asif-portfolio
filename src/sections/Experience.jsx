import { motion } from 'framer-motion';
import { Code2, Cpu, MapPin, Building2, FolderGit2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="experience-heading"
          eyebrow="Professional experience"
          title="Where I've built and learned."
          intro="Software development experience on a government Smart City initiative, complemented by an industrial hardware engineering internship."
        />

        <ol className="relative space-y-8 md:space-y-10">
          <span aria-hidden="true" className="absolute bottom-4 left-[1.375rem] top-4 w-px bg-gradient-to-b from-electric via-line-strong to-transparent md:left-[1.625rem]" />
          {experience.map((job, i) => {
            const software = job.type === 'software';
            const IconCmp = software ? Code2 : Cpu;
            return (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16 md:pl-20"
              >
                <span
                  className={`absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-xl border md:h-[3.25rem] md:w-[3.25rem] ${
                    software
                      ? 'border-electric/50 bg-electric text-white shadow-[0_0_30px_-4px_rgb(59_139_255/0.7)]'
                      : 'border-line-strong bg-ink-800 text-muted'
                  }`}
                >
                  <IconCmp size={20} aria-hidden="true" />
                </span>

                <article
                  className={`rounded-2xl border p-6 transition-colors sm:p-8 ${
                    software
                      ? 'border-electric/30 bg-gradient-to-br from-electric/[0.08] to-ink-850/80 hover:border-electric/50'
                      : 'border-line bg-ink-850/50 hover:border-line-strong'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
                          software ? 'bg-electric/15 text-electric-bright' : 'bg-white/5 text-muted'
                        }`}
                      >
                        {job.badge}
                      </span>
                      <h3 className={`mt-3 text-xl font-semibold sm:text-2xl ${software ? 'text-white' : 'text-white/90'}`}>{job.role}</h3>
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 size={14} aria-hidden="true" /> {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} aria-hidden="true" /> {job.location}
                        </span>
                      </p>
                    </div>
                  </div>

                  {job.project && (
                    <p className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line bg-ink-950/50 px-3 py-2 text-sm text-white/90">
                      <FolderGit2 size={15} aria-hidden="true" className="text-electric-bright" />
                      <span><span className="text-subtle">Project:</span> {job.project}</span>
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                        <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${software ? 'bg-electric-bright' : 'bg-subtle'}`} />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
                    {job.tags.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
