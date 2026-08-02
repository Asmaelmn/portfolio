import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app">
      <Hero
        name="Asma El Mouhsine"
        title="Engineering Student — Centrale de Lyon | Data Science, KTH"
        tagline="Passionate about machine learning, NLP and statistical modeling — seeking a final-year internship starting August 2026."
      />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  )
}

export default App