# CampusAI

<p align="center">
  <strong>A focused workspace for university life.</strong><br />
  Organize your subjects and build a more intentional study routine.
</p>

<p align="center">
  <a href="https://github.com/dionstacey03-dev/CampusAI">Repository</a>
  ·
  <a href="https://github.com/dionstacey03-dev/CampusAI/issues">Issues</a>
</p>

---

## Overview

CampusAI is a student-focused dashboard designed to bring study-related tools into one place. The project is being developed incrementally, starting with a responsive interface and subject management before expanding into planner, assignment, exam, and AI-powered study workflows.

> **Project status:** Early development. Some screens are currently placeholders, and the application does not yet have a backend or user accounts.

## Features

### Available now
- **Responsive dashboard** with navigation for desktop and mobile.
- **Subject management** to add, edit, and delete subjects.
- **Browser persistence** for subject data using local storage.
- **Dynamic subject count** on the dashboard based on saved subjects.
- **Responsive mobile navigation** with safe-area spacing.

### In progress / planned
- Study planner and calendar workflows.
- Assignment tracking and deadlines.
- Exam scheduling and revision planning.
- StudyLens learning tools.
- AI study assistant.

Dashboard values for assignments, exams, and study streaks are not yet connected to real data and are shown as unavailable.

## Tech stack

| Technology | Purpose |
| --- | --- |
| React 19 | UI components |
| Vite | Development server and production build |
| React Router 7 | Client-side routing |
| JavaScript (ES modules) | Application logic |
| CSS | Styling and responsive layout |
| oxlint | Code linting |

## Getting started

### Prerequisites

- Node.js (a current version compatible with the installed Vite release)
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/dionstacey03-dev/CampusAI.git
cd CampusAI
npm ci
```

### Run the development server

```bash
npm run dev
```

Open the local address printed in your terminal. Vite commonly uses:

```text
http://localhost:5173
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run oxlint |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |

Before submitting changes, run:

```bash
npm run lint
npm run build
```

## Data and limitations

- Subject information is saved in the browser's local storage.
- Data is local to the browser and device; it is not synchronized across devices.
- Clearing browser site data may remove saved subjects.
- Authentication, cloud storage, and a backend API are not implemented yet.
- Planner, assignment, exam, StudyLens, and AI Assistant capabilities are still under development.

## Roadmap

- [x] Responsive navigation foundation
- [x] Create, edit, and delete subjects
- [x] Display the saved subject count
- [ ] Build a functional study planner
- [ ] Add assignment management and deadline tracking
- [ ] Add exam schedules and revision planning
- [ ] Connect dashboard metrics to real study data
- [ ] Design and implement backend persistence and account sync
- [ ] Introduce AI study features when the core workflows are ready

## Contributing

CampusAI is an evolving project. If you'd like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and keep them focused.
4. Run lint and build checks.
5. Open a pull request with a clear summary and testing notes.

For bugs or feature ideas, please open an [issue](https://github.com/dionstacey03-dev/CampusAI/issues).

## Author

**Dion Stacey Sellar**  
[GitHub](https://github.com/dionstacey03-dev)

---

<p align="center">
  Made to make student life a little more organized.
</p>
