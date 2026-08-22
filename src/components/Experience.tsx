import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sectionMotion } from '../motion';
import './Experience.css';

type ExperienceItem = {
  company: string;
  roleKey: string;
  periodKey: string;
  locationKey?: string;
  summaryKey?: string;
  bulletKeys?: string[];
  stack?: string[];
  stackKeys?: string[];
  current?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    company: 'Ardian',
    roleKey: 'experience.items.ardian.role',
    periodKey: 'experience.items.ardian.period',
    locationKey: 'experience.items.ardian.location',
    summaryKey: 'experience.items.ardian.summary',
    stackKeys: [
      'experience.items.ardian.technologies.dataScience',
      'experience.items.ardian.technologies.ai',
    ],
    current: true,
  },
  {
    company: 'Galileo Global Education',
    roleKey: 'experience.items.galileo.role',
    periodKey: 'experience.items.galileo.period',
    locationKey: 'experience.items.galileo.location',
    bulletKeys: [
      'experience.items.galileo.bullets.dataPipelines',
      'experience.items.galileo.bullets.nlpPreprocessing',
      'experience.items.galileo.bullets.insertml',
      'experience.items.galileo.bullets.eda',
      'experience.items.galileo.bullets.delivery',
    ],
    stack: ['Python', 'Streamlit', 'NLP', 'EDA', 'CI/CD'],
  },
];

function Experience() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel experience-panel" {...sectionMotion}>
      <div className="section-heading" id="experience">
        <h2 className="section-title">{t('experience.sectionTitle')}</h2>
      </div>

      <div className="experience-timeline">
        {experiences.map((experience) => (
          <div className="experience-item" key={experience.company}>
            <div className="experience-rail" aria-hidden="true">
              <span className={experience.current ? 'experience-marker is-current' : 'experience-marker'} />
            </div>

            <article className="experience-entry cursor-surface" data-cursor-surface>
              <header className="experience-entry-header">
                <h3>{t(experience.roleKey)}</h3>
                <p className="experience-company">{experience.company}</p>
              </header>

              <div className="experience-meta">
                <span>
                  <CalendarDays aria-hidden="true" size={16} strokeWidth={1.8} />
                  {t(experience.periodKey)}
                </span>
                {experience.locationKey && (
                  <span>
                    <MapPin aria-hidden="true" size={16} strokeWidth={1.8} />
                    {t(experience.locationKey)}
                  </span>
                )}
              </div>

              {experience.summaryKey && (
                <p className="experience-summary">{t(experience.summaryKey)}</p>
              )}

              {experience.bulletKeys && (
                <ul className="experience-list">
                  {experience.bulletKeys.map((key) => <li key={key}>{t(key)}</li>)}
                </ul>
              )}

              <div className="experience-stack-list" aria-label={t('experience.stackLabel')}>
                {experience.stackKeys?.map((key) => <span key={key}>{t(key)}</span>)}
                {experience.stack?.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </article>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default Experience;
