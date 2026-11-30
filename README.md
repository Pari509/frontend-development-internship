# Frontend Development Internship — Final Project Repository

This repository contains the two assigned frontend-development projects. Each project is an independent application/package with its own dependencies and setup instructions.

## Projects

### FE-01 — Real-Time Trading / Operations Dashboard
**Folder:** `FE-01-Real-Time-Operations-Dashboard/`

A real-time market operations dashboard built with Next.js, React, TypeScript, D3.js, AG Grid, Zustand, Web Workers and dnd-kit. It includes a simulated streaming feed, batched state updates, a draggable/persisted widget layout, live price visualization, an instrument grid, threshold alerts and worker-based analytics.

### FE-02 — Enterprise Design System and Component Platform
**Folder:** `FE-02-Enterprise-Design-System/`

A React + TypeScript component-library project with a 48-item component inventory, design tokens, light/dark theme styling, Storybook stories/configuration, tests and library build configuration.

## Requirements

- Node.js 20 LTS (recommended)
- npm 10+
- Git

## Run FE-01

```bash
cd FE-01-Real-Time-Operations-Dashboard
npm install
npm run dev
```

Open the local URL printed by Next.js (normally `http://localhost:3000`). For a production build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

## Run FE-02

```bash
cd FE-02-Enterprise-Design-System
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Other commands:

```bash
npm run typecheck
npm test
npm run build
npm run storybook
npm run build:lib
```

## Documentation

- `docs/FINAL-SUBMISSION-GUIDE.md` — GitHub upload and final form guidance.
- `docs/10-MINUTE-PRESENTATION.md` — combined presentation outline.
- `docs/REVIEWER-NOTES.md` — concise reviewer-facing project summary.
- Each project has its own README and `docs/` folder with architecture, API/component, test, accessibility, performance and reflection material.

## Important verification note

The source code and documentation are provided in this archive. Dependency installation and production builds were **not verified in this environment**. Run the commands above on your computer, fix any environment-specific issues, and only then submit the public GitHub repository. Do not claim accessibility audits, screen-reader testing, Chromatic runs, live deployments or performance gains unless you have actually completed and recorded them. Templates are provided for recording genuine results.

## Suggested repository name

`frontend-development-internship`
