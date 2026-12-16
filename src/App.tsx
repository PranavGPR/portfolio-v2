import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  FileText,
  GraduationCap,
  Layers,
  Layout,
  MapPin,
  Server,
  User,
} from 'lucide-react';
import Loader from './components/Loader';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { SectionScrollDown } from './components/SectionScrollDown';
import {
  SectionHeader,
  fadeUpVariants,
  springTransition,
} from './components/SectionHeader';
import { SocialLinks } from './components/SocialLinks';
import { TimelineItem } from './components/TimelineItem';
import { ProjectCard } from './components/ProjectCard';
import { SkillIcon } from './components/SkillIcon';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import {
  about,
  education,
  experience,
  expertiseGroups,
  featuredProjects,
  otherProjects,
  profile,
} from './data/portfolio';

export type ThemeMode = 'light' | 'dark' | 'system';

export default function App() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('portfolio_loaded') === '1';
    return !(reduced || seen);
  });
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'system';
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    return 'system';
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.classList.toggle('dark', isDark);
    };

    applyTheme();
    localStorage.setItem('theme', theme);

    if (theme === 'system') {
      mq.addEventListener('change', applyTheme);
      return () => mq.removeEventListener('change', applyTheme);
    }
  }, [theme]);

  const cycleTheme = () => {
    setTheme((prev) =>
      prev === 'system' ? 'light' : prev === 'light' ? 'dark' : 'system'
    );
  };

  const dismissLoader = () => {
    setLoading(false);
    document.body.style.overflow = '';
    try {
      sessionStorage.setItem('portfolio_loaded', '1');
    } catch {
      // Ignore storage errors in private/restricted contexts
    }
  };

  useEffect(() => {
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.replaceState(null, '', '/');
    }
    window.scrollTo(0, 0);
    if (!loading) return;

    document.body.style.overflow = 'hidden';
    const timer = setTimeout(dismissLoader, 1620);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissLoader();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [loading]);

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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden text-slate-900 dark:text-white">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus:bg-[#0b111e] dark:focus:text-white dark:focus-visible:ring-sky-300"
        >
          Skip to main content
        </a>

        <AnimatePresence>{loading && <Loader onDismiss={dismissLoader} />}</AnimatePresence>

        <AmbientBackground />
        <div inert={loading || undefined}>
          <Navbar ready={!loading} theme={theme} onToggleTheme={cycleTheme} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-5xl px-5 pb-12 sm:px-8"
      >
        {/* Hero Section */}
        <section
          id="hero"
          className="relative flex min-h-[100dvh] flex-col justify-center pt-20 pb-12"
        >
          <motion.div
            initial="hidden"
            animate={loading ? 'hidden' : 'visible'}
            variants={fadeUpVariants}
            className="relative py-8 sm:py-12"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-sky-700 dark:text-sky-200">
                <Briefcase className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
                {profile.role}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/60 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
                <MapPin className="h-3.5 w-3.5 text-slate-500 dark:text-white/60" />
                {profile.location}
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold tracking-normal text-slate-900 dark:text-white sm:text-7xl">
              Hey, I&apos;m{' '}
              <span className="animate-gradient-text whitespace-nowrap bg-gradient-to-r from-slate-900 via-sky-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-white dark:via-sky-300 dark:via-cyan-200 dark:to-indigo-300">
                {profile.name.replace(' ', '\u00A0')}
              </span>
              .
            </h1>
            <p className="mt-4 text-xl font-medium text-slate-800 dark:text-white/85 sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-white/70 sm:text-base">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={springTransition}
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Resume (PDF, opens in new tab)"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl p-[1.5px] shadow-[0_0_24px_rgba(14,165,233,0.18)] hover:shadow-[0_0_32px_rgba(14,165,233,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:shadow-[0_0_24px_rgba(56,189,248,0.22)] dark:hover:shadow-[0_0_32px_rgba(56,189,248,0.45)] dark:focus-visible:ring-sky-300/85"
              >
                <span className="pointer-events-none absolute inset-[-150%] motion-safe:animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_240deg,#0284c7_280deg,#bae6fd_320deg,#6366f1_360deg)] opacity-75 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[conic-gradient(from_0deg,transparent_0_240deg,#38bdf8_280deg,#e0f2fe_320deg,#818cf8_360deg)]" />
                <span className="relative flex items-center gap-2.5 overflow-hidden rounded-[14.5px] bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-xl transition-colors duration-300 group-hover:bg-white dark:bg-[#0b111e]/90 dark:text-white dark:group-hover:bg-[#0f192c]/90">
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-10 -translate-x-16 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-40 dark:via-white/30" />
                  <FileText className="relative h-4 w-4 text-sky-600 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:text-sky-300" />
                  <span className="relative">Resume</span>
                  <ArrowUpRight className="relative h-3.5 w-3.5 text-sky-600/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-950 dark:text-sky-200/80 dark:group-hover:text-white" />
                </span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={springTransition}
                onClick={() => {
                  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
                }}
                className="liquid-glass-pill inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/90 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
              >
                <Layers className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                <span>View Projects</span>
              </motion.button>

              <SocialLinks variant="hero" emailAction="contact" />
            </div>
          </motion.div>

          <SectionScrollDown href="#about" label="Scroll to About" />
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={User}
            eyebrow="About Me"
            title={about.title}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
            className="mt-18 grid gap-6 sm:mt-20 lg:grid-cols-12"
          >
            <div className="liquid-glass liquid-glass-interactive relative flex flex-col justify-between rounded-3xl px-7 pt-[90px] pb-7 sm:px-8 sm:pt-[98px] sm:pb-8 lg:col-span-8">
              {/* Circular portrait centered on the top border */}
              <div className="absolute -top-[72px] left-1/2 h-36 w-36 -translate-x-1/2 overflow-hidden rounded-full border border-slate-900/15 bg-white/85 p-1.5 shadow-[0_0_32px_rgba(14,165,233,0.22)] backdrop-blur-xl dark:border-white/25 dark:bg-[#090d16]/90 dark:shadow-[0_0_32px_rgba(56,189,248,0.28)] sm:-top-20 sm:h-40 sm:w-40">
                <img
                  src="/me.jpg"
                  alt={profile.name}
                  className="h-full w-full scale-125 rounded-full object-cover object-[center_72%]"
                />
              </div>

              <div className="space-y-4 text-sm leading-relaxed tracking-[0.01em] text-slate-600 dark:text-white/75 sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 lg:col-span-4">
              {about.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={idx}
                  variants={fadeUpVariants}
                  className="liquid-glass liquid-glass-interactive flex flex-1 flex-col justify-center rounded-3xl px-5 py-4"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                    {item.label}
                  </span>
                  <h3 className="mt-0.5 text-xl font-semibold tracking-normal text-slate-900 dark:text-white">
                    {item.value}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-white/65">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={Briefcase}
            eyebrow="Career Journey"
            title="Experience"
            subtitle="Over four years of building scalable enterprise SaaS systems, event-driven workflows, and modern web applications."
          />

          <div ref={timelineRef} className="relative">
            <div className="absolute top-0 bottom-0 left-0 w-0.5 bg-slate-900/10 dark:bg-white/10 md:left-1/2 md:-translate-x-1/2" />
            <motion.div
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute top-0 bottom-0 left-0 w-0.5 bg-gradient-to-b from-sky-600 via-cyan-500 to-indigo-600 shadow-[0_0_24px_rgba(56,189,248,0.85)] dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-400 md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-12">
              {experience.map((item, idx) => (
                <TimelineItem
                  key={`${item.company}-${item.designation}`}
                  item={item}
                  idx={idx}
                />
              ))}
            </div>
          </div>

        </section>

        {/* Core Expertise Section */}
        <section id="expertise" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={Cpu}
            eyebrow="Tech Stack"
            title="Core Expertise"
            subtitle="Technologies, architectures, and tools I use to build scalable software."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {expertiseGroups.map((group, idx) => {
              const GroupIcon =
                group.category === 'Backend & Systems'
                  ? Server
                  : group.category === 'Frontend'
                    ? Layout
                    : Database;
              return (
                <motion.div
                  key={group.category}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={idx}
                  variants={fadeUpVariants}
                  className="liquid-glass liquid-glass-interactive rounded-3xl p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-slate-900/10 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-white/15">
                      <GroupIcon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold tracking-normal text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1.5 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/85"
                      >
                        <SkillIcon name={skill} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </section>

        {/* Education Section */}
        <section id="education" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={GraduationCap}
            eyebrow="Background"
            title="Education"
            subtitle="Academic foundation in Computer Science and foundational schooling."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx}
                variants={fadeUpVariants}
                className="liquid-glass liquid-glass-interactive flex flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-600 ring-1 ring-slate-900/10 dark:bg-sky-400/15 dark:text-sky-300 dark:ring-white/15">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-normal text-slate-900 dark:text-white">
                    {edu.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-white/70">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={Layers}
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Full-stack applications, REST APIs, and collaborative web products."
          />

          <div className="space-y-16 sm:space-y-20">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} index={idx} />
            ))}
          </div>

        </section>

        {/* Other Projects Section */}
        <section id="more" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={Code2}
            eyebrow="Archive"
            title="More Projects"
            subtitle="Open-source packages, APIs, and earlier web experiments."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(showAllArchive ? otherProjects : otherProjects.slice(0, 3)).map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={idx}
                compact
              />
            ))}
          </div>

          {otherProjects.length > 3 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllArchive((prev) => !prev)}
                className="liquid-glass-pill inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-slate-800 transition hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/90 dark:hover:text-white dark:focus-visible:ring-sky-300/85"
              >
                {showAllArchive ? 'Show Less' : `View All Archive (${otherProjects.length})`}
              </button>
            </div>
          )}
        </section>

        <ContactSection />

        <Footer />
      </motion.main>
        </div>
      </div>
    </MotionConfig>
  );
}
