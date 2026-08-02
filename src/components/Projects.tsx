import './Projects.css';

type Project = {
  title: string;
  description: string[];
  tech?: string[];
};

const projects: Project[] = [
  {
    title: 'Bone Fracture Detection — Computer Vision',
    description: [
      'Developed CNN and SVM models for automated fracture diagnosis',
      'Designed preprocessing pipeline (inpainting, cropping, normalization)',
      'Improved robustness through data augmentation',
    ],
  },
  {
    title: 'RAG PDF Chatbot (Student Assistant)',
    description: [
      'Built a Retrieval-Augmented Generation system to answer questions from user-uploaded PDFs',
      'Implemented document parsing, chunking, and semantic search using FAISS',
      'Integrated an LLM to generate context-aware answers with source citations',
      'Developed an interactive web interface using Streamlit',
    ],
  },
  {
    title: 'Survival Analysis for Acute Myeloid Leukemia',
    description: [
      'Challenge Data ENS by QRT',
      'Applied statistical modeling for risk prediction and decision support',
      'Feature engineering on clinical and genomic variables',
    ],
  },
  {
    title: 'Transformer Architectures and NLP Research',
    description: [
      'Built a sentiment analysis model using CamemBERT — 95.91% accuracy on French movie reviews',
      'Analyzed computational complexity differences between Transformers and Mamba architectures',
    ],
  },
  {
    title: 'Human Activity Recognition (Wearable Sensors)',
    description: [
      'Designed signal preprocessing and time-domain feature engineering',
      'Trained and compared Logistic Regression, Random Forest, and XGBoost models',
    ],
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <ul>
              {project.description.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;