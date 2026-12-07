import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import { OrbitalAtom } from './OrbitalAtom';
import { SocialIcon } from './SocialIcon';

export function Hero() {
  const { personal, contact } = portfolioData;
  const typedRole = useTypewriter(personal.roles);

  const stackString = personal.coreStack.map((item) => `"${item}"`).join(', ');

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-grid-pattern pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-teal-400/10 to-transparent blur-3xl dark:from-indigo-500/20 dark:via-teal-400/10"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-medium text-emerald-800 shadow-xs dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personal.availability}
          </div>

          {/* Main Name Heading */}
          <h1
            id="hero-heading"
            className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-zinc-50"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-sky-400 dark:to-teal-300">
              {personal.fullName}
            </span>
          </h1>

          {/* Typing Roles */}
          <div className="mt-4 flex min-h-[2.25rem] items-center text-xl font-semibold text-slate-700 sm:text-2xl dark:text-zinc-200">
            <span className="mr-2 font-mono text-indigo-600 dark:text-indigo-400">&gt;</span>
            <span aria-live="polite">{typedRole}</span>
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-indigo-600 dark:bg-indigo-400"
            />
          </div>

          {/* Tagline */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400">
            {personal.tagline}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 active:translate-y-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            >
              Contact Me
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Quick Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-500">
              Connect
            </span>
            <span className="h-px w-6 bg-slate-300 dark:bg-zinc-700" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              {contact.socials.map((social) => {
                const isWhatsApp = social.name.toLowerCase().includes('whatsapp');
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.tooltip || social.name}
                    aria-label={social.tooltip || `Visit ${social.name}`}
                    className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 ${
                      isWhatsApp
                        ? 'hover:border-emerald-400 hover:text-emerald-600 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400'
                        : 'hover:border-indigo-300 hover:text-indigo-600 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400'
                    }`}
                  >
                    <SocialIcon name={social.name} className="h-4 w-4" />
                    {social.tooltip && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover:-top-11 group-hover:opacity-100 dark:bg-zinc-800"
                      >
                        {social.tooltip}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Developer Profile Card + Ambient Orbital Atom */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
          className="relative lg:col-span-5"
        >
          {/* Continuous subtle orbital animation behind card */}
          <div className="pointer-events-none absolute -right-12 -top-14 z-0 opacity-45 dark:opacity-55">
            <OrbitalAtom size={170} />
          </div>

          <div className="relative z-10 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3.5 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-amber-400" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" aria-hidden="true" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-zinc-400">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                profile.config.js
              </span>
            </div>

            {/* Code Preview Body */}
            <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-zinc-300">
              <code>
                <span className="text-indigo-600 dark:text-indigo-400">const</span>{' '}
                <span className="text-teal-700 dark:text-teal-300">developer</span> = {'{\n'}
                {'  '}name:{' '}
                <span className="text-emerald-700 dark:text-emerald-400">
                  &quot;{personal.fullName}&quot;
                </span>
                ,{'\n'}
                {'  '}location:{' '}
                <span className="text-emerald-700 dark:text-emerald-400">
                  &quot;{personal.location}&quot;
                </span>
                ,{'\n'}
                {'  '}coreStack: [
                <span className="text-amber-700 dark:text-amber-300">{stackString}</span>],{'\n'}
                {'  '}focus:{' '}
                <span className="text-emerald-700 dark:text-emerald-400">
                  &quot;DSA &amp; Software Engineering&quot;
                </span>
                ,{'\n'}
                {'  '}openToInternships:{' '}
                <span className="text-indigo-600 dark:text-indigo-400">true</span>
                {'\n}'}
              </code>
            </pre>

            {/* Bottom Highlights */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 dark:border-zinc-800">
              {personal.heroMetrics.map((metric, idx) => (
                <div key={metric.label} className="rounded-xl bg-slate-50 p-3 dark:bg-zinc-950/70">
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{metric.label}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 font-heading text-sm font-bold text-slate-900 dark:text-zinc-100">
                    {idx === 0 && (
                      <Sparkles className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                    )}
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
