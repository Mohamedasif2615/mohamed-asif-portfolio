import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Availability from './sections/Availability';
import Contact from './sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Short, capped intro: ends once the page has loaded (min 700ms, max 1600ms)
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 700 - (performance.now() - start));
      setTimeout(() => setLoading(false), wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const cap = setTimeout(finish, 1600);
    return () => {
      clearTimeout(cap);
      window.removeEventListener('load', finish);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {!loading && (
        <>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Availability />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </>
      )}
    </MotionConfig>
  );
}
