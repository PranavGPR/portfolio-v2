import {
  motion,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './Icons';
import { springTransition } from './SectionHeader';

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
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.14), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  if (compact) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ y: -5, scale: 1.01 }}
        transition={{ ...springTransition, delay: index * 0.05 }}
        viewport={{ once: true, amount: 0.15 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          mouseX.set(-300);
          mouseY.set(-300);
        }}
        className="liquid-glass liquid-glass-interactive group relative flex flex-col justify-between overflow-hidden rounded-3xl p-5"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        />

        <div className="relative z-10">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-0.5 text-[11px] font-medium text-sky-700 dark:border-white/15 dark:bg-white/5 dark:text-sky-200/90">
              {project.type}
            </span>
            <div className="flex items-center gap-1.5">
              {project.repo && (
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-slate-700 transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/10 dark:bg-white/5 dark:text-white/75 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
                >
                  <GithubIcon className="h-4 w-4" />
                </motion.a>
              )}
              {project.link && (
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} Live`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-slate-700 transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/10 dark:bg-white/5 dark:text-white/75 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </motion.a>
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

        <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs font-medium text-slate-700 transition-colors duration-300 group-hover:border-sky-500/30 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/80 dark:group-hover:border-sky-300/25 dark:group-hover:bg-white/[0.09]"
            >
              {tech}
            </span>
          ))}
        </div>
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
                className="animate-project-scroll block h-auto w-full group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent dark:from-[#06070a]/75" />

            {/* Glossy sheen sweep */}
            <span className="pointer-events-none absolute inset-y-0 left-0 w-24 -translate-x-32 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[560px] dark:via-white/25" />

            {/* Floating Preview / Source badge */}
            <span className="liquid-glass-pill absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-slate-900 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 dark:text-white">
              <span>{isLive ? 'Live Preview' : 'View Source'}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
            </span>
          </div>
        </a>
      </div>

      {/* Project Details */}
      <div
        className={`lg:col-span-6 ${
          reverseOnDesktop ? 'lg:order-1 lg:text-right' : ''
        }`}
      >
        <span className="inline-block rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-300/25 dark:bg-sky-400/10 dark:text-sky-300">
          {project.type}
        </span>

        <h3 className="mt-3 text-2xl font-semibold tracking-normal text-slate-900 dark:text-white sm:text-3xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70 sm:text-base">
          {project.description}
        </p>

        <div
          className={`mt-5 flex flex-wrap gap-2 ${
            reverseOnDesktop ? 'lg:justify-end' : ''
          }`}
        >
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div
          className={`mt-6 flex items-center gap-3 ${
            reverseOnDesktop ? 'lg:justify-end' : ''
          }`}
        >
          {project.link && (
            <motion.a
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="liquid-glass-pill inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-sky-500/35 px-4 py-2 text-xs font-medium text-slate-900 transition hover:border-sky-500/70 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-sky-300/35 dark:text-white dark:hover:border-sky-300/70 dark:hover:bg-white/20 dark:focus-visible:ring-sky-300/85"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
            </motion.a>
          )}
          {project.repo && (
            <motion.a
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-900/15 bg-white/70 px-4 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-900/30 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/15 dark:bg-white/5 dark:text-white/85 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Source</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
