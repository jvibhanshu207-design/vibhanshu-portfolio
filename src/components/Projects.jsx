import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, FolderGit2, Github, Star } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function InteractiveProjectCard({ project, index, githubProfile }) {
  const cardRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25 }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors duration-300 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/50"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-lg border border-white/15 bg-slate-950/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-400/90 px-2.5 py-1 text-xs font-semibold text-slate-950">
                <Star className="h-3 w-3 fill-slate-950" aria-hidden="true" />
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
              {project.title}
            </h3>
            <FolderGit2
              className="mt-1 h-5 w-5 shrink-0 text-slate-400 dark:text-zinc-500"
              aria-hidden="true"
            />
          </div>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Links or Repository Status */}
          <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-zinc-800">
            {hasLinks ? (
              <>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                )}
              </>
            ) : (
              <a
                href={githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {project.statusNote || 'View GitHub Profile'}
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Projects() {
  const { projects, contact } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const showFilterTabs = categories.length > 2;
  const filteredProjects =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const githubProfile =
    contact.socials.find((s) => s.name.toLowerCase().includes('github'))?.url || '#contact';

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="projects-heading"
            eyebrow="Projects"
            title="Hands-on software & coding builds."
            subtitle="Practical projects applying Java, object-oriented design, and frontend web technologies."
          />

          {showFilterTabs && (
            <div
              role="tablist"
              aria-label="Filter projects by type"
              className="mb-12 inline-flex flex-wrap gap-2 self-start rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-white text-indigo-600 shadow-xs dark:bg-zinc-800 dark:text-indigo-400'
                        : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <InteractiveProjectCard
              key={project.id}
              project={project}
              index={index}
              githubProfile={githubProfile}
            />
          ))}

          {/* Upcoming Projects Card */}
          {filteredProjects.length === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: 0.14 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-8 text-center transition hover:border-indigo-300 dark:border-zinc-700 dark:bg-zinc-900/40 dark:hover:border-indigo-500/40"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Code2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900 dark:text-zinc-100">
                More Projects in Progress
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                Currently building new Java, React, and full-stack web projects alongside daily DSA
                problem solving. Follow my GitHub to see upcoming repositories.
              </p>
              <a
                href={githubProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Follow on GitHub
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
