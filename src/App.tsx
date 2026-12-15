import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  coreExpertise,
  education,
  experience,
  featuredProjects,
  otherProjects,
  profile,
} from './data/portfolio';

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const spring = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...spring, delay: i * 0.06 },
  }),
};

interface TimelineItemProps {
  item: (typeof experience)[number];
  idx: number;
  total: number;
  progress: MotionValue<number>;
  timelineRef: React.RefObject<HTMLDivElement | null>;
}

function TimelineItem({
  item,
  idx,
  total,
  progress,
  timelineRef,
}: TimelineItemProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [threshold, setThreshold] = useState(
    idx === 0 ? 0.02 : (idx / Math.max(total - 1, 1)) * 0.8
  );
  const [reached, setReached] = useState(false);

  useEffect(() => {
    const updateThreshold = () => {
      if (!rowRef.current || !timelineRef.current) return;
      const height = timelineRef.current.offsetHeight;
      if (height > 0) {
        setThreshold(Math.max(0.01, rowRef.current.offsetTop / height));
      }
    };
    updateThreshold();
    window.addEventListener('resize', updateThreshold);
    return () => window.removeEventListener('resize', updateThreshold);
  }, [timelineRef]);

  useMotionValueEvent(progress, 'change', (latest) => {
    if (!reached && latest >= threshold) {
      setReached(true);
    }
  });

  const isLeft = idx % 2 === 0;

  return (
    <div ref={rowRef} className="relative grid gap-8 md:grid-cols-2">
      {/* Timeline Dot */}
      <motion.span
        animate={
          reached
            ? {
                scale: 1.15,
                backgroundColor: 'rgb(56, 189, 248)',
                boxShadow: '0 0 16px rgba(56, 189, 248, 0.95)',
              }
            : {
                scale: 0.9,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 0 0px rgba(56, 189, 248, 0)',
              }
        }
        transition={{ duration: 0.35 }}
        className="absolute top-0 left-0 z-10 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-[#06070a] md:left-1/2"
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -24 : 24, y: 12, filter: 'blur(6px)' }}
        animate={
          reached
            ? { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }
            : { opacity: 0, x: isLeft ? -24 : 24, y: 12, filter: 'blur(6px)' }
        }
        transition={spring}
        className={`pl-8 ${
          isLeft ? 'md:pl-0 md:pr-14 md:text-right' : 'md:col-start-2 md:pl-14'
        }`}
      >
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="liquid-glass liquid-glass-interactive block rounded-2xl p-6"
        >
          <span className="text-sm font-medium text-sky-300">{item.period}</span>
          <h3 className="mt-1.5 text-xl font-semibold text-white">
            {item.designation}
          </h3>
          <p className="text-sm text-white/60">
            {item.company}
            {item.location ? ` · ${item.location}` : ''}
          </p>
          {item.description && (
            <p className="mt-3.5 text-sm leading-relaxed text-white/65">
              {item.description}
            </p>
          )}
          {item.skills && item.skills.length > 0 && (
            <div
              className={`mt-4 flex flex-wrap gap-2 ${
                isLeft ? 'md:justify-end' : ''
              }`}
            >
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/75"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </a>
      </motion.div>
    </div>
  );
}

export default function App() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06070a] text-white">
      {/* Ambient Liquid Background Orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 35, -20, 0], y: [0, -25, 20, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-sky-500/20 blur-[130px]"
        />
        <motion.div
          animate={{ x: [0, -40, 25, 0], y: [0, 30, -20, 0], scale: [1, 0.95, 1.07, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-indigo-500/20 blur-[140px]"
        />
        <motion.div
          animate={{ x: [0, 25, -30, 0], y: [0, -20, 25, 0], scale: [1, 1.06, 0.94, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 left-1/3 h-[480px] w-[480px] rounded-full bg-cyan-400/15 blur-[130px]"
        />
      </div>

      {/* Floating Liquid Glass Dock */}
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.1 }}
        className="fixed top-5 left-1/2 z-50 -translate-x-1/2"
      >
        <nav
          aria-label="Primary"
          className="liquid-glass-pill flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium text-white/80"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#hero"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
          >
            Overview
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#experience"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
          >
            Experience
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#education"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
          >
            Education
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
          >
            Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#more"
            className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
          >
            More
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="ml-1 flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-white transition hover:bg-white/25"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </motion.a>
        </nav>
      </motion.header>

      <main className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8">
        {/* Hero Bento */}
        <section id="hero" className="mb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="liquid-glass relative overflow-hidden rounded-[2rem] p-8 sm:p-12"
          >
            {/* Subtle top specular highlight */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-sky-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                Member Technical Staff @ Zoho
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5 text-white/60" />
                {profile.location}
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              Hey, I&apos;m{' '}
              <span className="animate-gradient-text bg-gradient-to-r from-white via-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
              .
            </h1>
            <p className="mt-3 text-xl font-medium text-white/80 sm:text-2xl">
              {profile.role} — {profile.headline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#projects"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-sky-300" />
                Explore Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Email
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Experience Section (Alternating Vertical Timeline) */}
        <section id="experience" className="mb-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="mb-12 max-w-2xl"
          >
            <span className="text-xs font-semibold tracking-widest text-sky-300 uppercase">
              Career Journey
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
              Over four years of building scalable enterprise SaaS systems, event-driven workflows, and modern web applications.
            </p>
          </motion.div>

          <div ref={timelineRef} className="relative">
            {/* Static Background Track */}
            <div className="absolute top-0 bottom-0 left-0 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-1/2" />
            {/* Scroll-Driven Filling Timeline Spine */}
            <motion.div
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute top-0 bottom-0 left-0 w-0.5 bg-gradient-to-b from-sky-400 via-cyan-300 to-indigo-400 shadow-[0_0_24px_rgba(56,189,248,0.85)] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-12">
              {experience.map((item, idx) => (
                <TimelineItem
                  key={`${item.company}-${item.designation}`}
                  item={item}
                  idx={idx}
                  total={experience.length}
                  progress={scaleY}
                  timelineRef={timelineRef}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Education & Core Expertise Section */}
        <section id="education" className="mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="liquid-glass liquid-glass-interactive rounded-[1.75rem] p-7 sm:p-9"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-400/15 text-indigo-300 ring-1 ring-white/15">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold tracking-tight">Education</h2>
            </div>

            <div className="space-y-3.5">
              {education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <h3 className="text-sm font-medium text-white">{edu.title}</h3>
                  <p className="mt-1 text-xs text-white/60">{edu.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="mb-3 flex items-center gap-2">
                <Cpu className="h-4 w-4 text-sky-300" />
                <h3 className="text-sm font-semibold text-white">Core Expertise</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {coreExpertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="mb-16">
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300 ring-1 ring-white/15">
              <Layers className="h-4 w-4" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Featured Projects
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={spring}
                viewport={{ once: true, amount: 0.15 }}
                custom={idx}
                variants={fadeUp}
                className="liquid-glass liquid-glass-interactive flex flex-col justify-between rounded-[1.75rem] p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-sky-200/90">
                      {project.type}
                    </span>
                    <div className="flex items-center gap-2">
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

                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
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
            ))}
          </div>
        </section>

        {/* Other Projects */}
        <section id="more" className="mb-16">
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/10 text-white/80 ring-1 ring-white/15">
              <Code2 className="h-4 w-4" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              More Projects
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                initial="hidden"
                whileInView="visible"
                whileHover={{ y: -4, scale: 1.01 }}
                transition={spring}
                viewport={{ once: true, amount: 0.15 }}
                custom={idx}
                variants={fadeUp}
                className="liquid-glass liquid-glass-interactive flex flex-col justify-between rounded-[1.5rem] p-5"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-white/50">
                      {project.type}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live`}
                        className="rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <h3 className="font-semibold text-white">{project.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="liquid-glass flex flex-col items-center justify-between gap-3 rounded-full px-6 py-4 text-xs text-white/60 sm:flex-row">
          <span>
            Designed &amp; Built by <strong className="text-white/90">{profile.name}</strong>
          </span>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-white"
            >
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>github.com/PranavGPR</span>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
