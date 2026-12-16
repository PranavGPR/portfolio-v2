import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../App';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const TRACKED_SECTIONS = [
  { id: 'hero', nav: '' },
  { id: 'about', nav: '#about' },
  { id: 'experience', nav: '#experience' },
  { id: 'expertise', nav: '#expertise' },
  { id: 'education', nav: '' },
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

/** Floating Liquid Glass navigation dock with scroll-synced active pill & 3-way theme toggle. */
export function Navbar({ ready = true, theme, onToggleTheme }: NavbarProps) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [hoveredTheme, setHoveredTheme] = useState(false);
  const [themeTipVisible, setThemeTipVisible] = useState(false);
  const themeTipTimerRef = useRef<number | null>(null);
  const [activeNav, setActiveNav] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (themeTipTimerRef.current) window.clearTimeout(themeTipTimerRef.current);
    };
  }, []);

  const handleThemeClick = () => {
    onToggleTheme();
    setThemeTipVisible(true);
    if (themeTipTimerRef.current) window.clearTimeout(themeTipTimerRef.current);
    themeTipTimerRef.current = window.setTimeout(() => {
      setThemeTipVisible(false);
    }, 1500);
  };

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
          current = section.nav || null;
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

  const currentPill = hoveredNav ?? activeNav;

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={ready ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.45, delay: ready ? 0.1 : 0 }}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-2 sm:top-5"
    >
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHoveredNav(null)}
        className="liquid-glass-pill pointer-events-auto group relative flex max-w-full items-center gap-0 rounded-full bg-white/80 px-1.5 py-1 text-[11px] font-medium text-slate-800 dark:bg-[#0b111e]/80 dark:text-white/90 sm:gap-1 sm:px-2 sm:py-1.5 sm:text-sm"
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
              onClick={() => {
                const id = item.href.slice(1);
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
              }}
              onMouseEnter={() => setHoveredNav(item.href)}
              whileTap={{ scale: 0.95 }}
              className={`relative z-10 cursor-pointer rounded-full px-1.5 py-2.5 transition-colors duration-200 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:hover:text-white dark:focus-visible:ring-sky-300/85 sm:px-3 sm:py-2 ${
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

        <span className="mx-0.5 h-4 w-px shrink-0 bg-slate-900/10 dark:bg-white/15" />

        <div
          className="relative shrink-0"
          onMouseEnter={() => setHoveredTheme(true)}
          onMouseLeave={() => setHoveredTheme(false)}
          onFocus={() => setHoveredTheme(true)}
          onBlur={() => setHoveredTheme(false)}
        >
          <motion.button
            type="button"
            onClick={handleThemeClick}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label={THEME_LABELS[theme]}
            title={THEME_LABELS[theme]}
            className="relative z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-900/10 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85 sm:h-9 sm:w-9"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-sky-300" />
              ) : theme === 'light' ? (
                <Sun className="h-4 w-4 text-amber-500" />
              ) : (
                <Monitor className="h-4 w-4 text-sky-600 dark:text-sky-300" />
              )}
            </motion.span>
          </motion.button>

          <AnimatePresence>
            {(hoveredTheme || themeTipVisible) && (
              <motion.span
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.92 }}
                transition={{ duration: 0.16 }}
                className="liquid-glass-pill pointer-events-none absolute top-11 right-0 z-30 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 shadow-lg dark:text-white"
              >
                {THEME_LABELS[theme]}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </motion.header>
  );
}
