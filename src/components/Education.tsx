import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { InstitutionLogo } from './Experience';
import { useTranslation } from 'react-i18next';
import { itemReveal, sectionMotion } from '../motion';
import SectionHeading from './SectionHeading';
import TimelineProgress from './TimelineProgress';
import { useTimelineReach } from '../hooks/useTimelineReach';
import './Education.css';

type EducationEntry = {
  school: string;
  /** Served from public/logos; falls back to the monogram when absent. */
  logo?: string;
  monogram: string;
  /** The mark is white, so it has to be inverted on the light theme. */
  invertOnLight?: boolean;
  programKey: string;
  periodKey: string;
  detailsKey?: string;
  /** Set on the degree whose thesis is offered for download. */
  thesisKey?: string;
};

const educationList: EducationEntry[] = [
  {
    school: 'Centrale de Lyon',
    monogram: 'CL',
    programKey: 'education.items.centrale.program',
    periodKey: 'education.items.centrale.period',
    detailsKey: 'education.items.centrale.details',
  },
  {
    school: 'KTH Royal Institute of Technology',
    logo: '/logos/kth.svg',
    monogram: 'KTH',
    invertOnLight: true,
    programKey: 'education.items.kth.program',
    periodKey: 'education.items.kth.period',
    detailsKey: 'education.items.kth.details',
    thesisKey: 'education.items.kth.thesis',
  },
  {
    school: 'Lycée Mohammed VI of Excellence',
    monogram: 'M6',
    programKey: 'education.items.lycee.program',
    periodKey: 'education.items.lycee.period',
  },
];

function Education() {
  const { t } = useTranslation();
  const timelineRef = useRef<HTMLDivElement>(null);
  useTimelineReach(timelineRef, '.education-item');

  return (
    <motion.section className="content-panel education-panel" {...sectionMotion}>
      <SectionHeading id="education" index={2} title={t('education.sectionTitle')} />

      <div className="education-timeline" ref={timelineRef}>
        <TimelineProgress target={timelineRef} className="education-progress" />
        {educationList.map((education, index) => (
          <motion.article className="education-item" key={education.school} {...itemReveal(index)}>
            <div className="education-rail" aria-hidden="true">
              <span className="education-marker" />
            </div>
            <div className="education-content">
              <div className="education-header">
                <InstitutionLogo
                  logo={education.logo}
                  monogram={education.monogram}
                  invertOnLight={education.invertOnLight}
                />
                <h3>{education.school}</h3>
                <p className="education-period">{t(education.periodKey)}</p>
              </div>
              <p className="education-program">{t(education.programKey)}</p>
              {education.detailsKey && (
                <p className="education-details">{t(education.detailsKey)}</p>
              )}
              {education.thesisKey && (
                <div className="education-thesis">
                  <p>
                    <span className="education-thesis-label">{t(`${education.thesisKey}.label`)}</span>
                    {t(`${education.thesisKey}.title`)}
                  </p>
                  <a href="/thesis.pdf" target="_blank" rel="noreferrer">
                    <Download size={14} strokeWidth={1.6} />
                    {t(`${education.thesisKey}.link`)}
                  </a>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default Education;
