import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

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
        </>
      )}
    </div>
  );
}
