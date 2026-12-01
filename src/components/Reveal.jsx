import { motion } from 'framer-motion';

/** Fades + lifts children into view once. Honors reduced-motion via MotionConfig in App. */
export default function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Cmp = motion[as] ?? motion.div;
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Cmp>
  );
}
