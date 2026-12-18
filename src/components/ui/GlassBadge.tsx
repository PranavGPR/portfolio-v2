import type { ReactNode } from 'react';

export type GlassBadgeTone = 'sky' | 'neutral' | 'glass' | 'success' | 'danger';

interface GlassBadgeProps {
  tone?: GlassBadgeTone;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<GlassBadgeTone, string> = {
  sky: 'border border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/12 dark:text-sky-300',
  neutral:
    'border border-slate-900/10 bg-white/60 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/75',
  glass: 'liquid-glass-pill text-sky-700 dark:text-sky-200',
  success:
    'liquid-glass-pill border-emerald-500/35 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-200',
  danger:
    'liquid-glass-pill border-rose-500/35 text-rose-700 dark:border-rose-400/30 dark:text-rose-300',
};

/** Unified squircle badge/tag primitive (`rounded-md`) across hero metadata, project categories, and status notices. */
export function GlassBadge({
  tone = 'neutral',
  className = '',
  children,
}: GlassBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
