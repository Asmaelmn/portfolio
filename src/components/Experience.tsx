import { useTranslation } from 'react-i18next';
import './Experience.css';

const bulletKeys = [
  'experience.bullets.dataPipelines',
  'experience.bullets.nlpPreprocessing',
  'experience.bullets.insertml',
  'experience.bullets.eda',
  'experience.bullets.delivery',
];

function Experience() {
  const { t } = useTranslation();

  return (
    <section id="experience">
      <h2 className="section-title">{t('experience.sectionTitle')}</h2>
      <div className="experience-item">
        <div className="experience-header">
          <div>
            <h3>{t('experience.role')}</h3>
            <p className="company">Galileo Global Education — Paris</p>
          </div>
          <span className="period">May 2025 – Aug. 2025</span>
        </div>
        <ul className="experience-list">
          {bulletKeys.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Experience;