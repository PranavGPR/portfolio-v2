import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { GlassButton } from './ui/GlassButton';

/** Consistent Liquid Glass down-arrow button to scroll to the next section without changing the URL. */
export function SectionScrollDown({ href, label }: { href: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      animate={{ y: [0, 6, 0] }}
      transition={{
        opacity: { duration: 0.4 },
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="mx-auto mt-10"
    >
      <GlassButton
        variant="icon"
        shape="circle"
        onClick={() => {
          const id = href.replace(/^#/, '');
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }}
        aria-label={label}
        className="liquid-glass-pill border-sky-500/35 text-sky-600 shadow-[0_0_20px_rgba(14,165,233,0.18)] hover:border-sky-500/70 hover:text-sky-700 hover:shadow-[0_0_26px_rgba(14,165,233,0.35)] dark:border-sky-300/35 dark:text-sky-200 dark:shadow-[0_0_20px_rgba(56,189,248,0.25)] dark:hover:border-sky-300/70 dark:hover:text-white dark:hover:shadow-[0_0_26px_rgba(56,189,248,0.5)]"
      >
        <ChevronDown className="h-5 w-5" />
      </GlassButton>
    </motion.div>
  );
}
