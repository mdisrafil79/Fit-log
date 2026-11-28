# FitLog — Workout Library

FitLog is a dark-themed workout companion for exploring strength exercises, building a daily training plan, and keeping track of saved workouts.

## Technologies

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) and [DaisyUI 5](https://daisyui.com/)
- [Lucide React](https://lucide.dev/) for icons
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications
- Workout data from the FitLog API; plan and saved items persist in browser local storage

## Key Features

1. **Workout library** — Browse exercise cards with muscle groups, duration, calorie estimates, and ratings.
2. **Workout sorting** — Reorder the current library by duration, calories, or rating.
3. **Workout details** — View equipment, difficulty, sets, reps, instructions, and other exercise information.
4. **Daily training plan** — Add up to five workouts, mark them complete, and see planned time and calories totaled.
5. **Saved workouts** — Bookmark exercises and revisit them from the My Plan page; your plan and saved list persist in this browser.

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to use FitLog.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
