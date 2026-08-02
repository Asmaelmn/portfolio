import './App.css'
import Hero from './components/Hero'

function App() {
  return (
    <div className="app">
      <Hero
        name="Asma El Mouhsine"
        title="Élève ingénieure généraliste — Centrale de Lyon | Double diplôme Data Science, KTH Royal Institute of Technology"
        tagline="Passionnée par le machine learning, le NLP et la modélisation statistique — à la recherche d'un stage de fin d'études à partir de septembre 2026."
      />
    </div>
  )
}

export default App