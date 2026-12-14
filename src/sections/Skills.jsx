import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/SpotlightCard';
import TechIcon from '../components/TechIcon';
import Icon from '../components/Icon';
import { skillGroups } from '../data/portfolio';

/* Bento layout: wider cards for the groups with more items */
const spans = {
  languages: 'lg:col-span-2',
  frontend: 'lg:col-span-2',
  backend: 'lg:col-span-2',
  databases: 'lg:col-span-2',
  genai: 'lg:col-span-2',
  dataviz: 'lg:col-span-2',
  tools: 'lg:col-span-6',
};

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const chip = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical skills"
          title="A full-stack toolkit, from interface to infrastructure."
          intro="The languages, frameworks and platforms I use to design, build, secure and ship web applications."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, gi) => (
            <motion.li
              key={group.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (gi % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`${spans[group.id]} ${group.id === 'tools' ? 'sm:col-span-2' : ''}`}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.blurb}</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-electric/25 bg-electric/10 text-electric-bright">
                    <Icon name={group.icon} size={18} />
                  </span>
                </div>

                <motion.ul
                  variants={list}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-40px' }}
                  className={`mt-6 gap-2.5 ${
                    group.id === 'tools' ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7' : group.id === 'backend' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1' : 'flex flex-wrap'
                  }`}
                >
                  {group.items.map((s) => (
                    <motion.li
                      key={s.name}
                      variants={chip}
                      className={`group/skill flex items-center gap-3 rounded-xl border border-line bg-ink-950/50 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/40 hover:bg-electric/[0.06] ${
                        group.id === 'tools' ? 'lg:flex-col lg:gap-2 lg:py-4 lg:text-center' : ''
                      }`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.04] transition-transform duration-200 group-hover/skill:scale-110">
                        <TechIcon name={s.icon} size={18} />
                      </span>
                      <span className="text-sm font-medium text-white/90">{s.name}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
