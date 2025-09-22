# Current State of `mdl-dev-test`

---

## Overview
- **Project Name:** mdl-dev-test
- **Type:** React + Vite project
- **Location:** `/workspaces/potential-octo-lamp/starter/mdl-dev-test`
- **Status:** Active, under development

---


## Directory Structure
- `.DS_Store` (system file)
- `.gitignore` (git config)
- `README.md` (project info)
- `eslint.config.js` (ESLint config)
- `index.html` (main HTML entry)
- `node_modules/` (installed packages)
- `package-lock.json` (npm lock file)
- `package.json` (npm config)
- `vite.config.js` (Vite config)
- `src/`
  - `App.jsx`
  - `main.jsx`
  - `index.css`
  - `components/`
    - `FiltersBar.jsx`
    - `MoviesTable.jsx`
    - `RatingStars.jsx`
    - `SortSelect.jsx`
    - `WatchlistTable.jsx`
  - `data/`
    - `movieList.js`
  - `lib/`
    - `api.js`
  - `routes/`
    - `MoviesPage.jsx`
    - `MovieDetailPage.jsx`
  - `state/`
    - `useWatchlist.js`

### `node_modules/` contains:
- Many subfolders for dependencies, including React, Vite, ESLint, and plugins

---


## Key Files & Content

### README.md
Minimal setup for React in Vite with HMR and ESLint rules. Mentions official plugins:
- `@vitejs/plugin-react` (Babel)
- `@vitejs/plugin-react-swc` (SWC)

### package.json
- **Scripts:**
  - `dev`: vite
  - `build`: vite build
  - `lint`: eslint .
  - `preview`: vite preview
- **Dependencies:**
  - `react`, `react-dom`
- **DevDependencies:**
  - ESLint, Vite, React plugins, globals

### vite.config.js
- Uses Vite with React plugin
- Exports config with plugins: `[react()]`

### eslint.config.js
- ESLint config for JS/JSX
- Uses plugins: react, react-hooks, react-refresh
- Ignores `dist` folder
- Sets React version to 18.3

### src/lib/api.js
- API client for movie data, rating, and reviews using API key from `.env.local`.

### src/routes/MoviesPage.jsx
- Fetches movies using React Query and API client.

### src/routes/MovieDetailPage.jsx
- Updates rating and posts reviews using React Query mutations and API client.

### .env.local
- Stores API key: `VITE_MDL_API_KEY=938d28b5-95fd-45ad-b69c-a8f89a96714b`

### .gitignore
- Ignores `.env` and `.env.*` files for security.

---


## Recent Build & Error Handling Notes
- See `buildNotes/BuildProces.md` and `buildNotes/ErrorHandling.md` for:
  - npm install and audit logs
  - Vite run output
  - Error logs (missing files, permission issues)
  - npm version confirmation (11.6.0)
  - API key setup and usage

---


## Known Issues & Actions
- All required files and folders for Exercise 1 are present and implemented
- API key is set up and used securely
- All vulnerabilities fixed after `npm audit fix`
- npm updated to 11.6.0 (with some permission warnings)

---


src/

## Exercise 1 — Pure React + Vite (no external libs)

### 0) Minimal App Scaffold
All required files and folders have been created and implemented under `/src/`:

```
src/
  App.jsx
  main.jsx
  index.css
  components/
    FiltersBar.jsx
    MoviesTable.jsx
    RatingStars.jsx
    SortSelect.jsx
    WatchlistTable.jsx
  data/
    movieList.js
  lib/
    api.js
  routes/
    MoviesPage.jsx
    MovieDetailPage.jsx
  state/
    useWatchlist.js
```

---

This file should be updated with every change, including:
- New files/folders added
- Dependency updates
- Build/run/audit results
- Error handling and troubleshooting
- Configuration changes

_Last updated: September 21, 2025_
