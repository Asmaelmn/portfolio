import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'
import LanguageToggle from './components/LanguageToggle'

function App() {
  return (
    <div className="app">
      <div className="utility-controls" aria-label="Global settings">
        <LanguageToggle />
        <ThemeToggle />
      </div>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  )
}

export default App