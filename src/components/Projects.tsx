import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { sectionMotion } from '../motion';
import './Projects.css';

type Project = {
  titleKey: string;
  descriptionKeys: string[];
  category: string;
};

const projects: Project[] = [
  {
    titleKey: 'projects.items.fracture.title',
    category: 'Academic',
    descriptionKeys: [
      'projects.items.fracture.bullets.modeling',
      'projects.items.fracture.bullets.preprocessing',
      'projects.items.fracture.bullets.augmentation',
    ],
  },
  {
    titleKey: 'projects.items.rag.title',
    category: 'Product / AI',
    descriptionKeys: [
      'projects.items.rag.bullets.rag',
      'projects.items.rag.bullets.faiss',
      'projects.items.rag.bullets.llm',
      'projects.items.rag.bullets.streamlit',
    ],
  },
  {
    titleKey: 'projects.items.survival.title',
    category: 'Research',
    descriptionKeys: [
      'projects.items.survival.bullets.challenge',
      'projects.items.survival.bullets.modeling',
      'projects.items.survival.bullets.features',
    ],
  },
  {
    titleKey: 'projects.items.transformers.title',
    category: 'Research',
    descriptionKeys: [
      'projects.items.transformers.bullets.sentiment',
      'projects.items.transformers.bullets.complexity',
    ],
  },
  {
    titleKey: 'projects.items.har.title',
    category: 'Academic',
    descriptionKeys: [
      'projects.items.har.bullets.preprocessing',
      'projects.items.har.bullets.models',
    ],
  },
];

function Projects() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel projects-panel" id="projects" {...sectionMotion}>
      <div className="section-heading">
        <p className="section-label">03</p>
        <h2 className="section-title">{t('projects.sectionTitle')}</h2>
      </div>

      <p className="projects-intro">
        {t('projects.intro', 'A selected set of projects, from first model to shipped interface.')}
      </p>

      <div className="projects-list">
        {projects.map((project, index) => (
          <motion.div
            className="project-row"
            key={project.titleKey}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
          >
            <div className="project-meta">
              <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-content">
              <h3>{t(project.titleKey)}</h3>
              <ul>
                {project.descriptionKeys.map((lineKey) => (
                  <li key={lineKey}>{t(lineKey)}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;