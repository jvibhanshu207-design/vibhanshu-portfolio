import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { OrbitalAtom } from './OrbitalAtom';

/**
 * Full-screen interactive Entry Gate with moving OrbitalAtom animation.
 * Stays visible until the visitor taps/clicks anywhere, clicks the button,
 * or presses Enter/Space to enter the portfolio.
 */
export function EntryGate({ entered, onEnter }) {
  const { personal } = portfolioData;

  useEffect(() => {
    if (entered) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onEnter();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [entered, onEnter]);

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Welcome to ${personal.fullName}'s portfolio`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24, scale: 1.02 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={onEnter}
          className="fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-zinc-950 px-6 text-center text-zinc-100"
        >
          {/* Subtle Grid & Ambient Radial Lighting */}
          <div
            aria-hidden="true"
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-600/20 via-sky-500/15 to-teal-400/15 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Moving 3-Orbit Atom Animation */}
            <OrbitalAtom size={230} />

            {/* Identity */}
            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs tracking-wider text-sky-300 backdrop-blur-sm">
              {personal.brandTag}
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {personal.fullName}
            </h1>

            <p className="mt-2 max-w-md text-sm text-zinc-400 sm:text-base">
              {personal.roles.slice(0, 3).join(' • ')}
            </p>

            {/* Tap to Enter Button */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEnter();
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400 px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-sky-500/25 transition hover:brightness-110"
            >
              <span>Enter Portfolio</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>

            <p className="mt-4 animate-pulse font-mono text-xs text-zinc-500">
              Tap anywhere or press Enter to continue
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
