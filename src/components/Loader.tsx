import { motion, useReducedMotion } from 'framer-motion';

const pathVariants = {
  hidden: {
    pathLength: 0,
    fillOpacity: 0,
    strokeOpacity: 0.1,
  },
  visible: {
    pathLength: 1,
    fillOpacity: 1,
    strokeOpacity: 0.85,
    transition: {
      pathLength: { duration: 1.35, ease: 'easeInOut' as const },
      fillOpacity: { duration: 0.55, delay: 1.15, ease: 'easeOut' as const },
      strokeOpacity: { duration: 0.9, ease: 'easeIn' as const },
    },
  },
};

const MONOGRAM_PATHS = [
  'M19.04 109.714C19.3285 108.6 23.5114 97.3188 28.1271 84.7842C34.6179 67.5143 37.3585 61.8041 39.5221 60.9685C41.3972 60.2721 42.6953 60.5507 42.9838 61.5256C43.1281 62.3612 40.3875 70.7176 36.9257 80.1882C32.3101 92.4442 28.7041 99.2686 24.3769 104.561C21.0593 108.6 18.6073 110.828 19.04 109.714Z',
  'M18.1742 72.8077L19.0397 51.9168L14.1355 45.6495C11.395 42.1677 7.35624 37.0146 5.19264 34.2291L1.15392 28.9367L7.78896 29.7724C11.395 30.3295 14.424 30.3295 14.424 29.9116C14.424 29.4938 11.2507 25.4549 7.212 20.9982C3.31752 16.5414 0 12.5025 0 12.0847C0 11.1098 17.0203 13.1989 28.5595 15.8451C53.3688 21.2767 62.8887 30.3295 57.696 43.4211C55.9651 48.0171 48.8974 52.0561 39.3775 54.1451L32.0213 55.8164L26.5402 70.5794C17.0203 96.4841 17.1646 96.4841 18.1742 72.8077ZM42.6951 44.8139C52.0707 40.4964 50.3398 33.3935 38.5121 28.2404C34.3291 26.5691 29.1365 24.6193 26.9729 24.2015C22.3572 23.2265 22.3572 22.948 28.848 32.4186C35.3388 41.7499 35.1946 41.6106 31.1559 40.6357C26.8286 39.6608 26.3959 40.9142 29.8577 44.5353C32.7425 47.5993 36.3485 47.7386 42.6951 44.8139Z',
  'M62.8887 26.9835C61.7347 22.3875 54.09 16.9558 44.2817 13.6133C36.06 10.8278 13.9913 6.6496 7.35623 6.6496H3.60599L7.35623 3.0285C11.1065 -0.592594 11.2507 -0.592594 22.5014 1.07868C50.9167 5.1176 66.7831 11.942 69.8122 21.4125C70.3891 23.3624 69.6679 25.1729 67.2159 27.4013L63.7541 30.4653L62.8887 26.9835Z',
];

export default function Loader({ onDismiss }: { onDismiss?: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const isDark =
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('dark');

  const strokeColor = isDark
    ? 'rgba(186, 230, 253, 0.9)'
    : 'rgba(2, 132, 199, 0.9)';

  return (
    <motion.div
      key="loader"
      role="button"
      tabIndex={0}
      aria-label="Skip intro animation"
      onClick={onDismiss}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onDismiss?.();
        }
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#eef3fa] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:bg-[#06070a]"
    >
      {/* Full-viewport expanding light bloom emerging from the monogram */}
      <motion.div
        initial={{ scale: 0.04, opacity: 0 }}
        animate={{
          scale: [0.04, 0.55, 1.65],
          opacity: [0, 0.9, 0.55],
        }}
        transition={{
          duration: 2.3,
          times: [0, 0.55, 1],
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute h-[130vmax] w-[130vmax] rounded-full will-change-transform"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(125,211,252,0.42) 0%, rgba(56,189,248,0.22) 35%, rgba(99,102,241,0.12) 65%, transparent 90%)'
            : 'radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(14,165,233,0.16) 35%, rgba(99,102,241,0.08) 65%, transparent 90%)',
        }}
      />

      {/* Secondary indigo-cyan aura flooding the screen */}
      <motion.div
        initial={{ scale: 0.06, opacity: 0 }}
        animate={{
          scale: [0.06, 0.7, 1.85],
          opacity: [0, 0.55, 0.3],
        }}
        transition={{
          duration: 2.3,
          delay: 0.15,
          times: [0, 0.55, 1],
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute h-[140vmax] w-[140vmax] rounded-full will-change-transform"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(99,102,241,0.28) 0%, rgba(56,189,248,0.14) 45%, transparent 85%)'
            : 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(14,165,233,0.1) 45%, transparent 85%)',
        }}
      />

      {/* Monogram */}
      <motion.svg
        width="140"
        height="220"
        viewBox="0 0 70 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ scale: 0.94, opacity: 0.25 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 drop-shadow-[0_0_24px_rgba(14,165,233,0.35)] dark:drop-shadow-[0_0_28px_rgba(125,211,252,0.45)]"
      >
        <defs>
          <motion.linearGradient
            id="liquidGlassFill"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x1: ['-20%', '40%', '-20%'],
                    x2: ['80%', '140%', '80%'],
                  }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {isDark ? (
              <>
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.55)" />
                <stop offset="40%" stopColor="rgba(125, 211, 252, 0.42)" />
                <stop offset="55%" stopColor="rgba(224, 242, 254, 0.78)" />
                <stop offset="100%" stopColor="rgba(56, 189, 248, 0.3)" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="rgba(14, 165, 233, 0.55)" />
                <stop offset="40%" stopColor="rgba(2, 132, 199, 0.75)" />
                <stop offset="55%" stopColor="rgba(56, 189, 248, 0.85)" />
                <stop offset="100%" stopColor="rgba(79, 70, 229, 0.6)" />
              </>
            )}
          </motion.linearGradient>
        </defs>

        {MONOGRAM_PATHS.map((d, idx) => (
          <motion.path
            key={idx}
            variants={pathVariants}
            initial="hidden"
            animate="visible"
            stroke={strokeColor}
            strokeWidth={1.6}
            fill="url(#liquidGlassFill)"
            d={d}
          />
        ))}
      </motion.svg>

      <span className="relative z-10 mt-6 text-xs font-medium tracking-wide text-slate-600 dark:text-sky-200/70">
        Click or press Esc to skip
      </span>
    </motion.div>
  );
}
