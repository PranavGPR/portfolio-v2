import type { ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  interactive?: boolean;
  spotlight?: boolean;
  spotlightRadius?: number;
  className?: string;
}

/**
 * Shared Apple Liquid Glass card container with optional hover lift and cursor-tracking sky spotlight.
 */
export function GlassCard({
  children,
  interactive = false,
  spotlight = false,
  spotlightRadius = 260,
  className = '',
}: GlassCardProps) {
  const mouseX = useMotionValue(-spotlightRadius);
  const mouseY = useMotionValue(-spotlightRadius);
  const spotlightBg = useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.15), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlight) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    if (!spotlight) return;
    mouseX.set(-spotlightRadius);
    mouseY.set(-spotlightRadius);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`liquid-glass ${interactive ? 'liquid-glass-interactive' : ''} ${
        spotlight ? 'group relative overflow-hidden' : ''
      } ${className}`}
    >
      {spotlight && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        />
      )}
      {children}
    </div>
  );
}
