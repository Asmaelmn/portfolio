import { useTranslation } from 'react-i18next';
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
    period: 'Sept. 2023 – Present',
    detailsKey: 'about.education.centrale.details',
  },
  {
    school: 'KTH Royal Institute of Technology',
    programKey: 'about.education.kth.program',
    period: 'Sept. 2025 – Present',
    detailsKey: 'about.education.kth.details',
  },
  {
    school: 'Lycée Mohammed VI of Excellence',
    programKey: 'about.education.lycee.program',
    period: 'Sept. 2021 – July 2023',
  },
];

function About() {
  const { t } = useTranslation();

  return (
    <section id="about">
      <h2 className="section-title">{t('about.sectionTitle')}</h2>
      <div className="education-list">
        {educationList.map((edu) => (
          <div className="education-item" key={edu.school}>
            <div className="education-header">
              <h3>{edu.school}</h3>
              <span className="period">{edu.period}</span>
            </div>
            <p className="program">{t(edu.programKey)}</p>
            {edu.detailsKey && <p className="details">{t(edu.detailsKey)}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;