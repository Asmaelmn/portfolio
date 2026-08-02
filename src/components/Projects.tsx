import { useTranslation } from 'react-i18next';
import './Projects.css';

type Project = {
  titleKey: string;
  descriptionKeys: string[];
};

const projects: Project[] = [
  {
    titleKey: 'projects.items.fracture.title',
    descriptionKeys: [
      'projects.items.fracture.bullets.modeling',
      'projects.items.fracture.bullets.preprocessing',
      'projects.items.fracture.bullets.augmentation',
    ],
  },
  {
    titleKey: 'projects.items.rag.title',
    descriptionKeys: [
      'projects.items.rag.bullets.rag',
      'projects.items.rag.bullets.faiss',
      'projects.items.rag.bullets.llm',
      'projects.items.rag.bullets.streamlit',
    ],
  },
  {
    titleKey: 'projects.items.survival.title',
    descriptionKeys: [
      'projects.items.survival.bullets.challenge',
      'projects.items.survival.bullets.modeling',
      'projects.items.survival.bullets.features',
    ],
  },
  {
    titleKey: 'projects.items.transformers.title',
    descriptionKeys: [
      'projects.items.transformers.bullets.sentiment',
      'projects.items.transformers.bullets.complexity',
    ],
  },
  {
    titleKey: 'projects.items.har.title',
    descriptionKeys: [
      'projects.items.har.bullets.preprocessing',
      'projects.items.har.bullets.models',
    ],
  },
];

function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects">
      <h2 className="section-title">{t('projects.sectionTitle')}</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.titleKey}>
            <h3>{t(project.titleKey)}</h3>
            <ul>
              {project.descriptionKeys.map((lineKey) => (
                <li key={lineKey}>{t(lineKey)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;