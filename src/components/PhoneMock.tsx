/**
 * Animated phone that loops the core Perch moment:
 * live queue position counts down -> push notification fires -> "table ready".
 * The product's promise, shown rather than told.
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BellIcon, CheckIcon, UsersIcon, ClockIcon } from './icons';

const SEQUENCE = [
  { pos: 4, wait: '~18 min', pct: 28 },
  { pos: 3, wait: '~12 min', pct: 48 },
  { pos: 2, wait: '~7 min', pct: 70 },
  { pos: 1, wait: 'almost up', pct: 88 },
];

export default function PhoneMock() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const ready = step >= SEQUENCE.length;
  const current = ready ? SEQUENCE[SEQUENCE.length - 1] : SEQUENCE[step];

  useEffect(() => {
    if (reduce) {
      setStep(SEQUENCE.length); // show the payoff state, no looping
      return;
    }
    const delay = ready ? 2600 : 1700;
    const t = setTimeout(() => {
      setStep((s) => (s + 1) % (SEQUENCE.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [step, ready, reduce]);

  return (
    <div className="relative mx-auto w-[270px] select-none sm:w-[300px]">
      {/* glow */}
      <div
        className="absolute -inset-10 -z-10 rounded-[3rem] opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 40%, var(--color-ember), transparent 70%)',
        }}
        aria-hidden
      />

      {/* device */}
      <div className="glass edge-light relative rounded-[2.6rem] p-2.5">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-ink-2 ring-1 ring-white/5">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black/80" />

          {/* status bar */}
          <div className="flex items-center justify-between px-6 pb-2 pt-3 text-[11px] font-medium text-fog/80">
            <span className="font-mono">9:41</span>
            <span className="tracking-tight">Perch</span>
          </div>

          {/* incoming notification */}
          <div className="absolute inset-x-0 top-9 z-30 flex justify-center px-3">
            <AnimatePresence>
              {ready && (
                <motion.div
                  initial={{ y: -70, opacity: 0, scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -70, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="glass flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 shadow-2xl"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ember/20 text-ember">
                    <BellIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[12px] font-semibold text-cloud">
                      Your table is ready
                    </p>
                    <p className="truncate text-[11px] text-fog">
                      Head back in the next 10 min
                    </p>
                  </div>
                  <span className="ml-auto font-mono text-[10px] text-haze">
                    now
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* card body */}
          <div className="px-5 pb-7 pt-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-display text-base font-semibold text-cloud">
                  Lumière Bistro
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-fog">
                  <UsersIcon className="h-3.5 w-3.5" /> Party of 2
                </p>
              </div>
              <motion.span
                key={ready ? 'ready' : 'waiting'}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  ready
                    ? 'bg-mint/15 text-mint'
                    : 'bg-white/5 text-fog'
                }`}
              >
                {ready ? 'READY' : 'IN LINE'}
              </motion.span>
            </div>

            {/* big position / ready state */}
            <div className="relative grid h-36 place-items-center rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent ring-1 ring-white/5">
              <AnimatePresence mode="wait">
                {ready ? (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    <span className="relative grid h-16 w-16 place-items-center">
                      <span className="absolute inset-0 rounded-full bg-mint/40 animate-[pulse-ring_2.6s_ease-out_infinite]" />
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-mint/15 text-mint ring-1 ring-mint/40">
                        <CheckIcon className="h-8 w-8" />
                      </span>
                    </span>
                    <p className="mt-3 text-sm font-semibold text-cloud">
                      You’re up!
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key={current.pos}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-haze">
                      Position
                    </p>
                    <p className="text-gradient font-display text-6xl font-extrabold leading-none">
                      {current.pos}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-fog">
                      <ClockIcon className="h-3.5 w-3.5" /> {current.wait}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* progress */}
            <div className="mt-4">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--color-ember), var(--color-coral))',
                  }}
                  animate={{ width: ready ? '100%' : `${current.pct}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="mt-2 text-center text-[10px] text-haze">
                {ready ? 'Walk back — we’ll hold your table' : 'You can wait anywhere'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
