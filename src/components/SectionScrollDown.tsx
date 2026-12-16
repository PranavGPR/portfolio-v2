import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/** Consistent Liquid Glass down-arrow button to scroll to the next section. */
export function SectionScrollDown({ href, label }: { href: string; label: string }) {
  return (
    <motion.a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        const id = href.replace(/^#/, '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }}
      aria-label={label}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      animate={{ y: [0, 6, 0] }}
      transition={{
        opacity: { duration: 0.4 },
        y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
      }}
      className="liquid-glass-pill mx-auto mt-10 flex h-11 w-11 items-center justify-center rounded-full border-sky-300/35 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.25)] transition hover:border-sky-300/70 hover:text-white hover:shadow-[0_0_26px_rgba(56,189,248,0.5)]"
    >
      <ChevronDown className="h-5 w-5" />
    </motion.a>
  );
}
