# GATE Aptitude Guide

Minimal Vite + React scaffold to run and build the existing `gate_aptitude.jsx` component.

Quick start

```bash
# install dependencies
npm install

# development server (hot reload)
npm run dev

# build for production
npm run build

# preview production build locally
npm run preview

# or serve the built `dist` folder on port 3000
npm run start
```

Deploy

- Vercel / Netlify: connect repository and set build command `npm run build`, publish `dist` folder.
- GitHub Pages: build locally and push `dist/` to the `gh-pages` branch or use a simple GitHub Action.

Notes

- The component `gate_aptitude.jsx` lives at the project root and is imported by `src/main.jsx` using an absolute path. You can move it into `src/` later if preferred.
