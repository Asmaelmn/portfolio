import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { sectionMotion } from '../motion';
import './Experience.css';

const bulletKeys = [
  'experience.bullets.dataPipelines',
  'experience.bullets.nlpPreprocessing',
  'experience.bullets.insertml',
  'experience.bullets.eda',
  'experience.bullets.delivery',
];

const stack = ['Python', 'Streamlit', 'NLP', 'EDA', 'CI/CD'];

function Experience() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel experience-panel" {...sectionMotion}>
      <div className="section-heading" id="experience">
        <h2 className="section-title">{t('experience.sectionTitle')}</h2>
      </div>

      <div className="experience-timeline">
        <div className="experience-rail" aria-hidden="true">
          <span className="experience-marker" />
        </div>

        <article className="experience-entry cursor-surface" data-cursor-surface>
          <header className="experience-entry-header">
            <h3>{t('experience.role')}</h3>
            <p className="experience-company">Galileo Global Education</p>
          </header>

          <div className="experience-meta">
            <span>
              <CalendarDays aria-hidden="true" size={16} strokeWidth={1.8} />
              {t('experience.period')}
            </span>
            <span>
              <MapPin aria-hidden="true" size={16} strokeWidth={1.8} />
              {t('experience.location')}
            </span>
          </div>

          <ul className="experience-list">
            {bulletKeys.map((key) => <li key={key}>{t(key)}</li>)}
          </ul>

          <div className="experience-stack-list" aria-label={t('experience.stackLabel', 'Stack')}>
            {stack.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </article>
      </div>
    </motion.section>
  );
}

export default Experience;
