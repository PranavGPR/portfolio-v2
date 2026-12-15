import { useEffect } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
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

/** Fixed animated Liquid Glass ambient background with orbs, rings, and cursor spotlight. */
export function AmbientBackground() {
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
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Radial-masked dot grid */}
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
      <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />

      {/* Drifting Liquid Orbs */}
      <motion.div
        animate={{ x: [0, 90, -50, 0], y: [0, -60, 45, 0], scale: [1, 1.15, 0.92, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 -left-28 h-[560px] w-[560px] rounded-full bg-sky-500/25 blur-[130px]"
      />
      <motion.div
        animate={{ x: [0, -85, 55, 0], y: [0, 70, -45, 0], scale: [1, 0.9, 1.14, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-36 h-[600px] w-[600px] rounded-full bg-indigo-500/25 blur-[140px]"
      />
      <motion.div
        animate={{ x: [0, 70, -65, 0], y: [0, -55, 60, 0], scale: [1, 1.12, 0.9, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-36 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-[130px]"
      />
      <motion.div
        animate={{ x: [0, -60, 60, 0], y: [0, 40, -50, 0], scale: [1, 1.08, 0.94, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/15 blur-[135px]"
      />

      {/* Floating ambient light motes */}
      {AMBIENT_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -24, 0], opacity: [0.15, 0.75, 0.15], scale: [1, 1.4, 1] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute rounded-full bg-sky-200 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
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
        className="absolute top-[14%] right-[10%] h-64 w-64 rounded-full border border-sky-300/15 shadow-[inset_0_0_40px_rgba(56,189,248,0.06)]"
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
        className="absolute bottom-[16%] left-[8%] h-80 w-80 rounded-full border border-indigo-300/15 shadow-[inset_0_0_50px_rgba(129,140,248,0.05)]"
      >
        <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-indigo-300/60 shadow-[0_0_10px_rgba(165,180,252,0.9)]" />
      </motion.div>

      {/* Floating Translucent Glass Squircles */}
      <motion.div
        animate={{ rotate: [12, 34, 12], y: [0, -36, 0], x: [0, 22, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] left-[6%] h-24 w-24 rounded-3xl border border-white/10 bg-white/[0.025] backdrop-blur-sm"
      />
      <motion.div
        animate={{ rotate: [-15, -40, -15], y: [0, 42, 0], x: [0, -28, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[58%] right-[9%] h-28 w-28 rounded-[2rem] border border-cyan-300/15 bg-cyan-400/[0.03] backdrop-blur-sm"
      />
      <motion.div
        animate={{ rotate: [0, 45, 0], y: [0, -28, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[78%] left-[44%] h-16 w-16 rounded-2xl border border-white/10 bg-white/[0.02]"
      />

      {/* Sweeping Diagonal Light Beams */}
      <motion.div
        animate={{ x: ['-25%', '120%'], opacity: [0, 0.35, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
        className="absolute top-0 h-[140vh] w-44 -rotate-12 bg-gradient-to-r from-transparent via-sky-300/10 to-transparent blur-2xl"
      />
      <motion.div
        animate={{ x: ['120%', '-25%'], opacity: [0, 0.28, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 4, repeatDelay: 4 }}
        className="absolute top-0 h-[140vh] w-36 rotate-12 bg-gradient-to-r from-transparent via-indigo-300/10 to-transparent blur-2xl"
      />
    </div>
  );
}
