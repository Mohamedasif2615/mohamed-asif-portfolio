import { motion } from 'framer-motion';

/** Brief branded intro shown while fonts and the hero image settle. */
export default function Loader() {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      className="fixed inset-0 z-[100] grid place-items-center bg-ink-900"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid h-20 w-20 place-items-center"
        >
          <svg viewBox="0 0 80 80" aria-hidden="true" className="absolute inset-0 animate-spin [animation-duration:1.6s] motion-reduce:animate-none">
            <circle cx="40" cy="40" r="37" fill="none" stroke="rgb(148 170 220 / 0.15)" strokeWidth="2" />
            <circle cx="40" cy="40" r="37" fill="none" stroke="#3b8bff" strokeWidth="2" strokeLinecap="round" strokeDasharray="60 200" />
          </svg>
          <span className="font-display text-xl font-bold text-white">MA</span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-6 font-mono text-xs tracking-[0.2em] text-muted"
        >
          MOHAMED ASIF A
        </motion.p>
      </div>
    </motion.div>
  );
}
