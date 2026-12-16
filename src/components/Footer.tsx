import { motion } from 'framer-motion';
import { ArrowUp, Code2, Heart, PenTool } from 'lucide-react';
import { profile } from '../data/portfolio';

/** Icon-driven Liquid Glass footer with copyright and Back-to-Top button. */
export function Footer() {
  return (
    <footer className="liquid-glass mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl px-5 py-4 text-xs text-slate-600 dark:text-white/70 sm:flex-row sm:rounded-full sm:px-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span aria-hidden="true" className="inline-flex items-center gap-2">
          <motion.span
            whileHover={{ scale: 1.15, rotate: -8 }}
            title="Designed"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-sky-700 dark:border-white/15 dark:bg-white/5 dark:text-sky-300"
          >
            <PenTool className="h-3.5 w-3.5" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">+</span>
          <motion.span
            whileHover={{ scale: 1.15, rotate: 8 }}
            title="Built"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-sky-700 dark:border-white/15 dark:bg-white/5 dark:text-sky-300"
          >
            <Code2 className="h-3.5 w-3.5" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">+</span>
          <motion.span
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            title="With love"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/10 dark:text-sky-300"
          >
            <Heart className="h-3.5 w-3.5 fill-sky-600/80 dark:fill-sky-300/80" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">→</span>
        </span>
        <strong className="text-sm font-semibold whitespace-nowrap text-sky-700 dark:text-sky-300">
          {profile.name}
        </strong>
        <span aria-hidden="true" className="text-slate-400 dark:text-white/35">·</span>
        <span className="whitespace-nowrap text-slate-600 dark:text-white/70">
          &copy; {new Date().getFullYear()} All rights reserved.
        </span>
      </div>

      <button
        type="button"
        onClick={() => {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }}
        aria-label="Back to Top"
        title="Back to Top"
        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-slate-700 transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/15 dark:bg-white/5 dark:text-white/75 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
