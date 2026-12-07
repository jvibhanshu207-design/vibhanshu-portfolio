import { motion } from 'framer-motion';

export function SectionHeading({ id, eyebrow, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl mb-12 ${alignment}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          {eyebrow}
        </span>
      )}
      <h2
        id={id}
        className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-zinc-50"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
