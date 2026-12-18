import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { springTransition } from '../SectionHeader';

export type GlassButtonVariant = 'spotlight' | 'primary' | 'secondary' | 'subtle' | 'icon';
export type GlassButtonSize = 'sm' | 'md';
export type GlassButtonShape = 'squircle' | 'circle';

interface BaseProps {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  shape?: GlassButtonShape;
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
  title?: string;
}

interface AnchorButtonProps extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseProps {
  href?: never;
  target?: never;
  rel?: never;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export type GlassButtonProps = AnchorButtonProps | NativeButtonProps;

const FOCUS_RING =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:focus-visible:ring-sky-300/85';

const VARIANT_CLASSES: Record<Exclude<GlassButtonVariant, 'spotlight'>, string> = {
  primary:
    'liquid-glass-pill border-sky-500/40 text-slate-900 shadow-[0_0_20px_rgba(14,165,233,0.18)] hover:border-sky-500/70 hover:bg-white dark:border-sky-300/35 dark:text-white dark:shadow-[0_0_20px_rgba(56,189,248,0.2)] dark:hover:border-sky-300/70 dark:hover:bg-white/20',
  secondary:
    'liquid-glass-pill text-slate-800 hover:text-slate-950 dark:text-white/90 dark:hover:text-white',
  subtle:
    'border border-slate-900/15 bg-white/70 text-slate-700 hover:border-slate-900/30 hover:bg-white hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-white/85 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white',
  icon:
    'border border-slate-900/10 bg-white/65 text-slate-700 hover:border-slate-900/25 hover:bg-white hover:text-slate-950 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white',
};

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
};

/**
 * Unified button/link primitive for the entire portfolio.
 * Enforces consistent squircle/circle geometry, 44x44px minimum touch targets,
 * Liquid Glass surfaces, spring hover feedback, and accessible focus rings.
 */
export function GlassButton(props: GlassButtonProps) {
  const {
    variant = 'secondary',
    size = 'md',
    shape = 'squircle',
    className = '',
    children,
    'aria-label': ariaLabel,
    title,
  } = props;

  if (variant === 'spotlight') {
    const inner = (
      <>
        <span className="pointer-events-none absolute inset-[-150%] motion-safe:animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0_240deg,#0284c7_280deg,#bae6fd_320deg,#6366f1_360deg)] opacity-75 transition-opacity duration-300 group-hover:opacity-100 dark:bg-[conic-gradient(from_0deg,transparent_0_240deg,#38bdf8_280deg,#e0f2fe_320deg,#818cf8_360deg)]" />
        <span className="relative flex items-center gap-2.5 overflow-hidden rounded-[14.5px] bg-white/85 px-5 py-2.5 text-sm font-medium text-slate-900 backdrop-blur-xl transition-colors duration-300 group-hover:bg-white dark:bg-[#0b111e]/90 dark:text-white dark:group-hover:bg-[#0f192c]/90">
          <span className="pointer-events-none absolute inset-y-0 left-0 w-10 -translate-x-16 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-40 dark:via-white/30" />
          {children}
        </span>
      </>
    );

    const spotlightClass = `group relative inline-flex min-h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl p-[1.5px] shadow-[0_0_24px_rgba(14,165,233,0.18)] hover:shadow-[0_0_32px_rgba(14,165,233,0.35)] dark:shadow-[0_0_24px_rgba(56,189,248,0.22)] dark:hover:shadow-[0_0_32px_rgba(56,189,248,0.45)] ${FOCUS_RING} ${className}`;

    if (props.href !== undefined) {
      return (
        <motion.a
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={springTransition}
          href={props.href}
          target={props.target}
          rel={props.rel}
          aria-label={ariaLabel}
          title={title}
          className={spotlightClass}
        >
          {inner}
        </motion.a>
      );
    }

    return (
      <motion.button
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={springTransition}
        type={props.type ?? 'button'}
        disabled={props.disabled}
        onClick={props.onClick}
        aria-label={ariaLabel}
        title={title}
        className={spotlightClass}
      >
        {inner}
      </motion.button>
    );
  }

  const radiusClass =
    variant === 'icon'
      ? shape === 'circle'
        ? 'rounded-full h-11 w-11 p-0'
        : 'rounded-xl h-11 w-11 p-0'
      : shape === 'circle'
        ? `rounded-full ${SIZE_CLASSES[size]}`
        : `rounded-xl ${SIZE_CLASSES[size]}`;

  const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${radiusClass} ${FOCUS_RING} ${className}`;

  if (props.href !== undefined) {
    return (
      <motion.a
        whileHover={variant === 'icon' ? { scale: 1.08 } : { scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.95 }}
        transition={springTransition}
        href={props.href}
        target={props.target}
        rel={props.rel}
        aria-label={ariaLabel}
        title={title}
        className={classes}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={variant === 'icon' ? { scale: 1.08 } : { scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.95 }}
      transition={springTransition}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      title={title}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
