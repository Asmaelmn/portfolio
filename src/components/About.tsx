import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { sectionMotion } from '../motion';
import './About.css';

type Education = {
  school: string;
  programKey: string;
  period: string;
  detailsKey?: string;
};

const educationList: Education[] = [
  {
    school: 'Centrale de Lyon',
    programKey: 'about.education.centrale.program',
    period: '2023 — Present',
    detailsKey: 'about.education.centrale.details',
  },
  {
    school: 'KTH Royal Institute of Technology',
    programKey: 'about.education.kth.program',
    period: '2025 — Present',
    detailsKey: 'about.education.kth.details',
  },
  {
    school: 'Lycée Mohammed VI of Excellence',
    programKey: 'about.education.lycee.program',
    period: '2021 — 2023',
  },
];

type Stat = { labelKey: string; label: string; valueKey: string; value: string };

const stats: Stat[] = [
  { labelKey: 'about.stats.institutionsLabel', label: 'Institutions', valueKey: 'about.stats.institutionsValue', value: '03' },
  { labelKey: 'about.stats.countriesLabel', label: 'Countries studied in', valueKey: 'about.stats.countriesValue', value: '03' },
  { labelKey: 'about.stats.doubleDegreeLabel', label: 'Double degree — engineering + data science', valueKey: 'about.stats.doubleDegreeValue', value: '01' },
];

function About() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel about-panel" id="about" {...sectionMotion}>
      <div className="section-heading">
        <p className="section-label">01</p>
        <h2 className="section-title">{t('about.sectionTitle')}</h2>
      </div>

      <p className="about-lede">
        {t(
          'about.lede',
          'Trained to move fluidly between rigorous engineering and applied statistics — building the discipline that now grounds a career in machine learning.'
        )}
      </p>

      <div className="about-stats">
        {stats.map((stat) => (
          <div className="about-stat" key={stat.labelKey}>
            <span className="about-stat-value">{t(stat.valueKey, stat.value)}</span>
            <span className="about-stat-label">{t(stat.labelKey, stat.label)}</span>
          </div>
        ))}
      </div>

      <div className="education-list">
        {educationList.map((edu, index) => (
          <div className="education-item" key={edu.school}>
            <span className="education-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="education-body">
              <div className="education-header">
                <h3>{edu.school}</h3>
                <span className="period">{edu.period}</span>
              </div>
              <p className="program">{t(edu.programKey)}</p>
              {edu.detailsKey && <p className="details">{t(edu.detailsKey)}</p>}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default About;