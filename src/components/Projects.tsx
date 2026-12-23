import { motion } from 'framer-motion';
import { Code2, Database, ExternalLink, FileText, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sectionMotion } from '../motion';
import SectionHeading from './SectionHeading';
import './Projects.css';

type ProjectVisualKind = 'fracture' | 'rag' | 'flora' | 'survival' | 'transformers' | 'har';

type Project = {
  titleKey: string;
  summaryKey: string;
  categoryKey: string;
  tags: string[];
  visual: ProjectVisualKind;
  demo?: string;
  repo?: string;
};

const projects: Project[] = [
  {
    titleKey: 'projects.items.fracture.title',
    summaryKey: 'projects.items.fracture.summary',
    categoryKey: 'projects.categories.academic',
    tags: ['CNN', 'Grad-CAM', 'Computer Vision'],
    visual: 'fracture',
    repo: 'https://github.com/Asmaelmn/bone_fracture_detection_from_x-ray_images',
  },
  {
    titleKey: 'projects.items.rag.title',
    summaryKey: 'projects.items.rag.summary',
    categoryKey: 'projects.categories.product',
    tags: ['RAG', 'Chroma', 'LLM', 'Streamlit'],
    visual: 'rag',
    repo: 'https://github.com/Asmaelmn/rag-student-assistant',
  },
  {
    titleKey: 'projects.items.flora.title',
    summaryKey: 'projects.items.flora.summary',
    categoryKey: 'projects.categories.product',
    tags: ['React Native', 'Expo', 'Prototype'],
    visual: 'flora',
    demo: 'https://flora-happ.vercel.app',
    repo: 'https://github.com/Asmaelmn/Flora-H_App',
  },
  {
    titleKey: 'projects.items.survival.title',
    summaryKey: 'projects.items.survival.summary',
    categoryKey: 'projects.categories.research',
    tags: ['Survival Analysis', 'Feature Engineering'],
    visual: 'survival',
  },
  {
    titleKey: 'projects.items.transformers.title',
    summaryKey: 'projects.items.transformers.summary',
    categoryKey: 'projects.categories.research',
    tags: ['CamemBERT', 'Transformers', 'Mamba'],
    visual: 'transformers',
  },
  {
    titleKey: 'projects.items.har.title',
    summaryKey: 'projects.items.har.summary',
    categoryKey: 'projects.categories.academic',
    tags: ['XGBoost', 'Signal Processing', 'ML'],
    visual: 'har',
    repo: 'https://github.com/Asmaelmn/Human_Activity_Recognition',
  },
];

const attentionStrengths = [
  0.18, 0.26, 0.52, 0.22, 0.12, 0.38, 0.16,
  0.26, 0.72, 0.32, 0.16, 0.46, 0.2, 0.12,
  0.14, 0.34, 0.86, 0.44, 0.2, 0.3, 0.18,
  0.2, 0.18, 0.38, 0.92, 0.56, 0.24, 0.14,
  0.12, 0.3, 0.2, 0.5, 0.78, 0.42, 0.22,
  0.3, 0.2, 0.16, 0.24, 0.4, 0.84, 0.36,
  0.16, 0.12, 0.3, 0.18, 0.24, 0.38, 0.7,
];

function FractureSignature() {
  return (
    <div className="project-signature project-signature--fracture" aria-hidden="true">
      <svg viewBox="0 0 560 250" role="presentation">
        <g className="fracture-bone" transform="rotate(-9 280 130)">
          <path d="M146 106C128 103 116 115 118 131c2 14 14 23 29 20l132-13-4-44-129 12Z" />
          <path d="m285 93 9 18-7 27 129-12c18-2 27-14 25-29-2-16-15-24-31-21l-125 17Z" />
          <path className="fracture-break" d="m281 91 14 19-9 11 7 17" />
        </g>
        <g className="fracture-focus">
          <circle cx="293" cy="122" r="57" />
          <path d="M233 83V65h22M333 65h22v18M355 181v18h-22M255 199h-22v-18" />
        </g>
      </svg>
    </div>
  );
}

function RagSignature() {
  return (
    <div className="project-signature project-signature--rag" aria-hidden="true">
      <div className="rag-step"><FileText size={27} strokeWidth={1.4} /><span>PDF</span></div>
      <span className="rag-link"><i /></span>
      <div className="rag-step"><Database size={28} strokeWidth={1.4} /><span>Chroma</span></div>
      <span className="rag-link"><i /></span>
      <div className="rag-step"><Sparkles size={27} strokeWidth={1.4} /><span>LLM</span></div>
    </div>
  );
}

function FloraSignature() {
  return (
    <div className="project-signature project-signature--flora" aria-hidden="true">
      <div className="flora-phone">
        <span className="flora-banner" />
        <span className="flora-card flora-card--wide" />
        <div className="flora-stats"><i /><i /><i /></div>
        <span className="flora-card" />
        <div className="flora-tabs"><i /><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

function SurvivalSignature() {
  return (
    <div className="project-signature project-signature--survival" aria-hidden="true">
      <svg viewBox="0 0 520 230" role="presentation">
        <path className="survival-axis" d="M58 33v155h410" />
        <path className="survival-curve survival-curve--primary" d="M59 43h52v12h42v16h48v10h45v22h42v14h51v17h45v25h72v20h51" />
        <path className="survival-curve survival-curve--secondary" d="M59 43h33v22h45v13h31v25h54v18h34v23h47v17h50v17h52" />
      </svg>
    </div>
  );
}

function TransformerSignature() {
  const { t } = useTranslation();

  return (
    <div className="project-signature project-signature--transformers" aria-hidden="true">
      <div className="attention-matrix">
        {attentionStrengths.map((strength, index) => (
          <span key={index} style={{ '--attention': strength } as React.CSSProperties} />
        ))}
      </div>
      <div className="transformer-result"><strong>{t('projects.visuals.accuracyValue')}</strong><span>{t('projects.visuals.accuracy')}</span></div>
    </div>
  );
}

function HarSignature() {
  return (
    <div className="project-signature project-signature--har" aria-hidden="true">
      <svg viewBox="0 0 520 230" role="presentation">
        <path className="har-wave har-wave--x" d="M36 115c15 0 18-5 29-5 13 0 15 8 27 8 14 0 14-51 30-51s18 109 35 109 17-76 34-76 18 26 35 26 15-11 32-11 18-42 34-42 19 81 35 81 17-48 33-48 17 18 33 18 18-9 34-9 17 4 48 4" />
        <path className="har-wave har-wave--y" d="M36 127c18 0 20 14 38 14s18-38 36-38 18 17 36 17 18-9 36-9 18 43 36 43 18-67 36-67 18 48 36 48 18-18 36-18 18 8 36 8 18-29 36-29 18 32 69 32" />
        <path className="har-wave har-wave--z" d="M36 137c17 0 18-7 35-7s18 21 35 21 18-61 35-61 18 39 35 39 18-15 35-15 18 5 35 5 18 30 35 30 18-52 35-52 18 42 35 42 18-12 35-12 18 5 84 5" />
      </svg>
    </div>
  );
}

function ProjectSignature({ kind }: { kind: ProjectVisualKind }) {
  switch (kind) {
    case 'fracture': return <FractureSignature />;
    case 'rag': return <RagSignature />;
    case 'flora': return <FloraSignature />;
    case 'survival': return <SurvivalSignature />;
    case 'transformers': return <TransformerSignature />;
    case 'har': return <HarSignature />;
  }
}

function Projects() {
  const { t } = useTranslation();

  return (
    <motion.section className="content-panel projects-panel" {...sectionMotion}>
      <SectionHeading id="projects" index={4} title={t('projects.sectionTitle')} />

      <div className="projects-list">
        {projects.map((project, index) => (
          <motion.article
            className={`project-row project-row--${project.visual} cursor-surface`}
            data-cursor-surface
            key={project.titleKey}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
          >
            <ProjectSignature kind={project.visual} />

            <div className="project-body">
              <span className="project-category">{t(project.categoryKey)}</span>
              <h3>{t(project.titleKey)}</h3>
              <p className="project-summary">{t(project.summaryKey)}</p>
              <div className="project-tags" aria-label={t('projects.technologies')}>
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              {(project.demo || project.repo) && (
                <div className="project-links">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} strokeWidth={1.6} />
                      {t('projects.links.demo')}
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      <Code2 size={14} strokeWidth={1.6} />
                      {t('projects.links.code')}
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;
