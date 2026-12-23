import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { EASE_OUT } from '../motion';

type SectionHeadingProps = {
  id: string;
  index: number;
  title: string;
};

const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 1.4, ease: EASE_OUT } },
};

const index: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const titleReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.01, delay: 0.42 } },
};

const sweep: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: [0, 1, 1, 0],
    originX: [0, 0, 1, 1],
    transition: { duration: 0.95, times: [0, 0.44, 0.5, 1], ease: 'easeInOut', delay: 0.05 },
  },
};

/*
 * A mauve bar sweeps across the title like a text selection, uncovering it,
 * while a hairline rule draws in above the section.
 */
function SectionHeading({ id, index: position, title }: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="section-heading" id={id}>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-index" aria-hidden="true">{String(position).padStart(2, '0')}</span>
        <h2 className="section-title">{title}</h2>
      </div>
    );
  }

  return (
    <motion.div
      key={title}
      className="section-heading"
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
    >
      <motion.span className="section-rule" aria-hidden="true" variants={rule} />
      <motion.span className="section-index" aria-hidden="true" variants={index}>
        {String(position).padStart(2, '0')}
      </motion.span>
      <span className="section-title-wrap">
        <motion.h2 className="section-title" variants={titleReveal}>{title}</motion.h2>
        <motion.span className="section-title-sweep" aria-hidden="true" variants={sweep} />
      </span>
    </motion.div>
  );
}

export default SectionHeading;
