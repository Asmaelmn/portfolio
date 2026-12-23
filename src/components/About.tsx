import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { itemReveal, sectionMotion } from '../motion';
import SectionHeading from './SectionHeading';
import './About.css';

const skillGroups = [
  {
    labelKey: 'about.skills.languages',
    skills: ['Python', 'C++', 'SQL'],
  },
  {
    labelKey: 'about.skills.dataMachineLearning',
    skills: ['Pandas', 'Scikit-learn', 'LightGBM', 'NLP', 'Computer Vision', 'Monte Carlo'],
  },
  {
    labelKey: 'about.skills.tools',
    skills: ['Databricks', 'Snowflake', 'Streamlit', 'Git', 'CI/CD', 'Pytest'],
  },
];

function About() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel about-panel" {...sectionMotion}>
      <SectionHeading id="about" index={1} title={t('about.sectionTitle')} />

      <div className="about-layout">
        <div className="about-copy">
          <motion.p className="about-lead" {...itemReveal(1)}>{t('about.bio.introduction')}</motion.p>
          <motion.p {...itemReveal(2)}>{t('about.bio.experience')}</motion.p>
          <motion.p {...itemReveal(3)}>{t('about.bio.previous')}</motion.p>
          <motion.p {...itemReveal(4)}>{t('about.bio.objective')}</motion.p>
        </div>

        <aside className="about-skills" aria-labelledby="technical-skills-title">
          <div className="about-skills-heading">
            <Code2 aria-hidden="true" size={25} strokeWidth={1.8} />
            <h3 id="technical-skills-title">{t('about.skills.title')}</h3>
          </div>

          <div className="about-skill-groups">
            {skillGroups.map((group, groupIndex) => (
              <motion.div className="about-skill-group" key={group.labelKey} {...itemReveal(groupIndex + 1)}>
                <h4>{t(group.labelKey)}</h4>
                <div className="about-skill-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </aside>
      </div>
    </motion.section>
  );
}

export default About;
