import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

export const springTransition = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
};

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...springTransition, delay: i * 0.06 },
  }),
};

interface SectionHeaderProps {
  icon: LucideIcon;
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

/** Unified header used across all portfolio sections for visual consistency. */
export function SectionHeader({ icon: Icon, eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUpVariants}
      className="mb-10 max-w-2xl"
    >
      {eyebrow ? (
        <>
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-slate-900/10 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-white/15">
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-xs font-semibold tracking-widest text-sky-700 uppercase dark:text-sky-300">
              {eyebrow}
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-normal text-slate-900 dark:text-white sm:text-4xl">
            {title}
          </h2>
        </>
      ) : (
        <div className="flex items-center gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-slate-900/10 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-white/15">
            <Icon className="h-4.5 w-4.5" />
          </div>
          <h2 className="text-3xl font-semibold tracking-normal text-slate-900 dark:text-white sm:text-4xl">
            {title}
          </h2>
        </div>
      )}
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/65 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
