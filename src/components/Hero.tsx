/**
 * Hero island — pointer-reactive aurora, 3D-tilt phone with floating live chips,
 * clip-mask headline reveal, magnetic CTAs, scroll parallax. Loaded eagerly.
 */
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';
import PhoneMock from './PhoneMock';
import { ArrowRightIcon, QrIcon, BellIcon, UsersIcon, ClockIcon } from './icons';
import {
  Magnetic,
  MaskText,
  usePointerParallax,
  useFloat,
} from '../lib/interactions';

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const phoneScroll = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // Pointer parallax across multiple depth layers.
  const { x: px, y: py } = usePointerParallax();
  const aur1x = useTransform(px, [-1, 1], [-26, 26]);
  const aur1y = useTransform(py, [-1, 1], [-20, 20]);
  const aur2x = useTransform(px, [-1, 1], [34, -34]);
  const aur2y = useTransform(py, [-1, 1], [24, -24]);
  const aur3x = useTransform(px, [-1, 1], [-16, 16]);
  const phoneX = useTransform(px, [-1, 1], [16, -16]);
  const phoneY = useTransform(py, [-1, 1], [10, -10]);
  const tiltY = useTransform(px, [-1, 1], [-9, 9]);
  const tiltX = useTransform(py, [-1, 1], [7, -7]);
  const gridX = useTransform(px, [-1, 1], [12, -12]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative grid min-h-[100svh] items-center overflow-hidden pb-20 pt-32"
    >
      {/* reactive aurora */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          style={{ x: aur1x, y: aur1y }}
          className="absolute -left-[12%] top-[-18%] h-[58vw] w-[58vw] rounded-full opacity-60 blur-[90px] mix-blend-screen animate-[aurora_22s_ease-in-out_infinite]"
        >
          <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle at 30% 30%, var(--color-ember), transparent 62%)' }} />
        </motion.div>
        <motion.div
          style={{ x: aur2x, y: aur2y }}
          className="absolute right-[-14%] top-[2%] h-[52vw] w-[52vw] rounded-full opacity-55 blur-[100px] mix-blend-screen animate-[aurora_30s_ease-in-out_infinite]"
        >
          <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle at 60% 40%, var(--color-magenta), transparent 60%)' }} />
        </motion.div>
        <motion.div
          style={{ x: aur3x }}
          className="absolute bottom-[-26%] left-[26%] h-[50vw] w-[50vw] rounded-full opacity-45 blur-[110px] mix-blend-screen animate-[aurora_26s_ease-in-out_infinite]"
        >
          <div className="h-full w-full rounded-full" style={{ background: 'radial-gradient(circle at 50% 50%, var(--color-violet), transparent 64%)' }} />
        </motion.div>
      </div>

      <motion.div style={{ x: gridX }} className="bg-grid absolute inset-0 opacity-50 mask-fade-b" aria-hidden />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.06fr_0.94fr]">
        {/* Copy */}
        <motion.div style={{ y: copyY, opacity: fade }} className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-fog backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            Restaurant waitlists, reinvented
          </motion.span>

          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,5.6rem)] font-extrabold leading-[0.92] tracking-tight">
            <MaskText
              delay={0.15}
              stagger={0.11}
              lines={[
                <span key="1" className="text-cloud">Scan.</span>,
                <span key="2" className="text-cloud">Wander.</span>,
                <span key="3" className="text-gradient">Get pinged.</span>,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="mt-7 max-w-md text-lg leading-relaxed text-fog"
          >
            Perch replaces the WhatsApp-and-paper waitlist. Guests scan a QR, leave
            the door, and get pinged the moment their table is ready — no app, no
            hovering, no “what’s my name on the list?”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.74 }}
            className="mt-9 flex flex-wrap items-center gap-2"
          >
            <Magnetic strength={0.4}>
              <a
                href="#waitlist"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-ember to-coral px-6 py-3.5 text-sm font-semibold text-ink shadow-[0_12px_44px_-12px_var(--color-ember)] transition-shadow duration-200 hover:shadow-[0_16px_54px_-10px_var(--color-coral)]"
              >
                Get early access
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a
                href="#how"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-cloud backdrop-blur-sm transition-colors duration-200 hover:bg-white/[0.07]"
              >
                <QrIcon className="h-4 w-4 text-ember" />
                See how it works
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-10 flex items-center gap-6 text-sm text-haze"
          >
            <Stat value="0" label="apps to install" />
            <span className="h-8 w-px bg-white/10" />
            <Stat value="~10s" label="to join the line" />
            <span className="h-8 w-px bg-white/10" />
            <Stat value="1 tap" label="to call a table" />
          </motion.div>
        </motion.div>

        {/* Phone + floating chips */}
        <motion.div
          style={{ y: phoneScroll }}
          className="relative z-10 mx-auto [perspective:1400px]"
        >
          <motion.div
            style={{ x: phoneX, y: phoneY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div
              style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              <PhoneMock />
            </motion.div>

            <FloatingChip
              className="-left-6 top-16 sm:-left-12"
              delay={0.9}
              icon={<UsersIcon className="h-4 w-4 text-violet" />}
              title="Sarah · party of 2"
              sub="just joined the line"
              float={9}
            />
            <FloatingChip
              className="-right-4 top-2 sm:-right-10"
              delay={1.15}
              icon={<ClockIcon className="h-4 w-4 text-ember" />}
              title="~12 min"
              sub="honest estimate"
              float={7}
            />
            <FloatingChip
              className="-right-2 bottom-12 sm:-right-12"
              delay={1.4}
              icon={<BellIcon className="h-4 w-4 text-mint" />}
              title="Table ready"
              sub="ping delivered"
              float={11}
              accent
            />
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-fog"
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-xl font-bold text-cloud">{value}</p>
      <p className="text-xs text-haze">{label}</p>
    </div>
  );
}

function FloatingChip({
  className,
  icon,
  title,
  sub,
  delay,
  float,
  accent,
}: {
  className: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
  delay: number;
  float: number;
  accent?: boolean;
}) {
  const drift = useFloat(float, 4 + float / 6);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }}
      className={`absolute z-20 ${className}`}
    >
      <motion.div
        {...drift}
        className={`glass edge-light flex items-center gap-2.5 rounded-2xl px-3 py-2 ${
          accent ? 'ring-1 ring-mint/30' : ''
        }`}
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/5">
          {icon}
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-semibold text-cloud">{title}</p>
          <p className="text-[10px] text-haze">{sub}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
