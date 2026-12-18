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
  FileText,
  GraduationCap,
  FolderGit2,
  MapPin,
  User,
} from 'lucide-react';
import Loader from './components/Loader';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { SectionScrollDown } from './components/SectionScrollDown';
import {
  SectionHeader,
  fadeUpVariants,
} from './components/SectionHeader';
import { SocialLinks } from './components/SocialLinks';
import { TimelineItem } from './components/TimelineItem';
import { ProjectCard } from './components/ProjectCard';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GlassBadge } from './components/ui/GlassBadge';
import { GlassButton } from './components/ui/GlassButton';
import { GlassCard } from './components/ui/GlassCard';
import {
  about,
  education,
  experience,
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
        className="relative z-10 mx-auto max-w-5xl px-5 pb-24 sm:px-8 md:pb-12"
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
              <GlassBadge tone="glass" className="gap-2 px-3">
                <Briefcase className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
                {profile.role}
              </GlassBadge>
              <GlassBadge tone="neutral" className="px-3">
                <MapPin className="h-3.5 w-3.5 text-slate-500 dark:text-white/60" />
                {profile.location}
              </GlassBadge>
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
              <GlassButton
                variant="spotlight"
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Resume (PDF, opens in new tab)"
              >
                <FileText className="relative h-4 w-4 text-sky-600 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:text-sky-300" />
                <span className="relative">Resume</span>
                <ArrowUpRight className="relative h-3.5 w-3.5 text-sky-600/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-950 dark:text-sky-200/80 dark:group-hover:text-white" />
              </GlassButton>

              <GlassButton
                variant="secondary"
                onClick={() => {
                  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  document
                    .getElementById('projects')
                    ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
                }}
                className="rounded-2xl px-4"
              >
                <FolderGit2 className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                <span>View Projects</span>
              </GlassButton>

              <SocialLinks variant="hero" showEmail={false} />
            </div>
          </motion.div>

          <SectionScrollDown href="#about" label="Scroll to About" />
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader icon={User} title={about.title} />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
            className="mt-18 sm:mt-20"
          >
            <GlassCard
              interactive
              className="relative flex flex-col justify-between rounded-3xl px-7 pt-[90px] pb-7 sm:px-8 sm:pt-[98px] sm:pb-8"
            >
              {/* Circular portrait centered on the top border */}
              <div className="absolute -top-[72px] left-1/2 h-36 w-36 -translate-x-1/2 overflow-hidden rounded-full border border-slate-900/15 bg-white/85 p-1.5 shadow-[0_0_32px_rgba(14,165,233,0.22)] backdrop-blur-xl dark:border-white/25 dark:bg-[#090d16]/90 dark:shadow-[0_0_32px_rgba(56,189,248,0.28)] sm:-top-20 sm:h-40 sm:w-40">
                <img
                  src="/me.jpg"
                  alt={profile.name}
                  className="h-full w-full scale-125 rounded-full object-cover object-[center_72%]"
                />
              </div>

              <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed tracking-[0.01em] text-slate-600 dark:text-white/75 sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                <div className="flex items-center gap-2.5 border-t border-slate-900/10 pt-4 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-white/80 sm:text-sm">
                  <GraduationCap className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-300" />
                  <span>
                    {education[0].description} — {education[0].title}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>

        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader icon={Briefcase} title="Experience" />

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
        <ExpertiseSection />

        {/* Featured Projects Section */}
        <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
          <SectionHeader
            icon={FolderGit2}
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
              <GlassButton
                variant="secondary"
                size="sm"
                onClick={() => setShowAllArchive((prev) => !prev)}
                className="px-5 py-2.5"
              >
                {showAllArchive ? 'Show Less' : `View All Archive (${otherProjects.length})`}
              </GlassButton>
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
