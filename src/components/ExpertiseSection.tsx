import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Layout, LayoutGrid, Server } from 'lucide-react';
import { expertiseGroups } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SkillIcon } from './SkillIcon';
import { GlassCard } from './ui/GlassCard';

interface SkillEntry {
  name: string;
  category: string;
  primary: boolean;
}

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  All: LayoutGrid,
  Frontend: Layout,
  'Backend & Systems': Server,
  'Data & Querying': Database,
};

function SkillSpotlightCard({
  skill,
  highlighted,
  isFiltering,
}: {
  skill: SkillEntry;
  highlighted: boolean;
  isFiltering: boolean;
}) {
  const isDimmed = isFiltering && !highlighted;
  const isEmphasized = isFiltering && highlighted;

  return (
    <div
      className={`transition-all duration-300 ease-out ${
        isDimmed ? 'scale-[0.98] opacity-30' : 'scale-100 opacity-100'
      }`}
    >
      <GlassCard
        interactive={!isDimmed}
        spotlight={!isDimmed}
        spotlightRadius={160}
        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 transition-all duration-300 ${
          isEmphasized
            ? 'border-sky-500/45 bg-sky-500/[0.08] shadow-[0_0_20px_rgba(14,165,233,0.16)] dark:border-sky-300/45 dark:bg-sky-400/[0.1] dark:shadow-[0_0_20px_rgba(56,189,248,0.18)]'
            : ''
        }`}
      >
        <div
          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ${
            !isDimmed ? 'group-hover:scale-105' : ''
          } ${
            skill.primary || isEmphasized
              ? 'border-sky-500/25 bg-sky-500/12 text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-sky-300'
              : 'border-slate-900/10 bg-slate-900/[0.04] text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/75'
          }`}
        >
          <SkillIcon name={skill.name} className="h-4 w-4 shrink-0" />
        </div>

        <span className="relative z-10 min-w-0 flex-1 truncate text-xs font-medium text-slate-900 dark:text-white sm:text-sm">
          {skill.name}
        </span>
      </GlassCard>
    </div>
  );
}

/** Segmented Liquid Glass expertise explorer that highlights matching skills in-place without layout shift. */
export function ExpertiseSection() {
  const categories = ['All', ...expertiseGroups.map((g) => g.category)];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allSkills: SkillEntry[] = expertiseGroups.flatMap((g) => [
    ...g.primary.map((name) => ({ name, category: g.category, primary: true })),
    ...g.supporting.map((name) => ({ name, category: g.category, primary: false })),
  ]);

  const isFiltering = selectedCategory !== 'All';

  return (
    <section id="expertise" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeader icon={Cpu} title="Core Expertise" />

      {/* Segmented Liquid Glass Control Dock */}
      <div
        role="tablist"
        aria-label="Filter expertise by category"
        className="liquid-glass-pill mb-8 inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl p-1.5"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const Icon = CATEGORY_ICONS[category] ?? Cpu;
          const count =
            category === 'All'
              ? allSkills.length
              : allSkills.filter((s) => s.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`relative z-10 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:focus-visible:ring-sky-300/85 sm:text-sm ${
                isActive
                  ? 'text-slate-950 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="expertise-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-xl border border-slate-900/10 bg-gradient-to-b from-white/95 to-white/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_4px_14px_rgba(14,165,233,0.16)] dark:border-white/25 dark:from-white/25 dark:to-white/10 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_4px_16px_rgba(56,189,248,0.22)]"
                />
              )}
              <Icon className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-300" />
              <span>{category}</span>
              <span className="rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-600 dark:bg-white/10 dark:text-white/70">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Static Grid with Smooth In-Place Highlighting */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {allSkills.map((skill) => (
          <SkillSpotlightCard
            key={skill.name}
            skill={skill}
            highlighted={selectedCategory === 'All' || skill.category === selectedCategory}
            isFiltering={isFiltering}
          />
        ))}
      </div>
    </section>
  );
}
