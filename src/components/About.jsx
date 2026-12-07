import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function About() {
  const { personal, about } = portfolioData;
  const [imgError, setImgError] = useState(false);

  const showPhoto = Boolean(personal.avatarUrl) && !imgError;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow="About Me"
          title={about.heading}
          subtitle="A quick snapshot of my academic background, coding focus, and milestones so far."
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait / Avatar Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
              <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-600">
                {showPhoto ? (
                  <img
                    src={personal.avatarUrl}
                    alt={`${personal.fullName} portrait`}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                    <div
                      aria-hidden="true"
                      className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-white/30 bg-white/15 font-heading text-4xl font-extrabold tracking-tight backdrop-blur-sm"
                    >
                      {personal.initials}
                    </div>
                    <p className="mt-5 font-heading text-xl font-bold">{personal.fullName}</p>
                    <p className="mt-1 text-sm text-indigo-100">{personal.roles[0]}</p>
                  </div>
                )}

                {/* Location Floating Chip */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/20 bg-slate-950/75 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                    {personal.location}
                  </span>
                  <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-emerald-300">
                    9.58 CGPA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-2.5">
              {about.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700 sm:text-base dark:text-zinc-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Quick Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/50"
                >
                  <p className="font-heading text-2xl font-extrabold text-indigo-600 sm:text-3xl dark:text-indigo-400">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
