import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { springTransition } from './SectionHeader';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
];

const SECTION_IDS = [
  'hero',
  'about',
  'expertise',
  'experience',
  'education',
  'projects',
  'more',
];

/** Floating Liquid Glass navigation dock with scroll-synced active pill & glossy hover. */
export function Navbar({ ready = true }: { ready?: boolean }) {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const id = visible.target.id;
        if (id === 'hero') {
          setActiveNav(null);
        } else if (id === 'more') {
          setActiveNav('#projects');
        } else {
          setActiveNav(`#${id}`);
        }
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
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
        className="liquid-glass-pill group relative flex max-w-[calc(100vw-1rem)] items-center gap-0.5 overflow-hidden rounded-full px-1.5 py-1.5 text-[11px] font-medium text-white/80 sm:gap-1 sm:px-2 sm:text-sm"
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 w-16 -translate-x-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360px]" />

        {NAV_ITEMS.map((item) => {
          const isHighlighted = currentPill === item.href;
          return (
            <motion.a
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHoveredNav(item.href)}
              whileTap={{ scale: 0.95 }}
              className={`relative z-10 rounded-full px-2 py-1.5 transition-colors duration-200 hover:text-white sm:px-4 ${
                isHighlighted ? 'text-white' : ''
              }`}
            >
              {isHighlighted && (
                <motion.span
                  layoutId="nav-gloss-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full border border-white/25 bg-gradient-to-b from-white/25 to-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_4px_16px_rgba(56,189,248,0.22)]"
                />
              )}
              {item.label}
            </motion.a>
          );
        })}
      </nav>
    </motion.header>
  );
}
