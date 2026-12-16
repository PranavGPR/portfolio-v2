import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { springTransition } from './SectionHeader';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
];

const TRACKED_SECTIONS = [
  { id: 'about', nav: '#about' },
  { id: 'experience', nav: '#experience' },
  { id: 'expertise', nav: '#expertise' },
  { id: 'education', nav: '#education' },
  { id: 'projects', nav: '#projects' },
  { id: 'more', nav: '#projects' },
];

interface NavbarProps {
  ready?: boolean;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

/** Floating Liquid Glass navigation dock with scroll-synced active pill & theme toggle. */
export function Navbar({ ready = true, theme, onToggleTheme }: NavbarProps) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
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

  const currentPill = hoveredNav ?? activeNav;

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
      transition={{ ...springTransition, delay: ready ? 0.15 : 0 }}
      className="fixed top-5 left-1/2 z-50 -translate-x-1/2"
    >
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHoveredNav(null)}
        className="liquid-glass-pill group relative flex max-w-[calc(100vw-1rem)] items-center gap-0.5 overflow-hidden rounded-full px-1.5 py-1.5 text-[11px] font-medium text-slate-700 dark:text-white/80 sm:gap-1 sm:px-2 sm:text-sm"
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 w-16 -translate-x-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420px] dark:via-white/20" />

        {NAV_ITEMS.map((item) => {
          const isHighlighted = currentPill === item.href;
          return (
            <motion.button
              key={item.href}
              type="button"
              onClick={() => {
                const id = item.href.slice(1);
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              onMouseEnter={() => setHoveredNav(item.href)}
              whileTap={{ scale: 0.95 }}
              className={`relative z-10 cursor-pointer rounded-full px-2 py-1.5 transition-colors duration-200 hover:text-slate-950 dark:hover:text-white sm:px-3.5 ${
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

        <span className="mx-0.5 h-4 w-px bg-slate-900/10 dark:bg-white/15" />

        <motion.button
          type="button"
          onClick={onToggleTheme}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          className="relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-900/10 hover:text-slate-950 dark:text-white/80 dark:hover:bg-white/15 dark:hover:text-white sm:h-8 sm:w-8"
        >
          <motion.span
            key={theme}
            initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-sky-600" />
            )}
          </motion.span>
        </motion.button>
      </nav>
    </motion.header>
  );
}
