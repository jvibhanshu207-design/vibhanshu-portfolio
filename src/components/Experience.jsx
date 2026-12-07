import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function TimelineColumn({ title, icon: Icon, items, kind }) {
  return (
    <div>
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-zinc-100">
          {title}
        </h3>
      </div>

      <ol className="relative space-y-8 border-l-2 border-slate-200 pl-6 dark:border-zinc-800">
        {items.map((item, idx) => {
          const primaryHeading = kind === 'experience' ? item.role : item.degree;
          const secondaryHeading =
            kind === 'experience' ? item.organization : item.institution;
          const badge = kind === 'experience' ? item.type : item.score;

          return (
            <motion.li
              key={`${primaryHeading}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-600 bg-white dark:border-indigo-400 dark:bg-zinc-950"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
              </span>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  {badge && (
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
                      {badge}
                    </span>
                  )}
                </div>

                <h4 className="mt-2 font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                  {primaryHeading}
                </h4>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600 dark:text-zinc-400">
                  <span>{secondaryHeading}</span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-500">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.location}
                    </span>
                  )}
                </div>

                {item.bullets?.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/70"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

export function Experience() {
  const { timeline } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y border-slate-200/80 bg-white/60 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Academic &amp; Career Journey"
          title="Education &amp; Engineering Focus"
          subtitle="Strong academic track record at Chitkara University alongside active preparation for software engineering internships."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          <TimelineColumn
            title="Career Focus"
            icon={Briefcase}
            items={timeline.experience}
            kind="experience"
          />
          <TimelineColumn
            title="Education"
            icon={GraduationCap}
            items={timeline.education}
            kind="education"
          />
        </div>
      </div>
    </section>
  );
}
