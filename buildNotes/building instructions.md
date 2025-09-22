# Building Instructions for `mdl-dev-test`

This document provides step-by-step instructions for building, running, and maintaining the `mdl-dev-test` React + Vite project.

---

## Prerequisites
- Node.js and npm installed (npm version: 11.6.0 recommended)
- All dependencies installed via npm

---

## Setup & Install
1. Navigate to the project directory:
   ```bash
   cd /workspaces/potential-octo-lamp/starter/mdl-dev-test
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Development Server
- Start the development server:
  ```bash
  npm run dev
  ```
- Access the app locally at: `http://localhost:5173/`
- Use `--host` to expose on the network

---

## Build for Production
- Build the project:
  ```bash
  npm run build
  ```
- Output will be in the `dist` folder

---

## Linting
- Run ESLint to check code quality:
  ```bash
  npm run lint
  ```

---

## Troubleshooting & Error Handling
- If you encounter missing file errors (e.g., `/src/main.jsx`), ensure all entry points exist
- For vulnerabilities, run:
  ```bash
  npm audit fix
  ```
- For permission errors during global installs, use elevated privileges or check directory permissions

---

## Updating npm
- To update npm globally:
  ```bash
  npm install -g npm@11.6.0
  ```
- Confirm version:
  ```bash
  npm -v
  ```

---



## API Key
- For external API access, use the following key:
  -  You can obtain the API key from the project's `.env.local` file or your instructor

## Local Development & Deployment
- **Local:**
  - Run `npm run dev`; Vite will read `.env.local` for the API key.
- **CI/Production (Vercel/Netlify/etc.):**
  - Set an environment variable named `VITE_MDL_API_KEY` in the hosting dashboard.
  - Do not hardcode the key in source code.

## Postman Tip (Optional)
- To reset sample data during testing, call:
  - `POST https://6m2pz3cx95.execute-api.eu-west-2.amazonaws.com/movies/reset`
  - Add header: `x-api-key: YOUR_API_KEY`

---

See `currentState.md` for a full project overview
See `BuildProces.md` and `ErrorHandling.md` for logs and troubleshooting

_Last updated: September 21, 2025_
