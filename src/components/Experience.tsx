import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { itemReveal, sectionMotion } from '../motion';
import SectionHeading from './SectionHeading';
import TimelineProgress from './TimelineProgress';
import { useTimelineReach } from '../hooks/useTimelineReach';
import './Experience.css';

type ExperienceItem = {
  company: string;
  roleKey: string;
  periodKey: string;
  locationKey?: string;
  summaryKey?: string;
  bulletKeys?: string[];
  stack?: string[];
  /** Served from public/logos; falls back to the monogram when absent. */
  logo?: string;
  monogram: string;
  stackKeys?: string[];
  current?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    company: 'Ardian',
    logo: '/logos/ardian.svg',
    monogram: 'A',
    roleKey: 'experience.items.ardian.role',
    periodKey: 'experience.items.ardian.period',
    locationKey: 'experience.items.ardian.location',
    bulletKeys: [
      'experience.items.ardian.bullets.app',
      'experience.items.ardian.bullets.pricer',
      'experience.items.ardian.bullets.mtm',
      'experience.items.ardian.bullets.strategies',
      'experience.items.ardian.bullets.marketData',
      'experience.items.ardian.bullets.llmCourses',
    ],
    stack: ['Python', 'FX Hedging', 'Forward Pricing', 'Mark-to-Market', 'Monte Carlo', 'Databricks', 'Snowflake', 'Bloomberg', 'Streamlit', 'LLM'],
    current: true,
  },
  {
    company: 'Galileo Global Education',
    logo: '/logos/galileo.png',
    monogram: 'G',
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

export function InstitutionLogo({ logo, monogram, invertOnLight = false }: {
  logo?: string;
  monogram: string;
  invertOnLight?: boolean;
}) {
  return (
    <span className="institution-logo" aria-hidden="true">
      {logo
        ? <img src={logo} alt="" className={invertOnLight ? 'is-light-mark' : undefined} loading="lazy" />
        : <span className="institution-monogram">{monogram}</span>}
    </span>
  );
}

function Experience() {
  const { t } = useTranslation();
  const timelineRef = useRef<HTMLDivElement>(null);
  useTimelineReach(timelineRef, '.experience-item');

  return (
    <motion.section className="content-panel experience-panel" {...sectionMotion}>
      <SectionHeading id="experience" index={3} title={t('experience.sectionTitle')} />

      <div className="experience-timeline" ref={timelineRef}>
        <TimelineProgress target={timelineRef} className="experience-progress" />
        {experiences.map((experience, index) => (
          <motion.div className="experience-item" key={experience.company} {...itemReveal(index)}>
            <div className="experience-rail" aria-hidden="true">
              <span className={experience.current ? 'experience-marker is-current' : 'experience-marker'} />
            </div>

            <article className="experience-entry cursor-surface" data-cursor-surface>
              <header className="experience-entry-header">
                <InstitutionLogo logo={experience.logo} monogram={experience.monogram} />
                <div>
                  <h3>{t(experience.roleKey)}</h3>
                  <p className="experience-company">{experience.company}</p>
                </div>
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
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Experience;
