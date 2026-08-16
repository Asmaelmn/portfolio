import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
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
    <motion.section className="content-panel experience-panel" id="experience" {...sectionMotion}>
      <div className="section-heading">
        <p className="section-label">02</p>
        <h2 className="section-title">{t('experience.sectionTitle')}</h2>
      </div>

      <div className="experience-masthead">
        <h3>{t('experience.role')}</h3>
        <p className="experience-byline">
          Galileo Global Education — Paris <span className="experience-dot">·</span> May – Aug. 2025
        </p>
      </div>

      <div className="experience-body">
        <ol className="experience-list">
          {bulletKeys.map((key, index) => (
            <li key={key}>
              <span className="experience-list-index">{String(index + 1).padStart(2, '0')}</span>
              <span>{t(key)}</span>
            </li>
          ))}
        </ol>

        <aside className="experience-stack">
          <p className="experience-stack-label">{t('experience.stackLabel', 'Stack')}</p>
          <p className="experience-stack-value">{stack.join(' · ')}</p>
        </aside>
      </div>
    </motion.section>
  );
}

export default Experience;