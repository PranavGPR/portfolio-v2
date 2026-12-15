import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { profile } from '../data/portfolio';

interface SocialLinksProps {
  variant?: 'hero' | 'footer';
}

/** Reusable social icon buttons (GitHub, LinkedIn, Email). */
export function SocialLinks({ variant = 'hero' }: SocialLinksProps) {
  const isHero = variant === 'hero';
  const btnClass = isHero
    ? 'flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-white/30 hover:bg-white/15 hover:text-white'
    : 'flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white';
  const iconClass = isHero ? 'h-5 w-5' : 'h-[18px] w-[18px]';

  const items = [
    { href: profile.github, label: 'GitHub', external: true, icon: <GithubIcon className={iconClass} /> },
    { href: profile.linkedin, label: 'LinkedIn', external: true, icon: <LinkedinIcon className={iconClass} /> },
    { href: `mailto:${profile.email}`, label: 'Email', external: false, icon: <Mail className={iconClass} /> },
  ];

  return (
    <div className="flex items-center gap-2.5">
      {items.map((item) => (
        <motion.a
          key={item.label}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          aria-label={item.label}
          title={item.label}
          className={btnClass}
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}
