import { useEffect, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'
import { useCursorEffects } from './hooks/useCursorEffects'

function App() {
  const { t, i18n } = useTranslation()
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language ?? 'en'
  useCursorEffects()

  useEffect(() => {
    document.documentElement.lang = currentLanguage.startsWith('fr') ? 'fr' : 'en'
  }, [currentLanguage])

  const setLanguage = (language: 'fr' | 'en') => {
    void i18n.changeLanguage(language)
  }

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()

    const target = document.getElementById(sectionId)
    if (!target) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const offset = window.innerWidth <= 640 ? 20 : 32
    const top = sectionId === 'home'
      ? 0
      : Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset)

    window.history.pushState(null, '', `#${sectionId}`)
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="app-shell">
      <div id="home" className="hero-shell cursor-surface" data-cursor-surface>
        <header className="site-header">
          <a className="brand-mark" href="#home" aria-label="Asma El Mouhsine — home" onClick={(event) => navigateTo(event, 'home')}>
            AE
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#about" onClick={(event) => navigateTo(event, 'about')}>{t('nav.about')}</a>
            <a href="#education" onClick={(event) => navigateTo(event, 'education')}>{t('nav.education')}</a>
            <a href="#experience" onClick={(event) => navigateTo(event, 'experience')}>{t('nav.experience')}</a>
            <a href="#projects" onClick={(event) => navigateTo(event, 'projects')}>{t('nav.projects')}</a>
            <a href="#contact" onClick={(event) => navigateTo(event, 'contact')}>{t('nav.contact')}</a>
          </nav>

          <div className="header-controls">
            <div className="language-switch" role="group" aria-label={t('controls.language')}>
              {(['fr', 'en'] as const).map((language) => {
                const isActive = currentLanguage.startsWith(language)

                return (
                  <button
                    key={language}
                    type="button"
                    className={isActive ? 'language-option is-active' : 'language-option'}
                    onClick={() => setLanguage(language)}
                    aria-pressed={isActive}
                    lang={language}
                  >
                    {language.toUpperCase()}
                  </button>
                )
              })}
            </div>
            <ThemeToggle />
          </div>
        </header>

        <Hero />
      </div>

      <main className="page-content">
        <About />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App
