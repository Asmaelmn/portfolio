import './About.css';

type Education = {
  school: string;
  program: string;
  period: string;
  details?: string;
};

const educationList: Education[] = [
  {
    school: 'Centrale de Lyon',
    program: 'General Engineering Program',
    period: 'Sept. 2023 – Present',
    details: 'Machine Learning, Data Analysis and Pattern Recognition, Algorithms and Reasoning, GUI Programming in C++',
  },
  {
    school: 'KTH Royal Institute of Technology',
    program: 'Double Degree — M.Sc. Applied and Computational Mathematics (Data Science track)',
    period: 'Sept. 2025 – Present',
    details: 'Statistical Learning, Time Series Analysis, Deep Learning in Data Science, Regression Analysis',
  },
  {
    school: 'Lycée Mohammed VI of Excellence',
    program: 'Intensive training in mathematics and physics (CPGE), MPSI–MP*',
    period: 'Sept. 2021 – July 2023',
  },
];

function About() {
  return (
    <section id="about">
      <h2 className="section-title">Education</h2>
      <div className="education-list">
        {educationList.map((edu) => (
          <div className="education-item" key={edu.school}>
            <div className="education-header">
              <h3>{edu.school}</h3>
              <span className="period">{edu.period}</span>
            </div>
            <p className="program">{edu.program}</p>
            {edu.details && <p className="details">{edu.details}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;