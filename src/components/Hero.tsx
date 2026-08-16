import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const fade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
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
        <motion.div {...reveal(0.02)} className="hero-eyebrow-wrap">
          <p className="hero-eyebrow">
            {t('hero.eyebrow', 'Centrale Lyon × KTH Royal Institute of Technology')}
          </p>
        </motion.div>

        <motion.h1 {...reveal(0.1)} className="hero-name">
          {t('hero.name')}
        </motion.h1>

        <motion.p {...reveal(0.2)} className="hero-role">
          {t('hero.role')}
        </motion.p>

        <motion.p {...reveal(0.3)} className="hero-intro">
          {t('hero.intro')}
        </motion.p>

        <motion.div {...reveal(0.4)} className="hero-actions">
          <a className="hero-btn hero-btn-primary" href="#contact" data-magnetic data-magnetic-strength="5">
            <span>{t('hero.getInTouch')}</span>
            <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.8} />
          </a>
          <a className="hero-btn hero-btn-secondary" href="/resume.pdf" download data-magnetic data-magnetic-strength="5">
            <span>{t('hero.downloadResume')}</span>
            <Download aria-hidden="true" size={18} strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>

      <motion.div {...reveal(0.48)} className="hero-footer">
        <div className="availability">
          <span className="availability-dot" aria-hidden="true" />
          <span>{t('hero.availability')}</span>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
