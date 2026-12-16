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
  FileText,
  GraduationCap,
  Layers,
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
  springTransition,
} from './components/SectionHeader';
import { SocialLinks } from './components/SocialLinks';
import { TimelineItem } from './components/TimelineItem';
import { ProjectCard } from './components/ProjectCard';
import { Footer } from './components/Footer';
import {
  about,
  coreExpertise,
  education,
  experience,
  featuredProjects,
  otherProjects,
  profile,
} from './data/portfolio';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1850);
    return () => clearTimeout(timer);
  }, []);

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
      <div className="relative min-h-screen overflow-x-hidden text-white">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-12 sm:px-8">
        {/* Hero Section */}
        <section
          id="hero"
          className="relative flex min-h-screen flex-col justify-center pt-20 pb-12"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="relative py-8 sm:py-12"
          >
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-sky-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                {profile.role}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5 text-white/60" />
                {profile.location}
              </span>
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold tracking-normal text-white sm:text-7xl">
              Hey, I&apos;m{' '}
              <span className="animate-gradient-text bg-gradient-to-r from-white via-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
              .
            </h1>
            <p className="mt-4 text-xl font-medium text-white/85 sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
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
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl p-[1.5px] shadow-[0_0_24px_rgba(56,189,248,0.22)] hover:shadow-[0_0_32px_rgba(56,189,248,0.45)]"
              >
                <span className="pointer-events-none absolute inset-[-150%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_240deg,#38bdf8_280deg,#e0f2fe_320deg,#818cf8_360deg)] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative flex items-center gap-2.5 overflow-hidden rounded-[14.5px] bg-[#0b111e]/90 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#0f192c]/90">
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-10 -translate-x-16 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-40" />
                  <FileText className="relative h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                  <span className="relative">Resume</span>
                  <ArrowUpRight className="relative h-3.5 w-3.5 text-sky-200/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </span>
              </motion.a>

              <SocialLinks variant="hero" />
            </div>
          </motion.div>

          <SectionScrollDown href="#about" label="Scroll to About" />
        </section>

        {/* About Section */}
        <section
          id="about"
          className="flex min-h-screen flex-col justify-center py-24"
        >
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
            className="grid gap-6 lg:grid-cols-12"
          >
            <div className="liquid-glass liquid-glass-interactive rounded-3xl p-7 sm:p-8 lg:col-span-8">
              <div className="space-y-4 text-sm leading-relaxed tracking-[0.01em] text-white/75 sm:text-base">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              {about.highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={idx}
                  variants={fadeUpVariants}
                  className="liquid-glass liquid-glass-interactive flex-1 rounded-3xl p-6"
                >
                  <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-normal text-white">
                    {item.value}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <SectionScrollDown href="#education" label="Scroll to Education" />
        </section>

        {/* Education & Core Expertise Section */}
        <section
          id="education"
          className="flex min-h-screen flex-col justify-center py-24"
        >
          <SectionHeader
            icon={GraduationCap}
            eyebrow="Background"
            title="Education & Expertise"
            subtitle="Academic foundation and the core technologies I work with."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
            className="liquid-glass liquid-glass-interactive rounded-3xl p-7 sm:p-8"
          >
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="text-base font-semibold tracking-normal text-white sm:text-lg">
                    {edu.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/70">{edu.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="mb-3.5 flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-sky-300" />
                <h3 className="text-base font-semibold tracking-normal text-white sm:text-lg">
                  Core Expertise
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {coreExpertise.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-sm text-white/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <SectionScrollDown href="#experience" label="Scroll to Experience" />
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="flex min-h-screen flex-col justify-center py-24"
        >
          <SectionHeader
            icon={Briefcase}
            eyebrow="Career Journey"
            title="Experience"
            subtitle="Over four years of building scalable enterprise SaaS systems, event-driven workflows, and modern web applications."
          />

          <div ref={timelineRef} className="relative">
            <div className="absolute top-0 bottom-0 left-0 w-0.5 bg-white/10 md:left-1/2 md:-translate-x-1/2" />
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

          <SectionScrollDown href="#projects" label="Scroll to Featured Projects" />
        </section>

        {/* Featured Projects Section */}
        <section
          id="projects"
          className="flex min-h-screen flex-col justify-center py-24"
        >
          <SectionHeader
            icon={Layers}
            eyebrow="Selected Work"
            title="Featured Projects"
            subtitle="Full-stack applications, REST APIs, and collaborative web products."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.title} project={project} index={idx} />
            ))}
          </div>

          <SectionScrollDown href="#more" label="Scroll to More Projects" />
        </section>

        {/* Other Projects Section */}
        <section id="more" className="py-16">
          <SectionHeader
            icon={Code2}
            eyebrow="Archive"
            title="More Projects"
            subtitle="Open-source packages, APIs, and earlier web experiments."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={idx}
                compact
              />
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </div>
    </MotionConfig>
  );
}
