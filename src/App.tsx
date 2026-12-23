import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import ThemeToggle from './components/ThemeToggle'
import DotField from './components/motion/DotField'
import { useCursorEffects } from './hooks/useCursorEffects'
import { useActiveSection } from './hooks/useActiveSection'

const navItems = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'education', labelKey: 'nav.education' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'contact', labelKey: 'nav.contact' },
]

function App() {
  const { t, i18n } = useTranslation()
  const currentLanguage = i18n.resolvedLanguage ?? i18n.language ?? 'en'
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useActiveSection(navItems.map((item) => item.id))
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  useCursorEffects()

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.documentElement.lang = currentLanguage.startsWith('fr') ? 'fr' : 'en'
    document.title = t('meta.title')

    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t('meta.title'))
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t('meta.socialDescription'))
  }, [currentLanguage, t])

  useEffect(() => {
    if (!isMobileNavOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMobileNavOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileNavOpen(false)
    }
    const desktopQuery = window.matchMedia('(min-width: 981px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileNavOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    desktopQuery.addEventListener('change', closeOnDesktop)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
      desktopQuery.removeEventListener('change', closeOnDesktop)
    }
  }, [isMobileNavOpen])

  const setLanguage = (language: 'fr' | 'en') => {
    setIsMobileNavOpen(false)
    void i18n.changeLanguage(language)
  }

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    setIsMobileNavOpen(false)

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
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'} ref={headerRef}>
          <a className="brand-mark" href="#home" aria-label={t('accessibility.home')} onClick={(event) => navigateTo(event, 'home')}>
            AE
          </a>

          <nav className="site-nav" aria-label={t('accessibility.primaryNavigation')}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : undefined}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={(event) => navigateTo(event, item.id)}
              >
                {t(item.labelKey)}
                {activeSection === item.id && (
                  <motion.span
                    className="site-nav-indicator"
                    layoutId="site-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
              </a>
            ))}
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
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-navigation"
              aria-label={t(isMobileNavOpen ? 'controls.closeMenu' : 'controls.openMenu')}
              onClick={() => setIsMobileNavOpen((isOpen) => !isOpen)}
            >
              <span className="mobile-menu-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>

          <AnimatePresence>
            {isMobileNavOpen && (
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label={t('accessibility.mobileNavigation')}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -9, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -9, scale: 0.985 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {navItems.map((item) => (
                  <a key={item.id} href={`#${item.id}`} onClick={(event) => navigateTo(event, item.id)}>
                    {t(item.labelKey)}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
      </header>

      <div id="home" className="hero-shell cursor-surface" data-cursor-surface>
        <DotField />
        <div className="site-header-spacer" aria-hidden="true" />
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
