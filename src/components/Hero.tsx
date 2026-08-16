import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useParisTime } from '../hooks/useParisTime';
import './Hero.css';

const fade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

type Fact = { labelKey: string; label: string; valueKey: string; value: string };

const facts: Fact[] = [
  {
    labelKey: 'hero.facts.focusLabel',
    label: 'Focus',
    valueKey: 'hero.facts.focusValue',
    value: 'Machine Learning · Optimization · Statistics',
  },
  {
    labelKey: 'hero.facts.currentLabel',
    label: 'Currently',
    valueKey: 'hero.facts.currentValue',
    value: 'Data Scientist Intern — Ardian',
  },
  {
    labelKey: 'hero.facts.educationLabel',
    label: 'Education',
    valueKey: 'hero.facts.educationValue',
    value: 'Centrale Lyon × KTH',
  },
];

function Hero() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const parisTime = useParisTime();

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : { custom: delay, initial: 'hidden', animate: 'visible', variants: fade };

  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-main">
          <motion.p {...reveal(0.02)} className="hero-eyebrow">
            {t('hero.eyebrow', 'Centrale Lyon × KTH Royal Institute of Technology')}
          </motion.p>

          <motion.h1 {...reveal(0.1)} className="hero-name">
            {t('hero.name')}
          </motion.h1>

          <motion.p {...reveal(0.2)} className="hero-role">
            {t('hero.role')} <span className="hero-role-accent">— Ardian</span>
          </motion.p>

          <motion.p {...reveal(0.3)} className="hero-tagline">
            {t(
              'hero.tagline',
              'I work where uncertainty meets rigor — building models that hold up outside the notebook.'
            )}
          </motion.p>

          <motion.div {...reveal(0.4)} className="hero-actions">
            <a className="hero-btn hero-btn-primary" href="#contact">
              {t('hero.getInTouch')}
            </a>
            <a className="hero-btn hero-btn-secondary" href="/resume.pdf" download>
              {t('hero.downloadResume')}
            </a>
          </motion.div>

          <motion.div {...reveal(0.48)} className="hero-social">
            <a href="mailto:asma.elmouhsine@outlook.com">Email</a>
            <a href="https://linkedin.com/in/asma-el-mouhsine" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Asmaelmn" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.aside {...reveal(0.35)} className="hero-facts" aria-label="At a glance">
          {facts.map((fact) => (
            <div className="hero-fact-row" key={fact.labelKey}>
              <span className="hero-fact-label">{t(fact.labelKey, fact.label)}</span>
              <span className="hero-fact-value">{t(fact.valueKey, fact.value)}</span>
            </div>
          ))}
          <div className="hero-fact-row hero-fact-row--live">
            <span className="hero-fact-label">{t('hero.facts.locationLabel', 'Paris, France')}</span>
            <span className="hero-fact-value hero-clock">
              <span className="hero-clock-dot" aria-hidden="true" />
              {parisTime}
            </span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export default Hero;