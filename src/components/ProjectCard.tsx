import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './Icons';
import { TechSpecList } from './SkillIcon';
import { springTransition } from './SectionHeader';
import { GlassBadge } from './ui/GlassBadge';
import { GlassButton } from './ui/GlassButton';
import { GlassCard } from './ui/GlassCard';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  compact?: boolean;
}

/**
 * Renders featured projects as an alternating Apple-style split showcase,
 * and secondary projects as compact Liquid Glass cards.
 */
export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  if (compact) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -5, scale: 1.01 }}
        transition={{ ...springTransition, delay: index * 0.05 }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <GlassCard
          interactive
          spotlight
          spotlightRadius={320}
          className="flex h-full flex-col justify-between rounded-3xl p-5"
        >
          <div className="relative z-10">
            <div className="mb-3 flex items-center justify-between gap-2">
              <GlassBadge tone="sky" className="py-0.5 text-[11px]">
                {project.type}
              </GlassBadge>
              <div className="flex items-center gap-1.5">
                {project.repo && (
                  <GlassButton
                    variant="icon"
                    shape="circle"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                  >
                    <GithubIcon className="h-4 w-4" />
                  </GlassButton>
                )}
                {project.link && (
                  <GlassButton
                    variant="icon"
                    shape="circle"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} Live`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </GlassButton>
                )}
              </div>
            </div>

            <h3 className="text-lg font-semibold tracking-normal text-slate-900 transition-colors duration-300 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-100">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-white/65">
              {project.description}
            </p>
          </div>

          <TechSpecList
            items={project.stack}
            className="relative z-10 mt-5 gap-x-3.5 gap-y-1.5 border-t border-slate-900/10 pt-3.5 dark:border-white/10"
          />
        </GlassCard>
      </motion.article>
    );
  }

  const reverseOnDesktop = index % 2 === 1;
  const primaryHref = project.link ?? project.repo ?? '#projects';
  const isLive = Boolean(project.link);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ ...springTransition, delay: 0.05 }}
      viewport={{ once: true, amount: 0.15 }}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      {/* Liquid Glass Scrolling Preview Frame */}
      <div
        className={`mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none ${
          reverseOnDesktop ? 'lg:order-2' : ''
        }`}
      >
        <a
          href={primaryHref}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} — ${isLive ? 'Live Preview' : 'View Source'} (opens in new tab)`}
          className="liquid-glass liquid-glass-interactive group relative block overflow-hidden rounded-3xl p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:focus-visible:ring-sky-300/85"
        >
          <div className="relative aspect-video max-h-56 overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-100 dark:border-white/10 dark:bg-[#080b12] sm:max-h-64 lg:max-h-none">
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="project-preview-img block h-auto w-full"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent dark:from-[#06070a]/75" />

            {/* Glossy sheen sweep */}
            <span className="pointer-events-none absolute inset-y-0 left-0 w-24 -translate-x-32 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[560px] dark:via-white/25" />
          </div>
        </a>
      </div>

      {/* Project Details */}
      <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-1' : ''}`}>
        <GlassBadge tone="sky">{project.type}</GlassBadge>

        <h3 className="mt-3 text-2xl font-semibold tracking-normal text-slate-900 dark:text-white sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70 sm:text-base">
          {project.description}
        </p>

        <TechSpecList items={project.stack} />

        <div className="mt-6 flex items-center gap-3">
          {project.link && (
            <GlassButton
              variant="primary"
              size="sm"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
            </GlassButton>
          )}
          {project.repo && (
            <GlassButton
              variant="subtle"
              size="sm"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Source</span>
            </GlassButton>
          )}
        </div>
      </div>
    </motion.article>
  );
}
