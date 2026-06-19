/**
 * For Restaurants — the business case, with count-up stats on scroll
 * (ui-ux-pro-max: "stat counter animations / number count-up").
 * Numbers are illustrative directional targets, labelled as such.
 */
import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { Reveal } from '../lib/motion';
import { UsersIcon, ClockIcon, ChartIcon, ZapIcon } from './icons';

const STATS = [
  { value: 60, suffix: '%', label: 'fewer walk-aways at the door', Icon: UsersIcon },
  { value: 4, suffix: ' hrs', label: 'host time handed back per shift', Icon: ClockIcon },
  { value: 10, suffix: 's', label: 'for a guest to join the line', Icon: ZapIcon },
  { value: 100, suffix: '%', label: 'of every service, measured', Icon: ChartIcon },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="text-gradient font-display text-5xl font-extrabold tabular-nums sm:text-6xl">
      {Math.round(val)}
      {suffix}
    </span>
  );
}

export default function ForRestaurants() {
  return (
    <section id="restaurants" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-mint">
              / For restaurants
            </p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
              Fewer walk-aways.{' '}
              <span className="text-gradient">Calmer doors.</span> Proof at last.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-fog">
              Set up in minutes with a printed QR and any tablet — no POS surgery, no
              hardware. Your host stops being a switchboard and starts greeting guests
              again, while every wait, no-show and peak is quietly recorded.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                'One-tap seat, manual add for walk-ups',
                'Fair grace-period handling, automatic',
                'Opt-in guest list for quiet-night promos',
              ].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15px] text-cloud">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                  {t}
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-cloud transition-colors duration-200 hover:bg-white/[0.07]"
            >
              Bring Perch to your venue
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="glass edge-light rounded-3xl p-6"
                >
                  <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-mint">
                    <s.Icon className="h-5 w-5" />
                  </span>
                  <CountUp to={s.value} suffix={s.suffix} />
                  <p className="mt-2 text-sm leading-snug text-fog">{s.label}</p>
                </motion.div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-haze">
              Directional targets shown for illustration.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
