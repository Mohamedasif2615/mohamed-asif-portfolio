import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Clock, Plane } from 'lucide-react';
import TechBackground from '../components/TechBackground';
import SocialIcons from '../components/SocialIcons';
import { profile } from '../data/portfolio';
import photo480 from '../assets/mohamed-asif-480.webp';
import photo800 from '../assets/mohamed-asif-800.webp';
import photoJpg from '../assets/mohamed-asif-800.jpg';

const ease = [0.22, 1, 0.36, 1];
const item = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const heroTitle = 'Software Developer | React.js | JavaScript';
const heroIntro =
  'Software developer with a B.Tech in Artificial Intelligence and Data Science, building responsive React.js interfaces and database-backed web applications through internship experience and personal projects.';

/* Technologies taken from the resume only. Positions are anchored to the container edges
   (never centred with a negative translate) so the pills cannot overflow the screen on mobile. */
const techPills = [
  { label: 'React.js', pos: 'left-0 top-[15%]', float: 'float-a' },
  { label: 'JavaScript', pos: 'right-[6%] top-[2%]', float: 'float-b' },
  { label: 'Node.js', pos: 'right-0 top-[33%]', float: 'float-c' },
  { label: 'PostgreSQL', pos: 'right-[1%] bottom-[20%]', float: 'float-a' },
  { label: 'Python', pos: 'left-[1%] bottom-[27%]', float: 'float-b' },
  { label: 'HTML5', pos: 'left-[16%] bottom-[3%]', float: 'float-c' },
  { label: 'CSS3', pos: 'right-[24%] bottom-[0%]', float: 'float-b' },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 md:pb-28 lg:min-h-[100svh] lg:pt-36">
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-electric/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[30rem] w-[30rem] rounded-full bg-cyan/10 blur-[140px]" />
        <TechBackground />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-900" />
      </div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* Copy */}
        <div>
          <motion.div {...item(0.1)} className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-4 text-[13px] font-medium text-slate-800 shadow-[0_6px_20px_-8px_rgb(0_0_0/0.5)]">
            <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full bg-emerald-200/80">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Available for opportunities in Dubai, UAE
          </motion.div>

          <motion.h1
            {...item(0.2)}
            id="hero-heading"
            aria-label={profile.name.toUpperCase()}
            className="mt-7 text-[2.9rem] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-[4.2rem] lg:text-[4.6rem]"
          >
            <span className="block">Mohamed</span>
            <span className="block">Asif A</span>
          </motion.h1>

          <motion.p {...item(0.3)} className="mt-6 text-lg font-semibold text-white/90 sm:text-xl">
            {heroTitle}
          </motion.p>

          <motion.p {...item(0.4)} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {heroIntro}
          </motion.p>

          <motion.div {...item(0.5)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary group">
              Explore My Projects
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-ghost">
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} aria-hidden="true" /> Contact Me
            </a>
          </motion.div>

          <motion.div {...item(0.58)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <SocialIcons />
            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted">
                <MapPin size={15} aria-hidden="true" className="text-electric-bright" />
                <dt className="sr-only">Location</dt><dd>{profile.location}</dd>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <Clock size={15} aria-hidden="true" className="text-electric-bright" />
                <dt className="sr-only">Availability</dt><dd>{profile.availability} availability</dd>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <Plane size={15} aria-hidden="true" className="text-electric-bright" />
                <dt className="sr-only">Visa status</dt><dd>{profile.visa}</dd>
              </div>
            </dl>
          </motion.div>
        </div>

        {/* Circular portrait with floating technology labels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="relative mx-auto aspect-square w-full max-w-[21rem] sm:max-w-[26rem] lg:max-w-[30rem]"
        >
          {/* Navy stage behind the portrait */}
          <div
            aria-hidden="true"
            className="absolute inset-[3%] rounded-full border border-[#94aadc]/20 bg-gradient-to-br from-[#093e78] via-[#0d1a2e] to-[#0b0b0c] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)]"
          />
          {/* Dashed orbit */}
          <div aria-hidden="true" className="absolute inset-[9%] rounded-full border border-dashed border-[#94aadc]/22" />

          {/* Portrait: dark teal outer ring, light teal inner ring */}
          <div className="absolute inset-[17%] rounded-full border-[3px] border-[#093e78] p-[5px] shadow-[0_22px_50px_-12px_rgb(9_62_120/0.55)]">
            <div className="h-full w-full rounded-full border-[3px] border-[#6faef2] p-[3px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-white">
                <picture>
                  <source type="image/webp" srcSet={`${photo480} 480w, ${photo800} 800w`} sizes="(min-width: 1024px) 320px, 240px" />
                  <img
                    src={photoJpg}
                    alt="Portrait of Mohamed Asif A in a navy suit"
                    width="800"
                    height="999"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: '50% 16%' }}
                  />
                </picture>
              </div>
            </div>
          </div>

          {/* Floating technology labels */}
          <ul aria-label="Technologies" className="m-0 list-none p-0">
            {techPills.map((t) => (
              <li key={t.label} className={`absolute z-10 ${t.pos}`}>
                <span className={`tech-pill ${t.float}`}>{t.label}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
