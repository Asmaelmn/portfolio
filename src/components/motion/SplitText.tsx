import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { EASE_OUT } from '../../motion';

type SplitTextProps = {
  text: string;
  as?: 'h1' | 'h2' | 'span';
  className?: string;
  delay?: number;
  /** "mount" plays immediately, "view" plays once when scrolled into view. */
  trigger?: 'mount' | 'view';
};

/** Deterministic pseudo-random value in [-1, 1] so the scatter is stable between renders. */
const noise = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

/*
 * "Converging data points": every letter starts scattered off the baseline and blurred,
 * like noisy samples, then settles into place as if a model were fitting them.
 * Letters near the middle settle last, so the word resolves from the edges inward.
 */
const letterVariants: Variants = {
  hidden: ({ scatter }: { scatter: number; settle: number }) => ({
    opacity: 0,
    y: `${scatter * 0.65}em`,
    filter: 'blur(6px)',
  }),
  visible: ({ settle }: { scatter: number; settle: number }) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      y: { type: 'spring', stiffness: 140, damping: 15, mass: 0.8, delay: settle },
      opacity: { duration: 0.45, delay: settle },
      filter: { duration: 0.7, delay: settle, ease: EASE_OUT },
    },
  }),
};

function SplitText({ text, as = 'span', className, delay = 0, trigger = 'view' }: SplitTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const Tag = motion[as];
  const playProps = trigger === 'mount'
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.8 } };

  const words = text.split(' ');
  const total = text.replace(/ /g, '').length;
  let index = 0;

  return (
    <Tag key={text} className={className} aria-label={text} {...playProps}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="split-word" aria-hidden="true">
          {Array.from(word).map((char, charIndex) => {
            const i = index++;
            const fromCenter = Math.abs(i - (total - 1) / 2) / Math.max(1, total / 2);
            const custom = { scatter: noise(i + total), settle: delay + (1 - fromCenter) * 0.35 + Math.abs(noise(i * 7)) * 0.12 };
            return (
              <motion.span key={charIndex} className="split-unit" custom={custom} variants={letterVariants}>
                {char}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}

export default SplitText;
