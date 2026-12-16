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

/** Reusable Liquid Glass project card with cursor specular spotlight and glossy preview hover. */
export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.14), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ ...springTransition, delay: index * 0.06 }}
      viewport={{ once: true, amount: 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(-300);
        mouseY.set(-300);
      }}
      className={`liquid-glass liquid-glass-interactive group relative flex flex-col justify-between overflow-hidden rounded-3xl ${
        compact ? 'p-5' : 'p-6'
      }`}
    >
      {/* Cursor-tracking specular light on desktop */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
      />

      <div className="relative z-10">
        {project.image && !compact && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="relative mb-4 block aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="animate-project-scroll block h-auto w-full group-hover:[animation-play-state:paused]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070a]/75 via-transparent to-transparent" />

            {/* Glossy sheen sweep across preview on hover */}
            <span className="pointer-events-none absolute inset-y-0 left-0 w-24 -translate-x-32 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[520px]" />

            {/* Floating Live badge */}
            <span className="liquid-glass-pill absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <span>Live Preview</span>
              <ArrowUpRight className="h-3 w-3 text-sky-300" />
            </span>
          </a>
        )}

        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-sky-200/90">
            {project.type}
          </span>
          <div className="flex items-center gap-1.5">
            {project.repo && (
              <motion.a
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </motion.a>
            )}
            <motion.a
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} Live`}
              className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </div>
        </div>

        <h3
          className={`font-semibold tracking-normal text-white transition-colors duration-300 group-hover:text-sky-100 ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/65">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/80 transition-colors duration-300 group-hover:border-sky-300/25 group-hover:bg-white/[0.09]"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
