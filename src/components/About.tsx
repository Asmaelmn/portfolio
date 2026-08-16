import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sectionMotion } from '../motion';
import './About.css';

const skillGroups = [
  {
    labelKey: 'about.skills.languages',
    skills: ['Python', 'C++', 'SQL'],
  },
  {
    labelKey: 'about.skills.dataMachineLearning',
    skills: ['Pandas', 'Scikit-learn', 'XGBoost', 'NLP', 'Computer Vision', 'Transformers'],
  },
  {
    labelKey: 'about.skills.tools',
    skills: ['Git', 'Streamlit', 'FAISS', 'Pytest', 'CI/CD'],
  },
];

function About() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel about-panel" {...sectionMotion}>
      <div className="section-heading" id="about">
        <h2 className="section-title">{t('about.sectionTitle')}</h2>
      </div>

      <div className="about-layout">
        <div className="about-copy">
          <p>{t('about.bio.introduction')}</p>
          <p>{t('about.bio.experience')}</p>
          <p>{t('about.bio.objective')}</p>
        </div>

        <aside className="about-skills" aria-labelledby="technical-skills-title">
          <div className="about-skills-heading">
            <Code2 aria-hidden="true" size={25} strokeWidth={1.8} />
            <h3 id="technical-skills-title">{t('about.skills.title')}</h3>
          </div>

          <div className="about-skill-groups">
            {skillGroups.map((group) => (
              <div className="about-skill-group" key={group.labelKey}>
                <h4>{t(group.labelKey)}</h4>
                <div className="about-skill-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </motion.section>
  );
}

export default About;
