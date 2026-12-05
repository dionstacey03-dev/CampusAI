# CampusAI

<p align="center">
  <strong>Your focused workspace for university life.</strong><br />
  Organize subjects, track coursework, and build a more intentional study routine.
</p>

<p align="center">
  <a href="https://github.com/dionstacey03-dev/CampusAI">Repository</a>
  ·
  <a href="https://github.com/dionstacey03-dev/CampusAI/issues">Issues</a>
</p>

---

## Overview

CampusAI is a responsive student workspace built with React and Vite. It brings subject management and coursework tracking into a single interface, with additional study tools planned as the project evolves.

> **Current status:** Frontend application in active development. Subject and assignment data are stored locally in the browser. There is no backend, authentication, cloud sync, or live AI integration yet.

## Available features

- Responsive dashboard with desktop sidebar and mobile bottom navigation.
- Create, edit, and delete university subjects.
- Persist subject data in browser local storage.
- Create, edit, delete, complete, and filter assignments.
- Track due dates, priorities, notes, and overdue coursework.
- Dashboard summaries and upcoming deadlines derived from saved browser data.
- Study Planner with editable sessions, subject selection, duration totals, and upcoming/past filters.
- Exam Centre with subject-linked exam records, revision topics, venue details, and live countdowns.
- StudyLens local TXT/Markdown/CSV reader with editable extracted text and a quick outline.
- Offline study helper with revision structures, active-recall prompts, and flashcard templates.
- Defensive normalization for malformed or legacy subject storage.

## Planned modules

- Calendar integration and recurring study sessions.
- PDF/DOCX document parsing and AI-powered StudyLens analysis.
- Secure AI study assistant backend integration.
- Authentication and cross-device synchronization.

These modules are not represented as working features until their functionality is implemented.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 | User interface |
| Vite | Development server and production build |
| React Router 7 | Client-side routing |
| JavaScript (ES modules) | Application logic |
| CSS | Responsive visual system |
| oxlint | Linting |
| Node.js test runner | Unit tests |

## Getting started

### Requirements

- Node.js compatible with the installed Vite release
- npm

### Install

```bash
git clone https://github.com/dionstacey03-dev/CampusAI.git
cd CampusAI
npm ci
```

### Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (commonly `http://localhost:5173`).

## Quality checks

```bash
npm run lint
npm run test
npm run build
```

GitHub Actions runs these checks for pushes to `main` and pull requests targeting `main`.

## Deployment

CampusAI is a static Vite application and can be deployed to Vercel.

- **Framework preset:** Vite
- **Root directory:** repository root
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm ci`

The included `vercel.json` rewrite supports React Router routes on direct navigation and refresh. No environment variables are required for the current frontend-only version.

## Data and privacy notes

- Subjects and assignments are stored in the current browser's local storage.
- Data does not sync between browsers or devices.
- Clearing site data can remove locally stored records.
- Do not store passwords, sensitive personal information, or confidential academic records in this frontend-only build.
- A future AI integration must keep provider API keys on a server, never in browser code.

## Project roadmap

- [x] Responsive desktop and mobile navigation
- [x] Subject create, edit, and delete
- [x] Assignment create, edit, delete, and completion
- [x] Assignment filters and due-date labels
- [x] Automated lint, unit-test, and production-build checks
- [x] Local study planner and session tracking
- [x] Exam schedule and countdowns
- [x] Local StudyLens text outline
- [x] Offline study helper
- [ ] Secure AI assistant backend and generated responses
- [ ] PDF/DOCX document processing
- [ ] Authentication and cloud persistence

## Contributing

1. Fork the repository.
2. Create a focused feature branch.
3. Make and test your changes.
4. Run lint, tests, and the production build.
5. Open a pull request with a clear summary and validation notes.

Report bugs or suggest improvements through [GitHub Issues](https://github.com/dionstacey03-dev/CampusAI/issues).

## Author

**Dion Stacey Sellar** · [GitHub](https://github.com/dionstacey03-dev)
