# Asma El Mouhsine — Portfolio

A bilingual, responsive portfolio for data scientist Asma El Mouhsine. The site presents her profile, education, experience, selected projects, and contact details in an aubergine visual system with light and dark themes.

## Features

- English and French content with saved language preference
- Animated light/dark theme switch with saved theme preference
- Responsive single-page layout and precise section navigation
- Subtle cursor glow, interactive borders, and magnetic buttons
- Reduced-motion support and semantic section structure
- Downloadable CV entry point and direct contact links

## Stack

- React 19 and TypeScript
- Vite 8 with React Compiler
- Framer Motion
- i18next and react-i18next
- Figtree and IBM Plex Mono via Fontsource
- Lucide and React Icons

## Local development

Node.js 20.19 or newer is required.

```bash
npm ci
npm run dev
```

Vite prints the local URL when the development server starts. The default is usually `http://localhost:5173`.

## Available commands

```bash
npm run dev      # Start the development server
npm run lint     # Run ESLint
npm run build    # Type-check and create the production build
npm run preview  # Preview the production build locally
```

## Content updates

- Edit English copy in `src/i18n/en.json` and French copy in `src/i18n/fr.json`.
- Update contact destinations in `src/components/Contact.tsx`.
- Replace `public/resume.pdf` with the final CV before deployment; the committed file is only a placeholder.
- Adjust colors, typography, and shared spacing in `src/styles/tokens.css`.

Production files are generated in `dist/` by `npm run build` and are not committed.
