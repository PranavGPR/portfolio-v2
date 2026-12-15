import { useState } from 'react';
import { motion } from 'framer-motion';
import { springTransition } from './SectionHeader';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
];

/** Floating Liquid Glass navigation dock with sliding glossy hover pill. */
export function Navbar() {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...springTransition, delay: 0.1 }}
      className="fixed top-5 left-1/2 z-50 -translate-x-1/2"
    >
      <nav
        aria-label="Primary"
        onMouseLeave={() => setHoveredNav(null)}
        className="liquid-glass-pill group relative flex max-w-[calc(100vw-1.5rem)] items-center gap-0.5 overflow-hidden rounded-full px-1.5 py-1.5 text-xs font-medium text-white/80 sm:gap-1 sm:px-2 sm:text-sm"
      >
        <span className="pointer-events-none absolute inset-y-0 left-0 w-16 -translate-x-24 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[360px]" />

        {NAV_ITEMS.map((item) => (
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
  );
}
