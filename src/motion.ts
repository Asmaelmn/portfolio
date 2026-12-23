export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_SWAP = [0.7, 0, 0.2, 1] as const;

export const sectionMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, ease: EASE_OUT },
};

/** Fade-up for an item inside a list, staggered by its index. */
export const itemReveal = (index: number) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease: EASE_OUT, delay: Math.min(index, 6) * 0.06 },
});
