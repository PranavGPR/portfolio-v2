import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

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

/**
 * Fixed Liquid Glass ambient background.
 * Uses pre-feathered radial gradients instead of CSS blur filters for GPU efficiency,
 * and scales down background animations on mobile/touch or reduced-motion devices.
 */
export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setIsMobileOrTouch(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const liteMode = Boolean(prefersReducedMotion || isMobileOrTouch);

  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.14), rgba(99, 102, 241, 0.06) 45%, transparent 75%)`;

  useEffect(() => {
    if (liteMode) return;
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [liteMode, mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Radial-masked dot grid */}
      <div
        className="absolute inset-0 opacity-[0.22] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(100, 116, 139, 0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {liteMode ? (
        /* Lightweight static radial orbs on mobile / low-end devices (zero blur filters) */
        <>
          <div
            className="absolute -top-40 -left-32 h-[480px] w-[480px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(14, 165, 233, 0.24) 0%, rgba(14, 165, 233, 0.06) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, rgba(99, 102, 241, 0.05) 45%, transparent 72%)',
            }}
          />
          <div
            className="absolute -bottom-40 left-1/4 h-[460px] w-[460px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, rgba(34, 211, 238, 0.04) 45%, transparent 72%)',
            }}
          />
        </>
      ) : (
        /* Full desktop ambient animations using GPU-friendly radial gradients */
        <>
          <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />

          <motion.div
            animate={{ x: [0, 90, -50, 0], y: [0, -60, 45, 0], scale: [1, 1.12, 0.94, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-48 -left-40 h-[720px] w-[720px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(14, 165, 233, 0.26) 0%, rgba(14, 165, 233, 0.08) 42%, transparent 70%)',
            }}
          />
          <motion.div
            animate={{ x: [0, -85, 55, 0], y: [0, 70, -45, 0], scale: [1, 0.92, 1.12, 1] }}
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/5 -right-48 h-[760px] w-[760px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(99, 102, 241, 0.07) 42%, transparent 70%)',
            }}
          />
          <motion.div
            animate={{ x: [0, 70, -65, 0], y: [0, -55, 60, 0], scale: [1, 1.1, 0.92, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-48 left-1/4 h-[680px] w-[680px] rounded-full will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(34, 211, 238, 0.2) 0%, rgba(34, 211, 238, 0.05) 42%, transparent 70%)',
            }}
          />

          {/* Floating ambient light motes */}
          {AMBIENT_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
              animate={{ y: [0, -24, 0], opacity: [0.15, 0.75, 0.15], scale: [1, 1.4, 1] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-full bg-sky-200 shadow-[0_0_8px_rgba(125,211,252,0.8)] will-change-transform"
            />
          ))}

          {/* Rotating & Drifting Glass Rings */}
          <motion.div
            animate={{ rotate: [0, 360], x: [0, 40, -30, 0], y: [0, -35, 25, 0] }}
            transition={{
              rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
              x: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute top-[14%] right-[10%] h-64 w-64 rounded-full border border-sky-300/15 will-change-transform"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-300/60 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
          </motion.div>

          <motion.div
            animate={{ rotate: [360, 0], x: [0, -45, 35, 0], y: [0, 30, -35, 0] }}
            transition={{
              rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
              x: { duration: 21, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 19, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="absolute bottom-[16%] left-[8%] h-80 w-80 rounded-full border border-indigo-300/15 will-change-transform"
          >
            <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-indigo-300/60 shadow-[0_0_10px_rgba(165,180,252,0.9)]" />
          </motion.div>

          {/* Floating Translucent Glass Squircles (no expensive nested backdrop-blur) */}
          <motion.div
            animate={{ rotate: [12, 34, 12], y: [0, -36, 0], x: [0, 22, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[30%] left-[6%] h-24 w-24 rounded-3xl border border-white/10 bg-white/[0.025] will-change-transform"
          />
          <motion.div
            animate={{ rotate: [-15, -40, -15], y: [0, 42, 0], x: [0, -28, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[58%] right-[9%] h-28 w-28 rounded-[2rem] border border-cyan-300/15 bg-cyan-400/[0.03] will-change-transform"
          />

          {/* Sweeping Diagonal Light Beams */}
          <motion.div
            animate={{ x: ['-25%', '120%'], opacity: [0, 0.3, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
            className="absolute top-0 h-[140vh] w-48 -rotate-12 bg-gradient-to-r from-transparent via-sky-300/10 to-transparent will-change-transform"
          />
        </>
      )}
    </div>
  );
}
