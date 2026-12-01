import { motion } from 'framer-motion';
import { Award, BadgeCheck, CalendarDays } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';
import Icon from '../components/Icon';
import { education, certifications } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="education-heading"
          eyebrow="Education & certifications"
          title="Grounded in AI, data and software engineering."
        />

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Education timeline */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <Icon name="GraduationCap" size={16} className="text-electric-bright" /> Education
            </h3>
            <ol className="relative space-y-5 border-l border-line-strong pl-7">
              {education.map((e, i) => (
                <motion.li
                  key={e.degree}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative"
                >
                  <span aria-hidden="true" className={`absolute -left-[2.15rem] top-6 h-3 w-3 rounded-full ring-4 ring-ink-900 ${i === 0 ? 'bg-electric' : 'bg-subtle'}`} />
                  <div className="card p-6 transition-colors hover:border-electric/40">
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-electric-bright">
                      <CalendarDays size={13} aria-hidden="true" /> {e.period}
                    </p>
                    <h4 className="mt-2 text-lg font-semibold leading-snug text-white">{e.degree}</h4>
                    <p className="mt-1.5 text-sm text-muted">{e.school}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <Award size={16} aria-hidden="true" className="text-electric-bright" /> Certifications
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className={i === certifications.length - 1 ? 'sm:col-span-2' : ''}
                >
                  <SpotlightCard className="h-full p-5">
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-electric/25 bg-electric/10 text-electric-bright">
                        <Icon name={c.icon} size={19} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold leading-snug text-white">{c.title}</h4>
                        <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                      </div>
                      <BadgeCheck size={18} aria-label="Certified" className="shrink-0 text-success" />
                    </div>
                  </SpotlightCard>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
