import { motion } from 'framer-motion';
import { ArrowUp, Code2, Heart, PenTool } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

/** Icon-driven Liquid Glass footer with copyright, social links, and Back-to-Top. */
export function Footer() {
  return (
    <footer className="liquid-glass mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl px-5 py-4 text-xs text-white/70 md:flex-row md:rounded-full md:px-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <motion.span
          whileHover={{ scale: 1.15, rotate: -8 }}
          title="Designed"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sky-300"
        >
          <PenTool className="h-3.5 w-3.5" />
        </motion.span>
        <span className="text-white/40">+</span>
        <motion.span
          whileHover={{ scale: 1.15, rotate: 8 }}
          title="Built"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sky-300"
        >
          <Code2 className="h-3.5 w-3.5" />
        </motion.span>
        <span className="text-white/40">+</span>
        <motion.span
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          title="With love"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/25 bg-sky-400/10 text-sky-300"
        >
          <Heart className="h-3.5 w-3.5 fill-sky-300/80" />
        </motion.span>
        <span className="text-white/40">→</span>
        <strong className="animate-gradient-text bg-gradient-to-r from-white via-sky-200 to-cyan-200 bg-clip-text text-sm font-semibold whitespace-nowrap text-transparent">
          {profile.name}
        </strong>
        <span className="text-white/30">·</span>
        <span className="whitespace-nowrap text-white/55">
          &copy; {new Date().getFullYear()} All rights reserved.
        </span>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-2">
        <SocialLinks variant="footer" />
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Back to Top"
          title="Back to Top"
          className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
