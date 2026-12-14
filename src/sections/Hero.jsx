import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Clock, Plane } from 'lucide-react';
import TechBackground from '../components/TechBackground';
import SocialIcons from '../components/SocialIcons';
import { profile } from '../data/portfolio';
import photo480 from '../assets/mohamed-asif-cutout-480.webp';
import photo800 from '../assets/mohamed-asif-cutout-800.webp';

const ease = [0.22, 1, 0.36, 1];
const item = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const heroTitle = 'Software Developer | React.js | JavaScript';
const heroIntro =
  'Software developer with a B.Tech in Artificial Intelligence and Data Science, building responsive React.js interfaces and database-backed web applications through internship experience and personal projects.';

export default function Hero() {
  // 3D tilt: the portrait turns gently towards the mouse
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 120, damping: 18 });

  const handleTilt = (e) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    tiltX.set((0.5 - (e.clientY - r.top) / r.height) * 10);
  };
  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden flex flex-col pt-28 sm:pt-32 lg:min-h-[100svh] lg:pt-24">
      {/* Background layers */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-electric/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[30rem] w-[30rem] rounded-full bg-cyan/10 blur-[140px]" />
        <TechBackground />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-900" />
      </div>

      <div className="container-x grid flex-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* Copy */}
        <div className="lg:py-12">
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

        {/* 3D portrait: the cut-out stands in front of a backdrop panel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
          style={{ perspective: 1100 }}
          className="relative mx-auto w-full max-w-[24rem] self-end sm:max-w-[30rem] lg:max-w-[min(40rem,calc((100svh-7rem)*0.75))]"
        >
          <motion.div className="relative" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
            <div aria-hidden="true" className="absolute inset-x-[4%] top-[6%] bottom-[14%] rounded-full bg-electric/45 blur-[90px]" />
            <div
              aria-hidden="true"
              className="absolute inset-x-[7%] top-[24%] -bottom-[8%] rounded-[2.5rem] border border-cyan/30 bg-gradient-to-br from-[#0d56a8] via-electric-deep to-[#06121f] shadow-[30px_30px_60px_-10px_rgb(0_0_0/0.8)]"
              style={{ transform: 'translateZ(-60px) rotateY(-9deg)' }}
            />
            <img
              src={photo800}
              srcSet={`${photo480} 480w, ${photo800} 800w`}
              sizes="(min-width: 1024px) 600px, (min-width: 640px) 448px, 352px"
              alt="Mohamed Asif A in a navy suit"
              width="800"
              height="1067"
              fetchPriority="high"
              decoding="async"
              className="relative block h-auto w-full"
                style={{ transform: 'translateZ(50px)', filter: 'drop-shadow(-22px 18px 24px rgb(0 0 0 / 0.65)) drop-shadow(0 0 2px rgb(111 174 242 / 0.6))' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
