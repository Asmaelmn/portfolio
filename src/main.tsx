import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './i18n/config'

import '@fontsource-variable/figtree'
import '@fontsource/ibm-plex-mono/latin-400.css'

// Global styles
import './styles/tokens.css'
import './index.css'

import App from './App.tsx'
import { ThemeProvider } from './contexts/ThemeContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
