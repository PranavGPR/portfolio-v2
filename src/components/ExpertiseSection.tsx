import { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Cpu, Database, Layout, LayoutGrid, Server } from 'lucide-react';
import { expertiseGroups } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SkillIcon } from './SkillIcon';

interface SkillEntry {
  name: string;
  category: string;
  primary: boolean;
}

const CATEGORY_ICONS: Record<string, typeof Cpu> = {
  All: LayoutGrid,
  'Backend & Systems': Server,
  Frontend: Layout,
  'Data & Querying': Database,
};

function SkillSpotlightCard({ skill, index }: { skill: SkillEntry; index: number }) {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.16), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.26,
        delay: Math.min(index * 0.018, 0.18),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-200);
        mouseY.set(-200);
      }}
      className="liquid-glass liquid-glass-interactive group relative flex items-center gap-3.5 overflow-hidden rounded-2xl p-3.5 sm:p-4"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
      />

      <div
        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
          skill.primary
            ? 'border-sky-500/25 bg-sky-500/12 text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-sky-300'
            : 'border-slate-900/10 bg-slate-900/[0.04] text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/75'
        }`}
      >
        <SkillIcon name={skill.name} className="h-5 w-5 shrink-0" />
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
            {skill.name}
          </span>
          {skill.primary && (
            <span className="shrink-0 rounded-md bg-sky-500/12 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-sky-700 uppercase dark:bg-sky-400/15 dark:text-sky-300">
              Core
            </span>
          )}
        </div>
        <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-white/60">
          {skill.category}
        </p>
      </div>
    </motion.div>
  );
}

/** Segmented Liquid Glass expertise explorer with smooth position-only FLIP animation. */
export function ExpertiseSection() {
  const categories = ['All', ...expertiseGroups.map((g) => g.category)];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allSkills: SkillEntry[] = expertiseGroups.flatMap((g) => [
    ...g.primary.map((name) => ({ name, category: g.category, primary: true })),
    ...g.supporting.map((name) => ({ name, category: g.category, primary: false })),
  ]);

  const visibleSkills =
    selectedCategory === 'All'
      ? allSkills
      : allSkills.filter((skill) => skill.category === selectedCategory);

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

      {/* Staggered Spotlight Card Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill, idx) => (
          <SkillSpotlightCard
            key={`${selectedCategory}-${skill.name}`}
            skill={skill}
            index={idx}
          />
        ))}
      </div>
    </section>
  );
}
