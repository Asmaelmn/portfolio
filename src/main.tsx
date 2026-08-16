import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './i18n/config'

// Fonts
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'

import '@fontsource/fraunces/300.css'
import '@fontsource/fraunces/300-italic.css'

import '@fontsource/ibm-plex-mono/400.css'

// Global styles
import './styles/tokens.css'
import './styles/layout.css'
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