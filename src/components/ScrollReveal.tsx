import type { ReactNode } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';

export const DIOS_EASE = [0.22, 1, 0.36, 1] as const;

export const DIOS_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '0px 0px -36px 0px',
} as const;

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 36,
    restDelta: 0.001,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.015], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ opacity }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/[0.04]"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#FF5A26]/75 via-[#FF5A26] to-[#FF7B47] shadow-[0_0_10px_rgba(255,90,38,0.6)]"
      />
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = 0.74,
  distance = 20,
  direction = 'up',
}: ScrollRevealProps) {
  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'left'
        ? { x: -distance, y: 0 }
        : direction === 'right'
          ? { x: distance, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={DIOS_VIEWPORT}
      transition={{ duration, delay, ease: DIOS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
}

export function ScrollStagger({
  children,
  className,
  staggerDelay = 0.1,
  delayChildren = 0.06,
}: ScrollStaggerProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={DIOS_VIEWPORT}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollStaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.68,
      ease: DIOS_EASE,
    },
  },
};

export function ScrollStaggerItem({
  children,
  className,
  distance,
}: ScrollStaggerItemProps) {
  const variants: Variants =
    distance !== undefined
      ? {
          hidden: { opacity: 0, y: distance },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.68, ease: DIOS_EASE },
          },
        }
      : staggerItemVariants;

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
