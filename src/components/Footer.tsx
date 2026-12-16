import { motion } from 'framer-motion';
import { ArrowUp, Code2, Heart, PenTool } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

/** Icon-driven Liquid Glass footer with copyright, social links, and Back-to-Top. */
export function Footer() {
  return (
    <footer className="liquid-glass mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl px-5 py-4 text-xs text-slate-600 dark:text-white/70 md:flex-row md:rounded-full md:px-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <motion.span
          whileHover={{ scale: 1.15, rotate: -8 }}
          title="Designed"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-sky-600 dark:border-white/15 dark:bg-white/5 dark:text-sky-300"
        >
          <PenTool className="h-3.5 w-3.5" />
        </motion.span>
        <span className="text-slate-400 dark:text-white/40">+</span>
        <motion.span
          whileHover={{ scale: 1.15, rotate: 8 }}
          title="Built"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-sky-600 dark:border-white/15 dark:bg-white/5 dark:text-sky-300"
        >
          <Code2 className="h-3.5 w-3.5" />
        </motion.span>
        <span className="text-slate-400 dark:text-white/40">+</span>
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          title="With love"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:border-sky-300/25 dark:bg-sky-400/10 dark:text-sky-300"
        >
          <Heart className="h-3.5 w-3.5 fill-sky-500/80 dark:fill-sky-300/80" />
        </motion.span>
        <span className="text-slate-400 dark:text-white/40">→</span>
        <strong className="animate-gradient-text bg-gradient-to-r from-slate-900 via-sky-600 to-cyan-600 bg-clip-text text-sm font-semibold whitespace-nowrap text-transparent dark:from-white dark:via-sky-200 dark:to-cyan-200">
          {profile.name}
        </strong>
        <span className="text-slate-300 dark:text-white/30">·</span>
        <span className="whitespace-nowrap text-slate-500 dark:text-white/55">
          &copy; {new Date().getFullYear()} All rights reserved.
        </span>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-2">
        <SocialLinks variant="footer" />
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to Top"
          title="Back to Top"
          className="ml-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/60 text-slate-700 transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-white/75 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
