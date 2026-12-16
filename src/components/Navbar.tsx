import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Cpu,
  Layers,
  Mail,
  Monitor,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import type { ThemeMode } from '../App';

const NAV_ITEMS = [
  { href: '#about', label: 'About', shortLabel: 'About', icon: User },
  { href: '#experience', label: 'Experience', shortLabel: 'Work', icon: Briefcase },
  { href: '#expertise', label: 'Expertise', shortLabel: 'Skills', icon: Cpu },
  { href: '#projects', label: 'Projects', shortLabel: 'Projects', icon: Layers },
  { href: '#contact', label: 'Contact', shortLabel: 'Contact', icon: Mail },
];

const TRACKED_SECTIONS = [
  { id: 'hero', nav: '' },
  { id: 'about', nav: '#about' },
  { id: 'experience', nav: '#experience' },
  { id: 'expertise', nav: '#expertise' },
  { id: 'projects', nav: '#projects' },
  { id: 'more', nav: '#projects' },
  { id: 'contact', nav: '#contact' },
];

interface NavbarProps {
  ready?: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const THEME_LABELS: Record<ThemeMode, string> = {
  system: 'Theme: System',
  light: 'Theme: Light',
  dark: 'Theme: Dark',
};

function ThemeIcon({ theme }: { theme: ThemeMode }) {
  if (theme === 'dark') return <Moon className="h-4 w-4 text-sky-300" />;
  if (theme === 'light') return <Sun className="h-4 w-4 text-amber-500" />;
  return <Monitor className="h-4 w-4 text-sky-600 dark:text-sky-300" />;
}

/** Floating Liquid Glass navigation: top pill dock on desktop, iOS-style bottom glass dock + theme orb on mobile. */
export function Navbar({ ready = true, theme, onToggleTheme }: NavbarProps) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoveredTheme, setHoveredTheme] = useState(false);
  const [activeNav, setActiveNav] = useState<string | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.4;
      let current: string | null = null;

      for (const section of TRACKED_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = section.nav;
        }
      }

      setActiveNav(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentPill = hoveredNav ?? activeNav;

  return (
    <>
      {/* Desktop Top Floating Dock (md+) */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, delay: ready ? 0.1 : 0 }}
        className="pointer-events-none fixed inset-x-0 top-5 z-50 hidden justify-center px-4 md:flex"
      >
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="liquid-glass-pill pointer-events-auto group relative flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium text-slate-800 dark:text-white/90"
        >
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
            <span className="absolute inset-y-0 left-0 w-16 -translate-x-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420px] dark:via-white/20" />
          </span>

          {NAV_ITEMS.map((item) => {
            const isHighlighted = currentPill === item.href;
            return (
              <motion.button
                key={item.href}
                type="button"
                onClick={() => scrollToSection(item.href)}
                onMouseEnter={() => setHoveredNav(item.href)}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 transition-colors duration-200 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:hover:text-white ${
                  isHighlighted ? 'text-slate-950 dark:text-white' : ''
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-gloss-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-slate-900/10 bg-gradient-to-b from-white/95 to-white/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_4px_14px_rgba(14,165,233,0.16)] dark:border-white/25 dark:from-white/25 dark:to-white/10 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_4px_16px_rgba(56,189,248,0.22)]"
                  />
                )}
                {item.label}
              </motion.button>
            );
          })}

          <span className="mx-1 h-4 w-px bg-slate-900/10 dark:bg-white/15" />

          <div
            className="relative"
            onMouseEnter={() => setHoveredTheme(true)}
            onMouseLeave={() => setHoveredTheme(false)}
          >
            <motion.button
              type="button"
              onClick={onToggleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label={THEME_LABELS[theme]}
              className="relative z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-900/10 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white"
            >
              <motion.span
                key={theme}
                initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                <ThemeIcon theme={theme} />
              </motion.span>
            </motion.button>

            <AnimatePresence>
              {hoveredTheme && (
                <motion.span
                  initial={{ opacity: 0, y: 6, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.92 }}
                  transition={{ duration: 0.16 }}
                  className="liquid-glass-pill pointer-events-none absolute top-12 right-0 z-30 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 shadow-lg dark:text-white"
                >
                  {THEME_LABELS[theme]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </motion.header>

      {/* Mobile iOS 26-style Bottom Liquid Glass Dock + Detached Theme Orb (< md) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, delay: ready ? 0.1 : 0 }}
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex items-center justify-center gap-2.5 px-3 md:hidden"
      >
        <nav
          aria-label="Mobile"
          className="liquid-glass-pill pointer-events-auto flex items-center gap-1 rounded-full px-2 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.href;
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => scrollToSection(item.href)}
                aria-label={item.label}
                className={`relative z-10 flex min-h-[44px] min-w-[50px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-white/70'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-gloss-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-slate-900/10 bg-gradient-to-b from-white/95 to-white/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_4px_12px_rgba(14,165,233,0.16)] dark:border-white/25 dark:from-white/25 dark:to-white/10 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4)]"
                  />
                )}
                <Icon className="h-4 w-4" />
                <span className="text-[10px] leading-none font-medium">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={THEME_LABELS[theme]}
          className="liquid-glass-pill pointer-events-auto flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-800 transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-white"
        >
          <ThemeIcon theme={theme} />
        </button>
      </motion.div>
    </>
  );
}
