# Student Planner

Student Planner is a responsive task-management application built with Angular, Ionic, and Capacitor. It helps students organize assignments, exams, and study activities by subject, due date, and priority.

## Features

- Add, edit, complete, and delete tasks
- Assign a subject, due date, and priority to each task
- Filter tasks by all, pending, completed, or overdue
- Search tasks by title or subject
- View pending, completed, and overdue task totals
- Persist tasks automatically in browser local storage
- Sort tasks by due date

## Tech Stack

- Angular 22
- Ionic 9
- Angular Standalone Components
- TypeScript
- SCSS
- Capacitor 9
- Playwright
- Vitest

## Prerequisites

- Node.js 20 or later
- npm
- Ionic CLI (optional)

## Getting Started

1. Open a terminal in the project directory:

   ```bash
   cd project
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open the local URL displayed by Angular, usually `http://localhost:4200`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular/Ionic development server |
| `npm run build` | Create a production build in `www/` |
| `npm run watch` | Rebuild continuously in development mode |
| `npm run lint` | Run ESLint, e2e type checking, and Prettier checks |
| `npm run lint:fix` | Apply ESLint and Prettier fixes |
| `npm run test:unit` | Run unit tests once |
| `npm run test:unit:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm test` | Run unit and end-to-end tests |

## Project Structure

```text
src/
  app/
    home/
      home.page.ts       # Task planner page and UI behavior
      home.page.html     # Task planner template
      home.page.scss     # Page styles
    services/
      task.ts            # Task model and local-storage service
    app.routes.ts        # Application routes
  assets/                # Static assets
  theme/                 # Ionic theme variables
  global.scss            # Global styles
  main.ts                # Application entry point
```

## Data Storage

Tasks are stored in the browser under the `student-planner-tasks` local-storage key. The data remains available across reloads in the same browser and origin. Clearing browser storage removes the saved tasks.

## Capacitor

The project includes a basic Capacitor configuration:

- App ID: `io.ionic.starter`
- App name: `project`
- Web directory: `www`

After building the web app, the generated `www/` directory can be used with Capacitor:

```bash
npm run build
npx cap sync
```
