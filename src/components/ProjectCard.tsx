import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { GithubIcon } from './Icons';
import { fadeUpVariants, springTransition } from './SectionHeader';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  compact?: boolean;
}

/** Reusable Liquid Glass project card for both featured and secondary projects. */
export function ProjectCard({ project, index, compact = false }: ProjectCardProps) {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      whileHover={{ y: -4, scale: 1.01 }}
      transition={springTransition}
      viewport={{ once: true, amount: 0.15 }}
      custom={index}
      variants={fadeUpVariants}
      className={`liquid-glass liquid-glass-interactive flex flex-col justify-between rounded-3xl ${
        compact ? 'p-5' : 'p-6'
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-sky-200/90">
            {project.type}
          </span>
          <div className="flex items-center gap-1.5">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} Live`}
              className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <h3
          className={`font-semibold tracking-normal text-white ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/65">
          {project.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/80"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
