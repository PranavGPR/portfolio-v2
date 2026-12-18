import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolio';

interface SocialLinksProps {
  variant?: 'hero' | 'footer';
  emailAction?: 'copy' | 'contact';
  showEmail?: boolean;
}

/** Reusable social icon buttons with Liquid Glass hover labels and optional copy-email or contact-jump action. */
export function SocialLinks({
  variant = 'hero',
  emailAction = 'copy',
  showEmail = true,
}: SocialLinksProps) {
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const isHero = variant === 'hero';
  const isContactJump = emailAction === 'contact';
  const btnClass = isHero
    ? 'flex h-11 w-11 items-center justify-center rounded-full border border-slate-900/10 bg-white/70 text-slate-700 shadow-sm transition hover:border-slate-900/25 hover:bg-white hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:shadow-none dark:hover:border-white/30 dark:hover:bg-white/15 dark:hover:text-white dark:focus-visible:ring-sky-300/85'
    : 'flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-900/10 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-sky-300/85';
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

  const handleContactJump = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    window.setTimeout(
      () => {
        document.getElementById('contact-name')?.focus({ preventScroll: true });
      },
      reduced ? 0 : 500
    );
  };

  const allLinks = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon className={iconClass} /> },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon className={iconClass} /> },
    { href: profile.twitter, label: 'X (Twitter)', icon: <FaXTwitter className={iconClass} /> },
    { href: profile.instagram, label: 'Instagram', icon: <FaInstagram className={iconClass} /> },
  ];
  const links = isHero ? allLinks.slice(0, 2) : allLinks;

  return (
    <div
      className={`flex items-center ${
        isHero ? 'flex-wrap gap-2' : 'flex-nowrap gap-1 sm:gap-1.5'
      }`}
    >
      {links.map((item) => (
        <div
          key={item.label}
          className="relative"
          onMouseEnter={() => setHovered(item.label)}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(item.label)}
          onBlur={() => setHovered(null)}
        >
          <motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className={btnClass}
          >
            {item.icon}
          </motion.a>

          <AnimatePresence>
            {hovered === item.label && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.92 }}
                transition={{ duration: 0.16 }}
                className="liquid-glass-pill pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-900 shadow-lg dark:text-white"
              >
                {item.label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      ))}

      {showEmail && (
        <div
          className="relative"
          onMouseEnter={() => setHovered('Email')}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered('Email')}
          onBlur={() => setHovered(null)}
        >
          {!isContactJump && (
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          )}
          <motion.button
            type="button"
            onClick={isContactJump ? handleContactJump : handleCopyEmail}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isContactJump ? 'Contact Me — jump to contact form' : 'Copy Email Address'}
            className={`${btnClass} cursor-pointer`}
          >
            {copied && !isContactJump ? (
              <Check className={`${iconClass} text-emerald-500 dark:text-emerald-400`} />
            ) : (
              <Mail className={iconClass} />
            )}
          </motion.button>

          <AnimatePresence>
            {((copied && !isContactJump) || hovered === 'Email') && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.92 }}
                transition={{ duration: 0.16 }}
                className={`liquid-glass-pill pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shadow-lg ${
                  copied && !isContactJump
                    ? 'border-emerald-500/40 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-200'
                    : 'text-slate-900 dark:text-white'
                }`}
              >
                {isContactJump ? 'Contact Me' : copied ? 'Email copied!' : 'Email'}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
