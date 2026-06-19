/**
 * Floating navbar. Transparent at the top, condenses into a glass pill on scroll.
 * Floating spacing from edges per ui-ux-pro-max layout rule.
 */
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from './icons';

const LINKS = [
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'For restaurants', href: '#restaurants' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
          scrolled ? 'glass edge-light' : 'bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5" aria-label="Perch home">
          <Logo />
          <span className="font-display text-lg font-bold tracking-tight text-cloud">
            Perch
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-fog transition-colors duration-200 hover:text-cloud"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#waitlist"
          className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cloud px-4 py-2 text-sm font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5"
        >
          Get early access
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      </nav>
    </motion.header>
  );
}

function Logo() {
  return (
    <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-ember to-magenta">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-ink" aria-hidden>
        {/* a perched bird mark */}
        <path
          d="M4 14c3 0 5-1.5 6.5-4C12 7.5 14.5 6 18 6c0 4-2.5 7-6 8m-8 0 .5 3.5M6 21h6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="9" r="0.9" fill="currentColor" />
      </svg>
    </span>
  );
}
