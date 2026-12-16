import { ArrowUp, ArrowUpRight, FileText } from 'lucide-react';
import { profile } from '../data/portfolio';

/** Balanced Liquid Glass footer with identity, quick Resume access, and Back-to-Top control. */
export function Footer() {
  const scrollTo = (id: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="liquid-glass mt-8 mb-20 flex flex-col items-center justify-between gap-4 rounded-3xl px-5 py-5 text-xs text-slate-600 dark:text-white/70 sm:flex-row sm:px-7 md:mb-0">
      <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:justify-start">
          <strong className="text-sm font-semibold whitespace-nowrap text-sky-700 dark:text-sky-300">
            {profile.name}
          </strong>
          <span aria-hidden="true" className="text-slate-400 dark:text-white/35">·</span>
          <span className="font-medium text-slate-700 dark:text-white/85">{profile.role}</span>
        </div>
        <p className="text-slate-600 dark:text-white/65">
          {profile.location} · &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => scrollTo('experience')}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-900/5 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
        >
          Experience
        </button>
        <button
          type="button"
          onClick={() => scrollTo('projects')}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-900/5 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
        >
          Projects
        </button>
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          aria-label="Open Resume (PDF, opens in new tab)"
          className="liquid-glass-pill inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-sky-500/30 px-4 py-2 text-xs font-medium text-slate-900 transition hover:border-sky-500/60 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-sky-300/30 dark:text-white dark:hover:border-sky-300/60 dark:hover:bg-white/15 dark:focus-visible:ring-sky-300/85"
        >
          <FileText className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
          <span>Resume</span>
          <ArrowUpRight className="h-3 w-3 text-sky-600/80 dark:text-sky-300/80" />
        </a>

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
      </div>
    </footer>
  );
}
