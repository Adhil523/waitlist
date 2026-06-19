/**
 * Closing CTA — early-access capture on an aurora panel.
 * Client-side only demo (no backend): validates, shows loading + success states.
 * Honors form-label, loading-button, error-feedback rules from ui-ux-pro-max.
 */
import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Reveal } from '../lib/motion';
import { ArrowRightIcon, CheckIcon } from './icons';

type Status = 'idle' | 'loading' | 'done' | 'error';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    // Demo only — simulate a request. Wire to a real endpoint later.
    setTimeout(() => setStatus('done'), 1100);
  };

  return (
    <section id="waitlist" className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center ring-1 ring-white/10 sm:px-16 sm:py-20">
          {/* aurora panel */}
          <div className="absolute inset-0 -z-10" aria-hidden>
            <div
              className="absolute -left-1/4 top-0 h-[120%] w-[70%] opacity-70 blur-3xl animate-[aurora_24s_ease-in-out_infinite]"
              style={{ background: 'radial-gradient(circle, var(--color-ember), transparent 60%)' }}
            />
            <div
              className="absolute -right-1/4 bottom-0 h-[120%] w-[70%] opacity-60 blur-3xl animate-[aurora_30s_ease-in-out_infinite]"
              style={{ background: 'radial-gradient(circle, var(--color-magenta), transparent 60%)' }}
            />
            <div className="grain absolute inset-0 opacity-60" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cloud/70">
            / Early access
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold sm:text-5xl">
            Give your guests their evening back.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-cloud/80">
            We’re onboarding a first wave of restaurants. Leave your email and we’ll
            reach out when Perch opens in your city.
          </p>

          <div className="mx-auto mt-9 max-w-md">
            <AnimatePresence mode="wait">
              {status === 'done' ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass flex items-center justify-center gap-3 rounded-2xl px-5 py-4 text-cloud"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-mint/20 text-mint">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="font-medium">
                    You’re on the list. We’ll be in touch soon.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={onSubmit}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <div className="flex-1 text-left">
                    <label htmlFor="cta-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="cta-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@restaurant.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      aria-invalid={status === 'error'}
                      aria-describedby={status === 'error' ? 'cta-email-error' : undefined}
                      className={`w-full rounded-full bg-ink/60 px-5 py-3.5 text-[15px] text-cloud placeholder:text-haze outline-none ring-1 transition-shadow duration-200 focus:ring-2 ${
                        status === 'error'
                          ? 'ring-coral focus:ring-coral'
                          : 'ring-white/15 focus:ring-ember'
                      }`}
                    />
                    {status === 'error' && (
                      <p id="cta-email-error" className="mt-1.5 pl-4 text-xs text-coral">
                        Please enter a valid email address.
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-cloud px-6 py-3.5 text-sm font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <>
                        <Spinner /> Joining…
                      </>
                    ) : (
                      <>
                        Request access
                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
            <p className="mt-4 text-xs text-cloud/55">
              No spam. Just a heads-up when we’re live near you.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
