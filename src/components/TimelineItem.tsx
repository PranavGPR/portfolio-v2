import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ExperienceItem } from '../data/portfolio';
import { ZohoLogo } from './Icons';
import { springTransition } from './SectionHeader';

interface TimelineItemProps {
  item: ExperienceItem;
  idx: number;
}

/** Alternating timeline row whose dot and card reveal reliably when scrolled into view. */
export function TimelineItem({ item, idx }: TimelineItemProps) {
  const [reached, setReached] = useState(false);
  const isLeft = idx % 2 === 0;

  return (
    <div className="relative grid gap-8 md:grid-cols-2">
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 z-10 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-[#eef3fa] transition-all duration-300 dark:ring-[#06070a] md:left-1/2 ${
          reached
            ? 'scale-115 bg-sky-500 shadow-[0_0_16px_rgba(56,189,248,0.85)] dark:bg-sky-400'
            : 'scale-90 bg-slate-400/50 dark:bg-white/20'
        }`}
      />

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -20 : 20, y: 12 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        onViewportEnter={() => setReached(true)}
        transition={springTransition}
        className={`pl-8 will-change-transform ${
          isLeft ? 'md:pl-0 md:pr-14' : 'md:col-start-2 md:pl-14'
        }`}
      >
        <article className="liquid-glass liquid-glass-interactive block rounded-3xl p-6 text-left">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-sky-700 dark:text-sky-300">
              {item.period}
            </span>
            {item.company.includes('Zoho') && (
              <ZohoLogo className="h-7 w-auto shrink-0" />
            )}
          </div>
          <h3 className="mt-1.5 text-xl font-semibold tracking-normal text-slate-900 dark:text-white">
            {item.designation}
          </h3>
          <p className="mt-0.5 text-sm text-slate-600 dark:text-white/70">
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.company} website (opens in new tab)`}
              className="inline-flex items-center gap-1 rounded-md font-medium text-slate-700 underline-offset-4 transition hover:text-sky-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/80 dark:hover:text-sky-300 dark:focus-visible:ring-sky-300/85"
            >
              <span>{item.company}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
            {item.location ? ` · ${item.location}` : ''}
          </p>
          {item.highlights && item.highlights.length > 0 ? (
            <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-white/70">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600/70 dark:bg-sky-300/70"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : (
            item.description && (
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-white/70">
                {item.description}
              </p>
            )
          )}
          {item.skills && item.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </article>
      </motion.div>
    </div>
  );
}
