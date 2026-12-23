import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import type { RefObject } from 'react';

/** Accent line that fills down a timeline rail as the timeline is scrolled through. */
function TimelineProgress({ target, className }: { target: RefObject<HTMLElement | null>; className: string }) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <motion.span
      className={`timeline-progress ${className}`}
      style={prefersReducedMotion ? undefined : { scaleY }}
      aria-hidden="true"
    />
  );
}

export default TimelineProgress;
