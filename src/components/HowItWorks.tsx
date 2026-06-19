/**
 * How it works — pinned HORIZONTAL scrollytelling on desktop:
 * the section sticks and the steps track sideways as you scroll vertically.
 * Falls back to a clean vertical stack on mobile / reduced-motion.
 */
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { MaskText } from '../lib/interactions';
import { QrIcon, MapPinIcon, BellIcon } from './icons';

const STEPS = [
  {
    n: '01',
    title: 'Scan the QR',
    body: 'A guest scans the code at the host stand. The branded queue page opens in their browser — party size, a phone number, done. No app, no account.',
    Icon: QrIcon,
    accent: 'var(--color-ember)',
  },
  {
    n: '02',
    title: 'Wander anywhere',
    body: 'They walk the block, sit in the car, grab a drink next door — watching their live position and an honest wait estimate tick down in real time.',
    Icon: MapPinIcon,
    accent: 'var(--color-violet)',
  },
  {
    n: '03',
    title: 'Get the call-up',
    body: 'The table frees, the host taps once, the guest’s phone pings. They reply “on my way”, “need 5”, or “cancel” — so nobody’s seat sits empty.',
    Icon: BellIcon,
    accent: 'var(--color-mint)',
  },
] as const;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desktop;
}

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const desktop = useIsDesktop();
  const horizontal = desktop && !reduce;

  return horizontal ? <HorizontalStory /> : <VerticalStory />;
}

/* -------------------------------------------------------------------------- */
function HorizontalStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [sectionH, setSectionH] = useState(3000);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const d = Math.max(0, trackRef.current.scrollWidth - window.innerWidth);
      setDistance(d);
      setSectionH(d + window.innerHeight);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(xRaw, { stiffness: 120, damping: 30, mass: 0.5 });
  const railScale = useTransform(scrollYProgress, [0.08, 0.95], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    // map progress -> active step (0..2) across the panels region
    const idx = Math.min(STEPS.length - 1, Math.max(0, Math.round(v * (STEPS.length - 1) * 1.15 - 0.1)));
    setActive(idx);
  });

  return (
    <section id="how" ref={sectionRef} style={{ height: `${sectionH}px` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        {/* progress rail */}
        <div className="absolute left-0 right-0 top-0 z-20 h-px bg-white/8">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-ember via-violet to-mint"
            style={{ scaleX: railScale, width: '100%' }}
          />
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex items-center gap-8 pl-[max(1.5rem,calc((100vw-72rem)/2))] pr-[12vw]">
          {/* Intro panel */}
          <div className="w-[78vw] shrink-0 sm:w-[44vw] lg:w-[34vw]">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">/ How it works</p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[0.95]">
              <MaskText
                lines={[
                  <span key="a" className="text-cloud">Three steps</span>,
                  <span key="b" className="text-cloud">between <span className="text-gradient">hungry</span></span>,
                  <span key="c" className="text-cloud">and seated.</span>,
                ]}
              />
            </h2>
            <p className="mt-6 max-w-sm text-lg text-fog">
              The whole loop has one job: make it safe to leave the door and certain
              you’ll be called back.
            </p>
            <p className="mt-8 flex items-center gap-2 font-mono text-xs text-haze">
              <span className="inline-block h-px w-8 bg-haze" /> scroll to follow the line
            </p>
          </div>

          {/* Step panels */}
          {STEPS.map((s, i) => (
            <StepPanel key={s.n} step={s} index={i} active={active === i} />
          ))}
        </motion.div>

        {/* step dots */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {STEPS.map((s, i) => (
            <span
              key={s.n}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: active === i ? 28 : 8,
                background: active === i ? s.accent : 'rgba(255,255,255,0.18)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepPanel({
  step,
  index,
  active,
}: {
  step: (typeof STEPS)[number];
  index: number;
  active: boolean;
}) {
  return (
    <motion.article
      animate={{ opacity: active ? 1 : 0.55, scale: active ? 1 : 0.94 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex h-[62vh] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] glass edge-light p-9 sm:w-[52vw] lg:w-[40vw]"
    >
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{ background: `radial-gradient(80% 60% at 80% 0%, color-mix(in oklab, ${step.accent} 18%, transparent), transparent 65%)` }}
        aria-hidden
      />
      <div className="flex items-start justify-between">
        <span
          className="grid h-16 w-16 place-items-center rounded-2xl ring-1 ring-white/10"
          style={{ color: step.accent, background: `color-mix(in oklab, ${step.accent} 14%, transparent)` }}
        >
          <step.Icon className="h-8 w-8" />
        </span>
        <span className="font-mono text-7xl font-bold leading-none text-white/8">{step.n}</span>
      </div>

      <div>
        <h3 className="font-display text-3xl font-bold text-cloud sm:text-4xl">{step.title}</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-fog">{step.body}</p>
      </div>

      <StepVisual index={index} accent={step.accent} active={active} />
    </motion.article>
  );
}

/** Small bespoke visual per step (animates when its panel is active). */
function StepVisual({ index, accent, active }: { index: number; accent: string; active: boolean }) {
  if (index === 0) {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/8">
        <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ color: accent }}>
          <QrIcon className="h-7 w-7" />
        </span>
        <div className="flex-1">
          <div className="h-2 w-24 rounded-full bg-white/10" />
          <div className="mt-2 h-2 w-16 rounded-full bg-white/8" />
        </div>
        <motion.span
          animate={active ? { y: [0, 36, 0] } : {}}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-0.5 rounded-full"
          style={{ background: accent }}
        />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="flex items-center gap-3">
        {[2, 3, 4].map((p, i) => (
          <motion.div
            key={p}
            animate={active ? { y: [0, -6, 0] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
            className="flex flex-1 items-center justify-between rounded-xl bg-white/[0.03] px-3 py-2 ring-1 ring-white/8"
          >
            <span className="text-xs text-fog">#{p}</span>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          </motion.div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/8">
      <span className="relative grid h-12 w-12 place-items-center">
        {active && (
          <span className="absolute inset-0 rounded-full animate-[pulse-ring_2.4s_ease-out_infinite]" style={{ background: `color-mix(in oklab, ${accent} 40%, transparent)` }} />
        )}
        <span className="grid h-12 w-12 place-items-center rounded-full ring-1" style={{ color: accent, background: `color-mix(in oklab, ${accent} 16%, transparent)`, borderColor: accent }}>
          <BellIcon className="h-6 w-6" />
        </span>
      </span>
      <div className="flex-1">
        <p className="text-sm font-semibold text-cloud">Your table is ready</p>
        <p className="text-xs text-haze">tap “on my way”</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Vertical fallback (mobile / reduced-motion)                                */
function VerticalStory() {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">/ How it works</p>
        <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
          Three steps between <span className="text-gradient">hungry</span> and seated.
        </h2>
      </div>
      <div className="space-y-5">
        {STEPS.map((s) => (
          <motion.article
            key={s.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-5 rounded-3xl glass edge-light p-6"
          >
            <span
              className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl ring-1 ring-white/10"
              style={{ color: s.accent, background: `color-mix(in oklab, ${s.accent} 14%, transparent)` }}
            >
              <s.Icon className="h-7 w-7" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold" style={{ color: s.accent }}>{s.n}</span>
                <h3 className="text-xl font-bold text-cloud">{s.title}</h3>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-fog">{s.body}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
