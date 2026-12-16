import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, type MotionValue } from 'framer-motion';
import type { ExperienceItem } from '../data/portfolio';
import { ZohoLogo } from './Icons';
import { springTransition } from './SectionHeader';

interface TimelineItemProps {
  item: ExperienceItem;
  idx: number;
  total: number;
  progress: MotionValue<number>;
  timelineRef: React.RefObject<HTMLDivElement | null>;
}

/** Alternating timeline row whose dot and card reveal when the scroll bar reaches it. */
export function TimelineItem({
  item,
  idx,
  total,
  progress,
  timelineRef,
}: TimelineItemProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [threshold, setThreshold] = useState(
    idx === 0 ? 0.02 : (idx / Math.max(total - 1, 1)) * 0.8
  );
  const [reached, setReached] = useState(false);

  useEffect(() => {
    const updateThreshold = () => {
      if (!rowRef.current || !timelineRef.current) return;
      const height = timelineRef.current.offsetHeight;
      if (height > 0) {
        setThreshold(Math.max(0.01, rowRef.current.offsetTop / height));
      }
    };
    updateThreshold();
    window.addEventListener('resize', updateThreshold);
    return () => window.removeEventListener('resize', updateThreshold);
  }, [timelineRef]);

  useMotionValueEvent(progress, 'change', (latest) => {
    if (!reached && latest >= threshold) {
      setReached(true);
    }
  });

  const isLeft = idx % 2 === 0;

  return (
    <div ref={rowRef} className="relative grid gap-8 md:grid-cols-2">
      <motion.span
        animate={
          reached
            ? {
                scale: 1.15,
                backgroundColor: 'rgb(56, 189, 248)',
                boxShadow: '0 0 16px rgba(56, 189, 248, 0.95)',
              }
            : {
                scale: 0.9,
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 0 0px rgba(56, 189, 248, 0)',
              }
        }
        transition={{ duration: 0.35 }}
        className="absolute top-0 left-0 z-10 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-[#eef3fa] dark:ring-[#06070a] md:left-1/2"
      />

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -20 : 20, y: 12 }}
        animate={
          reached
            ? { opacity: 1, x: 0, y: 0 }
            : { opacity: 0, x: isLeft ? -20 : 20, y: 12 }
        }
        transition={springTransition}
        className={`pl-8 will-change-transform ${
          isLeft ? 'md:pl-0 md:pr-14 md:text-right' : 'md:col-start-2 md:pl-14'
        }`}
      >
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="liquid-glass liquid-glass-interactive block rounded-3xl p-6"
        >
          <div
            className={`flex items-center justify-between gap-3 ${
              isLeft ? 'md:flex-row-reverse' : ''
            }`}
          >
            <span className="text-sm font-medium text-sky-600 dark:text-sky-300">
              {item.period}
            </span>
            {item.company.includes('Zoho') && (
              <ZohoLogo className="h-7 w-auto shrink-0" />
            )}
          </div>
          <h3 className="mt-1.5 text-xl font-semibold tracking-normal text-slate-900 dark:text-white">
            {item.designation}
          </h3>
          <p className="text-sm text-slate-500 dark:text-white/60">
            {item.company}
            {item.location ? ` · ${item.location}` : ''}
          </p>
          {item.description && (
            <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-white/65">
              {item.description}
            </p>
          )}
          {item.skills && item.skills.length > 0 && (
            <div
              className={`mt-4 flex flex-wrap gap-2 ${
                isLeft ? 'md:justify-end' : ''
              }`}
            >
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-900/10 bg-slate-900/[0.04] px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-white/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </a>
      </motion.div>
    </div>
  );
}
