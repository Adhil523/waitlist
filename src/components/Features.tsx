/**
 * Bento-grid feature showcase. Pointer-tracked 3D tilt + glare per card,
 * varied entrance directions, clip-mask header. Real features from the product plan.
 */
import { motion, type Variants } from 'framer-motion';
import { MaskText, Tilt } from '../lib/interactions';
import {
  ClockIcon,
  ChatIcon,
  ShieldIcon,
  PaletteIcon,
  ChartIcon,
  BellIcon,
} from './icons';

// Entrance varies by direction so it doesn't read as a single uniform fade.
const enter: Variants = {
  hidden: (d: { x?: number; y?: number; r?: number }) => ({
    opacity: 0,
    x: d.x ?? 0,
    y: d.y ?? 28,
    rotate: d.r ?? 0,
  }),
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="mb-16 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">/ What’s inside</p>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] sm:text-5xl">
          <MaskText
            lines={[
              <span key="1" className="text-cloud">A waitlist that earns</span>,
              <span key="2" className="text-cloud"><span className="text-gradient">trust</span>, both ways.</span>,
            ]}
          />
        </h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-5 text-lg text-fog"
        >
          Enough confidence for the guest to walk away. Enough signal for the host to
          hold a table without chasing anyone.
        </motion.p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.08 }}
        className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 [perspective:1400px] sm:grid-cols-2 lg:grid-cols-3"
      >
        {/* Big feature — live position */}
        <motion.div
          variants={enter}
          custom={{ x: -36 }}
          className="col-span-1 row-span-2 sm:col-span-2 lg:col-span-1"
        >
          <Tilt max={7} className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl glass edge-light p-7">
            <div
              className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: 'radial-gradient(90% 60% at 50% 0%, color-mix(in oklab, var(--color-ember) 18%, transparent), transparent 70%)' }}
              aria-hidden
            />
            <div>
              <Badge color="var(--color-ember)"><ClockIcon className="h-5 w-5" /></Badge>
              <h3 className="mt-5 text-xl font-bold text-cloud">Live position &amp; honest waits</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fog">
                The line moves on screen in real time, with a conservative estimate that
                updates as tables turn. Under-promise, never blame.
              </p>
            </div>
            <LinePreview />
          </Tilt>
        </motion.div>

        <FeatureCard variant={enter} custom={{ y: 30 }} Icon={ChatIcon} color="var(--color-violet)" title="Two-way call-ups" body="“On my way”, “need 5”, or “cancel” — silence becomes signal, so seats don’t sit empty." />
        <FeatureCard variant={enter} custom={{ x: 36 }} Icon={ShieldIcon} color="var(--color-mint)" title="No-show control" body="A fair, visible grace period bumps unresponsive parties automatically. No awkward enforcement." />
        <FeatureCard variant={enter} custom={{ y: 36, r: -1.5 }} Icon={BellIcon} color="var(--color-coral)" title="Layered alerts" body="A reliable notification with a fallback, plus an always-true live page. “I never got it” stops being a thing." />
        <FeatureCard variant={enter} custom={{ y: 30, r: 1.5 }} Icon={PaletteIcon} color="var(--color-ember)" title="Your brand, not ours" body="The queue page wears the restaurant’s logo and colors. It feels like their experience." />

        {/* Wide — analytics */}
        <motion.div variants={enter} custom={{ x: 36 }} className="col-span-1 sm:col-span-2">
          <Tilt max={5} className="group relative flex h-full items-center gap-5 overflow-hidden rounded-3xl glass edge-light p-7">
            <Badge color="var(--color-violet)"><ChartIcon className="h-5 w-5" /></Badge>
            <div>
              <h3 className="text-xl font-bold text-cloud">The data they’ve never had</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fog">
                Average wait, peak times, no-show rate, estimated walk-aways — captured
                automatically, every single service.
              </p>
            </div>
          </Tilt>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Badge({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      className="grid h-11 w-11 place-items-center rounded-xl ring-1 ring-white/10"
      style={{ color, background: `color-mix(in oklab, ${color} 14%, transparent)` }}
    >
      {children}
    </span>
  );
}

function FeatureCard({
  Icon,
  color,
  title,
  body,
  variant,
  custom,
}: {
  Icon: (p: { className?: string }) => React.ReactNode;
  color: string;
  title: string;
  body: string;
  variant: Variants;
  custom: { x?: number; y?: number; r?: number };
}) {
  return (
    <motion.div variants={variant} custom={custom}>
      <Tilt max={9} className="group relative h-full overflow-hidden rounded-3xl glass edge-light p-7">
        <div
          className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(90% 60% at 50% 0%, color-mix(in oklab, ${color} 16%, transparent), transparent 70%)` }}
          aria-hidden
        />
        <Badge color={color}><Icon className="h-5 w-5" /></Badge>
        <h3 className="mt-5 text-lg font-bold text-cloud">{title}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-fog">{body}</p>
      </Tilt>
    </motion.div>
  );
}

/** Small animated "line moving" preview inside the big card. */
function LinePreview() {
  return (
    <div className="mt-6 space-y-2">
      {[
        { name: 'You', pos: 2, active: true },
        { name: 'Party of 3', pos: 3 },
        { name: 'Party of 2', pos: 4 },
      ].map((p, i) => (
        <motion.div
          key={p.name}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1 }}
          className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm ${
            p.active ? 'bg-ember/12 ring-1 ring-ember/30' : 'bg-white/[0.03]'
          }`}
        >
          <span className={p.active ? 'font-semibold text-cloud' : 'text-fog'}>{p.name}</span>
          <span className="font-mono text-xs text-haze">#{p.pos}</span>
        </motion.div>
      ))}
    </div>
  );
}
