import { useTranslation } from 'react-i18next'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const { t, i18n } = useTranslation()
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language ?? 'en'

  const toggleLanguage = () => {
    void i18n.changeLanguage(currentLanguage.startsWith('fr') ? 'en' : 'fr')
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#070B16] text-[#EEF3FB]">
      <div className="ambient ambient-left" aria-hidden="true" />
      <div className="ambient ambient-right" aria-hidden="true" />
      <header className="grid h-[90px] w-full grid-cols-[1fr_auto_1fr] items-center px-6 text-[#D4DBEA] md:px-10 lg:px-16">
        <a
          className="justify-self-start text-[0.72rem] font-medium uppercase tracking-[0.42em] text-[#D4DBEA]/90 transition duration-200 hover:opacity-70"
          href="#home"
        >
          Asma El Mouhsine
        </a>
        <nav
          className="hidden items-center justify-center gap-8 text-[0.76rem] font-medium uppercase tracking-[0.35em] text-[#B9C6DA] md:flex lg:gap-12"
          aria-label="Primary"
        >
          <a className="transition duration-200 hover:opacity-60 hover:underline hover:underline-offset-[10px]" href="#home">{t('nav.home')}</a>
          <a className="transition duration-200 hover:opacity-60 hover:underline hover:underline-offset-[10px]" href="#about">{t('nav.about')}</a>
          <a className="transition duration-200 hover:opacity-60 hover:underline hover:underline-offset-[10px]" href="#experience">{t('nav.experience')}</a>
          <a className="transition duration-200 hover:opacity-60 hover:underline hover:underline-offset-[10px]" href="#projects">{t('nav.projects')}</a>
          <a className="transition duration-200 hover:opacity-60 hover:underline hover:underline-offset-[10px]" href="#contact">{t('nav.contact')}</a>
        </nav>
        <button
          type="button"
          className="justify-self-end text-[0.76rem] font-medium uppercase tracking-[0.35em] text-[#D4DBEA]/90 transition duration-200 hover:opacity-70"
          onClick={toggleLanguage}
          aria-label={currentLanguage.startsWith('fr') ? 'Switch to English' : 'Passer en français'}
          title={currentLanguage.startsWith('fr') ? 'English' : 'Français'}
        >
          FR / EN
        </button>
      </header>
      <main className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-16">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App