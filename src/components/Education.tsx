import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { sectionMotion } from '../motion';
import './Education.css';

const educationList = [
  {
    school: 'Centrale de Lyon',
    programKey: 'education.items.centrale.program',
    periodKey: 'education.items.centrale.period',
    detailsKey: 'education.items.centrale.details',
  },
  {
    school: 'KTH Royal Institute of Technology',
    programKey: 'education.items.kth.program',
    periodKey: 'education.items.kth.period',
    detailsKey: 'education.items.kth.details',
  },
  {
    school: 'Lycée Mohammed VI of Excellence',
    programKey: 'education.items.lycee.program',
    periodKey: 'education.items.lycee.period',
  },
];

function Education() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel education-panel" {...sectionMotion}>
      <div className="section-heading" id="education">
        <h2 className="section-title">{t('education.sectionTitle')}</h2>
      </div>

      <div className="education-timeline">
        {educationList.map((education) => (
          <article className="education-item" key={education.school}>
            <div className="education-rail" aria-hidden="true">
              <span className="education-marker" />
            </div>
            <div className="education-content">
              <div className="education-header">
                <h3>{education.school}</h3>
                <p className="education-period">{t(education.periodKey)}</p>
              </div>
              <p className="education-program">{t(education.programKey)}</p>
              {education.detailsKey && (
                <p className="education-details">{t(education.detailsKey)}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}

export default Education;
