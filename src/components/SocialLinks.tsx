import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolio';

interface SocialLinksProps {
  variant?: 'hero' | 'footer';
}

/** Reusable social icon buttons with one-click copy-email feedback. */
export function SocialLinks({ variant = 'hero' }: SocialLinksProps) {
  const [copied, setCopied] = useState(false);

  const isHero = variant === 'hero';
  const btnClass = isHero
    ? 'flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white'
    : 'flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white';
  const iconClass = isHero ? 'h-5 w-5' : 'h-[18px] w-[18px]';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
        className={btnClass}
      >
        <GithubIcon className={iconClass} />
      </motion.a>

      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        className={btnClass}
      >
        <LinkedinIcon className={iconClass} />
      </motion.a>

      <div className="relative">
        <motion.button
          type="button"
          onClick={handleCopyEmail}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Copy Email Address"
          title={`Copy ${profile.email}`}
          className={`${btnClass} cursor-pointer`}
        >
          {copied ? (
            <Check className={`${iconClass} text-emerald-400`} />
          ) : (
            <Mail className={iconClass} />
          )}
        </motion.button>

        <AnimatePresence>
          {copied && (
            <motion.span
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="liquid-glass-pill pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border-emerald-400/30 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-emerald-200 shadow-lg"
            >
              Email copied!
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
