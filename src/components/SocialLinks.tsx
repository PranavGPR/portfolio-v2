import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolio';
import { GlassButton } from './ui/GlassButton';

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
  const iconClass = isHero ? 'h-5 w-5' : 'h-[18px] w-[18px]';
  const iconBtnClass = isHero
    ? ''
    : 'border-transparent bg-transparent dark:border-transparent dark:bg-transparent';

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
          <GlassButton
            variant="icon"
            shape="circle"
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className={iconBtnClass}
          >
            {item.icon}
          </GlassButton>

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
          <GlassButton
            variant="icon"
            shape="circle"
            onClick={isContactJump ? handleContactJump : handleCopyEmail}
            aria-label={isContactJump ? 'Contact Me — jump to contact form' : 'Copy Email Address'}
            className={iconBtnClass}
          >
            {copied && !isContactJump ? (
              <Check className={`${iconClass} text-emerald-500 dark:text-emerald-400`} />
            ) : (
              <Mail className={iconClass} />
            )}
          </GlassButton>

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
