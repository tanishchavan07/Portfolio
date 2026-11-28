# Tanish Santosh Chavan — Developer Portfolio

A responsive, futuristic developer portfolio built with React, featuring a WebGL particle field, glassmorphism, reveal animations, verified project links, accessible navigation, and production-ready SEO metadata.

## Live Demo

https://portfolio-three-zeta-x2h9wbi2pr.vercel.app/

## Features

- Responsive dark futuristic interface with cyan/purple accents
- WebGL particle background with mobile particle limits, reduced-motion support, tab visibility pausing, shader validation, and resource cleanup
- Resume, education, experience, skills, projects, and contact sections
- Keyboard-visible focus states, skip-to-content link, semantic navigation, and accessible mobile controls
- Structured data and Open Graph/Twitter metadata

## Technology Stack

- React 19
- Create React App
- CSS3
- WebGL
- IntersectionObserver
- Vercel

## Project Structure

```text
src/
  components/WebGLField/  Optimized WebGL canvas component
  data/portfolio.js       Portfolio content and project metadata
  hooks/useReveal.js      Accessible intersection reveal hook
  App.js                  Portfolio composition and existing visual identity
  index.js                React entry point
public/
  Tanish_Chavan_Resume.pdf
```

## Local Development

```bash
npm install
npm start
```

The application runs at http://localhost:3000.

## Production Build

```bash
npm run build
npm test -- --watchAll=false
```

The optimized build is generated in `build/`.

## Deployment

Deploy the `build/` directory or connect the repository to Vercel. The canonical public domain is https://portfolio-three-zeta-x2h9wbi2pr.vercel.app/.

## Verified Project Repositories

- [Git Score](https://github.com/tanishchavan07/Git-Score)
- [EasyTrack](https://github.com/tanishchavan07/project_manager)
- [Zoo Management](https://github.com/tanishchavan07/Zoo-Management-System)

Clinic Management has a verified live deployment, but no public repository could be established, so the portfolio shows repository availability honestly rather than linking to an unrelated profile.

## Architecture Overview

The portfolio separates content data from presentation, isolates the WebGL renderer, and uses a reveal hook for reusable animation behavior. External links use `noopener`/`noreferrer`; public-facing metadata is maintained in `public/index.html`.
