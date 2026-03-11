# React Anki

A flashcard app with **spaced repetition** (SM-2) for learning React concepts. Built with React 18, TypeScript, and Tailwind CSS.

## Features

- **Flashcards** — Question/answer with flip animation (click or Space)
- **SM-2 algorithm** — Intervals and ease factors for scheduling reviews
- **Ratings** — Again (1), Hard (2), Good (3), Easy (4); keyboard 1–4 when flipped
- **Progress** — Cards due today, learned count, streak
- **Deck management** — Add, edit, delete cards; filter by category
- **Categories** — Hooks, State, Props, Components, Lifecycle, Context, Refs, Effects, Rendering, Events
- **Dark/light mode** — Toggle with persistence
- **Local storage** — All data persists in the browser

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build

## Data model

Each card has: `id`, `front`, `back`, `category`, and SM-2 fields: `interval`, `easeFactor`, `repetitions`, `dueDate`. New cards start with `dueDate` today and are scheduled using the SM-2 formula after each rating.
