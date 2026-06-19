/**
 * Velocity-reactive marquee. Idles at a slow drift, then speeds up and flips
 * direction with scroll velocity (real Framer Motion loop, not CSS).
 * The honest substitute for fake "trusted by" logos.
 */
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion';
import { useRef } from 'react';

const ITEMS = [
  'the WhatsApp thread',
  'the paper waitlist',
  'the host yelling names',
  '“how much longer?”',
  'the crowd at the door',
  'the missed turn',
  'the guesswork',
  'the clipboard',
];

function Row({ baseVelocity }: { baseVelocity: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="mask-fade-x flex overflow-hidden">
      <motion.div style={{ x }} className="flex shrink-0 flex-nowrap">
        {[0, 1].map((g) => (
          <span key={g} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={g === 1}>
            {ITEMS.map((item) => (
              <span key={item} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-display text-xl font-semibold text-fog/70 sm:text-2xl">{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-ember/60" />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative border-y border-white/8 bg-ink-2/60 py-6">
      <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-haze">
        Quietly retires
      </p>
      <Row baseVelocity={2.6} />
    </div>
  );
}
