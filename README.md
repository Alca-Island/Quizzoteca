# Quizzoteca

A web app to create and host quiz games. Build a quiz in the editor, then run it live with players and a scoreboard.

Quizzes are stored in the browser's `localStorage`. From "My Quizzes" each quiz can be exported to a `.json` file and imported back (always as a new copy), e.g. for backups or to move quizzes between browsers.

Supported question types: Minefield, Guess Fusion, Map, Clues, Guess Song, NameList, Climb, Simple Questions, Multi Answer.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS, Zustand, Framer Motion.

## Requirements

- Node.js 20.19+ (required by Vite 7)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (by default `http://localhost:5173/Quizzoteca/`).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish `dist/` to GitHub Pages |

The app is served under the `/Quizzoteca/` base path (see `vite.config.ts`).

## Project structure

```
src/
  components/          Shared layout and UI components
  features/editor/     Quiz editor and per-type question editors
  features/play/       Game session, scoreboard and per-type game views
  features/questions/  Question type registry
  store/               Zustand store (quizzes and game state)
  types/               Quiz and game types
  hooks/, lib/, utils/ Helpers
```

## Adding a question type

1. Add the type to `QuestionType` and its interface to `Question` in `src/types/quiz.ts`.
2. Create its editor in `src/features/editor/` and its game view in `src/features/play/`.
3. Register it in `QUESTION_TYPES` in `src/features/questions/registry.tsx` (the build fails if it is missing).
