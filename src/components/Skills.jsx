import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Server, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  'Java & DSA': Cpu,
  'Tools & Database': Database,
  Tools: Wrench,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { skills } = portfolioData;

  const categories = ['All', ...skills.map((group) => group.category)];
  const visibleGroups =
    selectedCategory === 'All'
      ? skills
      : skills.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-slate-200/80 bg-white/60 py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="skills-heading"
            eyebrow="Technical Skills"
            title="Languages, DSA & technologies I work with."
            subtitle="Structured across Java & problem solving, frontend development, and developer tools."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-12 inline-flex flex-wrap gap-2 self-start rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-white text-indigo-600 shadow-xs dark:bg-zinc-800 dark:text-indigo-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visibleGroups.length === 1
              ? 'mx-auto max-w-2xl grid-cols-1'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, groupIndex) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <motion.article
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: groupIndex * 0.08 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-indigo-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-zinc-100">
                      {group.category}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400">
                      {group.items.length} core areas
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-zinc-400">
                  {group.description}
                </p>

                <ul className="mt-6 space-y-4">
                  {group.items.map((skill) => (
                    <li key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-800 dark:text-zinc-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs font-medium text-slate-500 dark:text-zinc-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 dark:from-indigo-500 dark:to-teal-400"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
