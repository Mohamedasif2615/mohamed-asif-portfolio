import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { about, profile } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          id="about-heading"
          eyebrow="About me"
          title={<>Engineering secure, end-to-end <span className="text-gradient">web applications</span>.</>}
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5 text-base leading-[1.8] text-muted sm:text-[17px]">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.25}>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {[
                  ['Based in', profile.location],
                  ['Availability', profile.availability],
                  ['Visa', profile.visa],
                  ['Nationality', profile.nationality],
                ].map(([k, v]) => (
                  <div key={k} className="bg-ink-850 px-4 py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">{k}</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {about.highlights.map((h, i) => (
              <motion.li
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="card group p-5 transition-colors hover:border-electric/40"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-electric/12 text-electric-bright transition-colors group-hover:bg-electric group-hover:text-white">
                  <Icon name={h.icon} size={19} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-white">{h.title}</h3>
                <p className="mt-1 text-sm text-muted">{h.text}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
