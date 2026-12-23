import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EASE_OUT } from '../motion';
import SplitText from './motion/SplitText';
import './Hero.css';

const fade: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: EASE_OUT },
  }),
};

function Hero() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : { custom: delay, initial: 'hidden', animate: 'visible', variants: fade };

  return (
    <section className="hero">
      <div className="hero-content">
        <motion.div {...reveal(0.05)} className="hero-eyebrow-wrap">
          <p className="hero-eyebrow">
            {t('hero.eyebrow')}
          </p>
        </motion.div>

        <SplitText as="h1" className="hero-name" text={t('hero.name')} trigger="mount" delay={0.15} />

        <motion.p {...reveal(0.7)} className="hero-role">
          {t('hero.role')}
        </motion.p>

        <motion.p {...reveal(0.82)} className="hero-intro">
          {t('hero.intro')}
        </motion.p>

        <motion.div {...reveal(0.95)} className="hero-actions">
          <a className="hero-btn hero-btn-primary" href="#contact" data-magnetic data-magnetic-strength="5">
            <span className="hero-btn-label">{t('hero.getInTouch')}</span>
            <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
          </a>
          <a className="hero-btn hero-btn-secondary" href="/resume.pdf" download="Asma-El-Mouhsine-CV.pdf" data-magnetic data-magnetic-strength="5">
            <span className="hero-btn-label">{t('hero.downloadResume')}</span>
            <Download aria-hidden="true" size={16} strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>

      <motion.div {...reveal(1.1)} className="hero-footer">
        <div className="hero-pill availability">
          <span className="availability-dot" aria-hidden="true" />
          <span>{t('hero.availability')}</span>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
