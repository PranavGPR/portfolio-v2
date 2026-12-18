import { motion } from 'framer-motion';
import { ArrowUp, Code2, Heart, PenTool } from 'lucide-react';
import { SiReact } from 'react-icons/si';
import { profile } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

/** Borderless Liquid Glass horizon footer with 4-row attribution, socials, copyright, and Back-to-Top control. */
export function Footer() {
  return (
    <footer className="relative mt-16 mb-20 overflow-hidden rounded-t-3xl bg-gradient-to-b from-white/55 via-white/25 to-transparent px-5 pt-8 pb-8 text-center text-base text-slate-600 backdrop-blur-md dark:from-white/[0.045] dark:via-white/[0.015] dark:to-transparent dark:text-white/75 sm:px-16 md:mb-0">
      {/* Specular top glass hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent dark:via-sky-300/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-16 bg-gradient-to-b from-sky-400/10 to-transparent blur-xl dark:from-sky-400/[0.08]"
      />

      <div className="relative z-10 flex flex-col items-center justify-center gap-3">
        {/* Row 1: Built + Designed with Love + React */}
        <div aria-hidden="true" className="inline-flex items-center gap-2.5">
          <motion.span
            whileHover={{ scale: 1.12, rotate: 6 }}
            title="Built"
            className="inline-flex items-center justify-center text-sky-700 dark:text-sky-300"
          >
            <Code2 className="h-5 w-5" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">+</span>
          <motion.span
            whileHover={{ scale: 1.12, rotate: -6 }}
            title="Designed"
            className="inline-flex items-center justify-center text-sky-700 dark:text-sky-300"
          >
            <PenTool className="h-5 w-5" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">with</span>
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            title="Love"
            className="inline-flex items-center justify-center text-sky-700 dark:text-sky-300"
          >
            <Heart className="h-5 w-5 fill-sky-600/80 dark:fill-sky-300/80" />
          </motion.span>
          <span className="text-slate-500 dark:text-white/45">+</span>
          <motion.span
            whileHover={{ scale: 1.12, rotate: 24 }}
            title="React"
            className="inline-flex items-center justify-center text-sky-700 dark:text-sky-300"
          >
            <SiReact className="h-5 w-5" />
          </motion.span>
        </div>

        {/* Row 2: By Me */}
        <p className="text-base text-slate-600 dark:text-white/75">
          by{' '}
          <strong className="text-lg font-semibold whitespace-nowrap text-sky-700 dark:text-sky-300">
            {profile.name}
          </strong>
        </p>

        {/* Row 3: Socials */}
        <SocialLinks variant="footer" showEmail={false} />

        {/* Row 4: Copyright */}
        <p className="text-xs text-slate-600 dark:text-white/60">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        }}
        aria-label="Back to Top"
        title="Back to Top"
        className="relative z-10 mx-auto mt-4 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-900/10 bg-white/60 text-slate-700 transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/15 dark:bg-white/5 dark:text-white/75 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85 sm:absolute sm:top-1/2 sm:right-6 sm:mt-0 sm:-translate-y-1/2"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
