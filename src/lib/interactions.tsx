/**
 * Advanced motion primitives — the "intentional motion" layer.
 * Pointer parallax, magnetic controls, 3D tilt+glare, clip-mask text reveals,
 * scroll progress. All respect prefers-reduced-motion.
 */
import {
  motion,
  useSpring,
  useScroll,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import {
  useEffect,
  useRef,
  type ReactNode,
  type CSSProperties,
} from 'react';

export const SPRING = { stiffness: 220, damping: 22, mass: 0.6 } as const;
export const EASE = [0.22, 1, 0.36, 1] as const;

/* ----------------------------------------------------------------------------
 * Pointer parallax — normalized [-1, 1] springy x/y tied to the window pointer.
 * ------------------------------------------------------------------------- */
export function usePointerParallax() {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 90, damping: 18, mass: 0.8 });
  const y = useSpring(0, { stiffness: 90, damping: 18, mass: 0.8 });

  useEffect(() => {
    if (reduce) return;
    const handler = (e: PointerEvent) => {
      x.set((e.clientX / window.innerWidth - 0.5) * 2);
      y.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('pointermove', handler, { passive: true });
    return () => window.removeEventListener('pointermove', handler);
  }, [reduce, x, y]);

  return { x, y };
}

/* ----------------------------------------------------------------------------
 * Magnetic — element drifts toward the cursor, springs back on leave.
 * ------------------------------------------------------------------------- */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: 'inline-block' }}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------
 * Tilt — 3D rotation toward the cursor with a moving glare highlight.
 * Parent must establish perspective (style perspective or [perspective:*]).
 * ------------------------------------------------------------------------- */
export function Tilt({
  children,
  className,
  style,
  max = 10,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  max?: number;
  glare?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, SPRING);
  const ry = useSpring(0, SPRING);
  const gx = useSpring(50, SPRING);
  const gy = useSpring(50, SPRING);
  const go = useSpring(0, SPRING);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.5), transparent 45%)`;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', ...style }}
      onPointerMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
        go.set(0.18);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        gx.set(50);
        gy.set(50);
        go.set(0);
      }}
    >
      {children}
      {glare && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ opacity: go, background: glareBg }}
        />
      )}
    </motion.div>
  );
}

/* ----------------------------------------------------------------------------
 * MaskText — lines rise out from behind a clip mask (the premium reveal).
 * Pass an array of ReactNodes (one per line).
 * ------------------------------------------------------------------------- */
export function MaskText({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.1,
  trigger = 'mount',
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  trigger?: 'mount' | 'view';
}) {
  const reduce = useReducedMotion();
  const anim = { y: '0%' };
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em]">
          <motion.span
            className={`block will-change-transform ${lineClassName ?? ''}`}
            initial={{ y: reduce ? '0%' : '115%' }}
            {...(trigger === 'mount'
              ? { animate: anim }
              : { whileInView: anim, viewport: { once: true, amount: 0.6 } })}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ----------------------------------------------------------------------------
 * ScrollProgress — thin gradient bar pinned to the top of the viewport.
 * ------------------------------------------------------------------------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--color-ember), var(--color-coral), var(--color-violet))',
      }}
    />
  );
}

/* ----------------------------------------------------------------------------
 * FloatY — gentle continuous vertical drift (used for floating chips).
 * ------------------------------------------------------------------------- */
export function useFloat(distance = 8, duration = 4) {
  const reduce = useReducedMotion();
  if (reduce) return {};
  return {
    animate: { y: [0, -distance, 0] },
    transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
  };
}
