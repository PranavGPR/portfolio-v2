import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  type MotionValue,
} from 'framer-motion';
import Loader from './components/Loader';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  FileText,
  GraduationCap,
  Heart,
  Layers,
  Mail,
  MapPin,
  PenTool,
  User,
} from 'lucide-react';
import {
  about,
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

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function SectionScrollDown({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      animate={{ y: [0, 6, 0] }}
      transition={{
        opacity: { duration: 0.4 },
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="liquid-glass-pill mx-auto mt-10 flex h-11 w-11 items-center justify-center rounded-full border-sky-300/35 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.25)] transition hover:border-sky-300/70 hover:text-white hover:shadow-[0_0_26px_rgba(56,189,248,0.5)]"
    >
      <ChevronDown className="h-5 w-5" />
    </motion.a>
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

const AMBIENT_PARTICLES = [
  { top: '12%', left: '15%', size: 3, duration: 7, delay: 0 },
  { top: '22%', left: '78%', size: 2, duration: 9, delay: 1.2 },
  { top: '38%', left: '28%', size: 2.5, duration: 8, delay: 0.6 },
  { top: '48%', left: '88%', size: 3, duration: 10, delay: 2.1 },
  { top: '62%', left: '10%', size: 2, duration: 7.5, delay: 1.5 },
  { top: '74%', left: '66%', size: 3, duration: 8.5, delay: 0.4 },
  { top: '85%', left: '34%', size: 2.5, duration: 9.5, delay: 1.8 },
  { top: '18%', left: '52%', size: 2, duration: 11, delay: 0.9 },
  { top: '55%', left: '48%', size: 2, duration: 8.5, delay: 2.4 },
  { top: '90%', left: '82%', size: 3, duration: 7.8, delay: 1.1 },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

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

  // 60fps cursor-tracking ambient spotlight
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.14), rgba(99, 102, 241, 0.06) 45%, transparent 75%)`;

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      {/* Lively Ambient Liquid Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Subtle radial-masked dot grid */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage:
              'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
          }}
        />

        {/* Cursor-tracking light */}
        <motion.div
          className="absolute inset-0"
          style={{ background: spotlightBg }}
        />

        {/* Drifting Liquid Orbs */}
        <motion.div
          animate={{
            x: [0, 90, -50, 0],
            y: [0, -60, 45, 0],
            scale: [1, 1.15, 0.92, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-28 h-[560px] w-[560px] rounded-full bg-sky-500/25 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -85, 55, 0],
            y: [0, 70, -45, 0],
            scale: [1, 0.9, 1.14, 1],
          }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -right-36 h-[600px] w-[600px] rounded-full bg-indigo-500/25 blur-[140px]"
        />
        <motion.div
          animate={{
            x: [0, 70, -65, 0],
            y: [0, -55, 60, 0],
            scale: [1, 1.12, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -60, 60, 0],
            y: [0, 40, -50, 0],
            scale: [1, 1.08, 0.94, 1],
          }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-[135px]"
        />

        {/* Floating ambient light motes */}
        {AMBIENT_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.15, 0.75, 0.15],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-sky-200 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
          />
        ))}

        {/* Rotating & Drifting Glass Rings */}
        <motion.div
          animate={{
            rotate: [0, 360],
            x: [0, 40, -30, 0],
            y: [0, -35, 25, 0],
          }}
          transition={{
            rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
            x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute top-[14%] right-[10%] h-64 w-64 rounded-full border border-sky-300/15 shadow-[inset_0_0_40px_rgba(56,189,248,0.06)]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-300/60 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
        </motion.div>

        <motion.div
          animate={{
            rotate: [360, 0],
            x: [0, -45, 35, 0],
            y: [0, 30, -35, 0],
          }}
          transition={{
            rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
            x: { duration: 21, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 19, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-[16%] left-[8%] h-80 w-80 rounded-full border border-indigo-300/15 shadow-[inset_0_0_50px_rgba(129,140,248,0.05)]"
        >
          <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-indigo-300/60 shadow-[0_0_10px_rgba(165,180,252,0.9)]" />
        </motion.div>

        {/* Floating Translucent Glass Squircles */}
        <motion.div
          animate={{
            rotate: [12, 34, 12],
            y: [0, -36, 0],
            x: [0, 22, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[30%] left-[6%] h-24 w-24 rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-sm"
        />
        <motion.div
          animate={{
            rotate: [-15, -40, -15],
            y: [0, 42, 0],
            x: [0, -28, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[58%] right-[9%] h-28 w-28 rounded-[2rem] border border-cyan-300/15 bg-cyan-400/[0.03] backdrop-blur-sm"
        />
        <motion.div
          animate={{
            rotate: [0, 45, 0],
            y: [0, -28, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[78%] left-[44%] h-16 w-16 rounded-2xl border border-white/10 bg-white/[0.02]"
        />

        {/* Sweeping Diagonal Light Beams */}
        <motion.div
          animate={{
            x: ['-25%', '120%'],
            opacity: [0, 0.35, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
          className="absolute top-0 h-[140vh] w-44 -rotate-12 bg-gradient-to-r from-transparent via-sky-300/10 to-transparent blur-2xl"
        />
        <motion.div
          animate={{
            x: ['120%', '-25%'],
            opacity: [0, 0.28, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4, repeatDelay: 4 }}
          className="absolute top-0 h-[140vh] w-36 rotate-12 bg-gradient-to-r from-transparent via-indigo-300/10 to-transparent blur-2xl"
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
          onMouseLeave={() => setHoveredNav(null)}
          className="liquid-glass-pill group relative flex max-w-[calc(100vw-1.5rem)] items-center gap-0.5 overflow-hidden rounded-full px-1.5 py-1.5 text-xs font-medium text-white/80 sm:gap-1 sm:px-2 sm:text-sm"
        >
          {/* Subtle glossy sheen across the dock on hover */}
          <span className="pointer-events-none absolute inset-y-0 left-0 w-16 -translate-x-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360px]" />

          {[
            { href: '#about', label: 'About' },
            { href: '#education', label: 'Education' },
            { href: '#experience', label: 'Experience' },
            { href: '#projects', label: 'Projects' },
          ].map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHoveredNav(item.href)}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 rounded-full px-2.5 py-1.5 transition-colors duration-200 hover:text-white sm:px-4"
            >
              {hoveredNav === item.href && (
                <motion.span
                  layoutId="nav-gloss-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/25 bg-gradient-to-b from-white/25 to-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_4px_16px_rgba(56,189,248,0.22)]"
                />
              )}
              {item.label}
            </motion.a>
          ))}
        </nav>
      </motion.header>

      <main className="relative z-10 mx-auto max-w-5xl px-5 pb-12 sm:px-8">
        {/* Hero Bento (Full Screen) */}
        <section
          id="hero"
          className="relative flex min-h-screen flex-col justify-center pt-20 pb-12"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="relative py-8 sm:py-12"
          >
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

            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-7xl">
              Hey, I&apos;m{' '}
              <span className="animate-gradient-text bg-gradient-to-r from-white via-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {profile.name}
              </span>
              .
            </h1>
            <p className="mt-4 text-xl font-medium text-white/85 sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={spring}
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl p-[1.5px] shadow-[0_0_24px_rgba(56,189,248,0.22)] hover:shadow-[0_0_32px_rgba(56,189,248,0.45)]"
              >
                {/* Rotating gradient border */}
                <span className="pointer-events-none absolute inset-[-150%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_240deg,#38bdf8_280deg,#e0f2fe_320deg,#818cf8_360deg)] opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Inner Liquid Glass surface */}
                <span className="relative flex items-center gap-2.5 overflow-hidden rounded-[14.5px] bg-[#0b111e]/90 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl transition-colors duration-300 group-hover:bg-[#0f192c]/90">
                  {/* Glossy sheen sweep on hover */}
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-10 -translate-x-16 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-40" />

                  <FileText className="relative h-4 w-4 text-sky-300 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                  <span className="relative">Resume</span>
                  <ArrowUpRight className="relative h-3.5 w-3.5 text-sky-200/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </span>
              </motion.a>

              <div className="flex items-center gap-2.5">
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
                >
                  <GithubIcon className="h-6 w-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
                >
                  <LinkedinIcon className="h-6 w-6" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  title="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
                >
                  <Mail className="h-6 w-6" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          <SectionScrollDown href="#about" label="Scroll to About" />
        </section>

        {/* About Section */}
        <section
          id="about"
          className="flex min-h-screen flex-col justify-center py-24"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="grid gap-6 lg:grid-cols-12"
          >
            <div className="liquid-glass liquid-glass-interactive rounded-[1.75rem] p-7 sm:p-9 lg:col-span-8">
              <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-white/15">
                  <User className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold tracking-widest text-sky-300 uppercase">
                  About Me
                </span>
              </div>

              <h2 className="text-2xl font-semibold tracking-normal text-white sm:text-3xl">
                {about.title}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed tracking-[0.01em] text-white/75 sm:text-base">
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
                  variants={fadeUp}
                  className="liquid-glass liquid-glass-interactive flex-1 rounded-[1.5rem] p-6"
                >
                  <span className="text-xs font-medium tracking-wider text-sky-300 uppercase">
                    {item.label}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-semibold tracking-normal text-white">
                    {item.value}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed tracking-[0.01em] text-white/70">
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
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="liquid-glass liquid-glass-interactive rounded-[1.75rem] p-7 sm:p-9"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-400/15 text-indigo-300 ring-1 ring-white/15">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-semibold tracking-normal sm:text-3xl">
                Education
              </h2>
            </div>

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

        {/* Experience Section (Alternating Vertical Timeline) */}
        <section
          id="experience"
          className="flex min-h-screen flex-col justify-center py-24"
        >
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
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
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

          <SectionScrollDown href="#projects" label="Scroll to Featured Projects" />
        </section>

        {/* Featured Projects */}
        <section
          id="projects"
          className="flex min-h-screen flex-col justify-center py-24"
        >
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

          <SectionScrollDown href="#more" label="Scroll to More Projects" />
        </section>

        {/* Other Projects */}
        <section id="more" className="py-16">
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
        <footer className="liquid-glass mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl px-6 py-4 text-xs text-white/70 sm:flex-row sm:rounded-full">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <motion.span
              whileHover={{ scale: 1.15, rotate: -8 }}
              title="Designed"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sky-300"
            >
              <PenTool className="h-3.5 w-3.5" />
            </motion.span>
            <span className="text-white/40">+</span>
            <motion.span
              whileHover={{ scale: 1.15, rotate: 8 }}
              title="Built"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cyan-300"
            >
              <Code2 className="h-3.5 w-3.5" />
            </motion.span>
            <span className="text-white/40">+</span>
            <motion.span
              animate={{ scale: [1, 1.18, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              title="With love"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-rose-400/25 bg-rose-500/10 text-rose-400"
            >
              <Heart className="h-3.5 w-3.5 fill-rose-400/80" />
            </motion.span>
            <span className="text-white/40">→</span>
            <strong className="animate-gradient-text bg-gradient-to-r from-white via-sky-200 to-cyan-200 bg-clip-text text-sm font-semibold text-transparent">
              {profile.name}
            </strong>
            <span className="text-white/30">·</span>
            <span className="text-white/50">
              &copy; {new Date().getFullYear()} All rights reserved.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <GithubIcon className="h-[20px] w-[20px]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <LinkedinIcon className="h-[20px] w-[20px]" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              title="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-[20px] w-[20px]" />
            </a>
            <a
              href="#hero"
              aria-label="Back to Top"
              title="Back to Top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-white/30 hover:bg-white/15 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
