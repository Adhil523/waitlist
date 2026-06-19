/**
 * Shared Framer Motion primitives.
 * - Honors prefers-reduced-motion (ui-ux-pro-max: reduced-motion is High severity).
 * - ease-out entrances, restrained distances (no slop).
 */
import {
  motion,
  useReducedMotion,
  type Variants,
  type HTMLMotionProps,
} from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/** Parent that staggers its children's reveals. */
export const stagger = (gap = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: gap, delayChildren: delay },
  },
});

type RevealProps = {
  children: ReactNode;
  /** Pixels to travel on entrance. */
  y?: number;
  delay?: number;
  once?: boolean;
  amount?: number;
} & Omit<HTMLMotionProps<'div'>, 'children'>;

/**
 * Scroll-triggered reveal. Collapses to a plain fade (no transform)
 * when the user prefers reduced motion.
 */
export function Reveal({
  children,
  y = 24,
  delay = 0,
  once = true,
  amount = 0.3,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
