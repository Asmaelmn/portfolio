import './Experience.css';

function Experience() {
  return (
    <section id="experience">
      <h2 className="section-title">Experience</h2>
      <div className="experience-item">
        <div className="experience-header">
          <div>
            <h3>Junior Data Analyst</h3>
            <p className="company">Galileo Global Education — Paris</p>
          </div>
          <span className="period">May 2025 – Aug. 2025</span>
        </div>
        <ul className="experience-list">
          <li>Cleaned and automated large-scale alumni survey data pipelines using Python and Streamlit</li>
          <li>Designed NLP preprocessing pipelines using regex, fuzzy matching, and transformer-based embeddings</li>
          <li>Contributed to InsertML, a data science project with Mazars, to predict alumni career outcomes</li>
          <li>Conducted extensive EDA and feature engineering to support modeling and strategic insights</li>
          <li>Delivered production-ready code using Git, CI/CD, pytest and code quality tools</li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;