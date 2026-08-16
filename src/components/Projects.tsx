import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { sectionMotion } from '../motion';
import './Projects.css';

type Project = {
  titleKey: string;
  descriptionKeys: string[];
  categoryKey: string;
  tags: string[];
};

const projects: Project[] = [
  {
    titleKey: 'projects.items.fracture.title',
    categoryKey: 'projects.categories.academic',
    tags: ['CNN', 'SVM', 'Computer Vision'],
    descriptionKeys: [
      'projects.items.fracture.bullets.modeling',
      'projects.items.fracture.bullets.preprocessing',
      'projects.items.fracture.bullets.augmentation',
    ],
  },
  {
    titleKey: 'projects.items.rag.title',
    categoryKey: 'projects.categories.product',
    tags: ['RAG', 'FAISS', 'LLM', 'Streamlit'],
    descriptionKeys: [
      'projects.items.rag.bullets.rag',
      'projects.items.rag.bullets.faiss',
      'projects.items.rag.bullets.llm',
      'projects.items.rag.bullets.streamlit',
    ],
  },
  {
    titleKey: 'projects.items.survival.title',
    categoryKey: 'projects.categories.research',
    tags: ['Survival Analysis', 'Feature Engineering'],
    descriptionKeys: [
      'projects.items.survival.bullets.challenge',
      'projects.items.survival.bullets.modeling',
      'projects.items.survival.bullets.features',
    ],
  },
  {
    titleKey: 'projects.items.transformers.title',
    categoryKey: 'projects.categories.research',
    tags: ['CamemBERT', 'Transformers', 'Mamba'],
    descriptionKeys: [
      'projects.items.transformers.bullets.sentiment',
      'projects.items.transformers.bullets.complexity',
    ],
  },
  {
    titleKey: 'projects.items.har.title',
    categoryKey: 'projects.categories.academic',
    tags: ['XGBoost', 'Signal Processing', 'ML'],
    descriptionKeys: [
      'projects.items.har.bullets.preprocessing',
      'projects.items.har.bullets.models',
    ],
  },
];

function Projects() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel projects-panel" {...sectionMotion}>
      <div className="section-heading" id="projects">
        <h2 className="section-title">{t('projects.sectionTitle')}</h2>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <motion.article
            className="project-row cursor-surface"
            data-cursor-surface
            key={project.titleKey}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
          >
            <div className="project-meta">
              <span className="project-category">{t(project.categoryKey)}</span>
            </div>
            <div className="project-content">
              <h3>{t(project.titleKey)}</h3>
              <ul>
                {project.descriptionKeys.map((lineKey) => (
                  <li key={lineKey}>{t(lineKey)}</li>
                ))}
              </ul>
              <div className="project-tags" aria-label={t('projects.technologies')}>
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;
