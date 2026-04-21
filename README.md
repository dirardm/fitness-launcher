# Fitness Launcher

The Fitness Launcher is the home screen for the **Fitness Analytics Suite** — a collection of three locally-hosted React fitness apps. It provides a single dashboard where you can see at a glance which apps are currently running, launch them directly in a new tab, and track when you last opened each one. Built with a Catppuccin Mocha dark theme, MUI v9 components, and Framer Motion animations, it is designed to be the first tab you open before a workout.

---

## How it works

The launcher polls `http://localhost:{port}` for each app every **10 seconds** using a `fetch` request with `mode: 'no-cors'`. If the request resolves, the app is marked **🟢 Running** and the Launch button becomes active. If the request throws a network error (no server listening on that port), the app is marked **🔴 Offline** and the button is disabled. Last-launched timestamps are written to `localStorage` per app and displayed on each card.

---

## Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later

---

## Getting started

Install dependencies and start the launcher:

```bash
cd ~/Projects/fitness-tools/apps/react/fitness-launcher
npm install
npm run dev -- --port 5170
```

Open [http://localhost:5170](http://localhost:5170) in your browser.

---

## Starting all apps

A convenience script starts all four apps simultaneously on their fixed ports:

```bash
~/bin/start_fitness_apps.sh
```

This launches each Vite dev server as a background process and prints the local URLs. To stop all four servers at once:

```bash
kill $(lsof -ti:5170,5173,5174,5175)
```

The script source is at `~/bin/start_fitness_apps.sh`. Make sure it is executable:

```bash
chmod +x ~/bin/start_fitness_apps.sh
```

---

## App registry

| App | Port | Description | Source |
|---|---|---|---|
| Z2 Workout Analytics | 5173 | Track and analyze Zone 2 cardio workouts | [github.com/dirardm/z2-workout-analytics](https://github.com/dirardm/z2-workout-analytics) |
| Incline Workout Tracker | 5174 | Log and monitor incline treadmill sessions | [github.com/dirardm/incline-workout-tracker](https://github.com/dirardm/incline-workout-tracker) |
| Fitness Dashboard | 5175 | Unified view of all your fitness metrics | [github.com/dirardm/fitness-dashboard](https://github.com/dirardm/fitness-dashboard) |
| Fitness Launcher *(this app)* | 5170 | Home screen for the suite | — |

---

## Tech stack

| Technology | Version | Role |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Type safety |
| MUI | v9 | Component library |
| Framer Motion | latest | Animations |
| Vite | 8 | Dev server and bundler |

---

## Theming

The app uses the [Catppuccin Mocha](https://github.com/catppuccin/catppuccin) color palette, applied via a custom MUI theme in `src/theme.ts`.

| Token | Hex | Usage |
|---|---|---|
| Base | `#1e1e2e` | Page background |
| Surface 0 | `#313244` | Card borders, dividers |
| Text | `#cdd6f4` | Primary text |
| Mauve | `#cba6f7` | Accent, buttons, gradient |
| Red | `#f38ba8` | Offline status chip |
| Green | `#a6e3a1` | Running status chip |

---

## Project structure

```
fitness-launcher/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   └── AppCard.tsx       # Card UI with status chip and launch button
│   ├── hooks/
│   │   ├── useAppStatus.ts   # Polls localhost port every 10s
│   │   └── useLastLaunched.ts# Persists launch timestamps in localStorage
│   ├── App.tsx               # Hero header + responsive card grid
│   ├── apps.config.ts        # Single source of truth for app metadata
│   ├── index.css             # Global reset
│   ├── main.tsx              # React entry point
│   └── theme.ts              # Catppuccin Mocha MUI theme
├── index.html
├── package.json
├── tsconfig.app.json
└── vite.config.ts
```

---

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server (default port 5173, use `-- --port 5170` for launcher) |
| `npm run build` | Type-check and produce a production build in `dist/` |
| `npm run lint` | Run ESLint across all source files |
| `npm run preview` | Serve the production build locally for inspection |

---

## Data privacy

The Fitness Launcher operates entirely on your local machine. Status checks are plain HTTP requests to `localhost` — no data is collected, transmitted, or stored anywhere outside your browser. The only persistent state is the per-app last-launched timestamp written to your browser's `localStorage`.

---

## Screenshots

> _Add screenshots here once the UI is finalized._

| View | Screenshot |
|---|---|
| All apps running | *(coming soon)* |
| Mixed status | *(coming soon)* |
| All apps offline | *(coming soon)* |

---

## ⚠️ Disclaimer
Use this application at your own risk. The authors and contributors are not responsible for any injuries, health issues, data loss, or damages arising from the use of this software. Always consult a qualified professional before making health or fitness decisions based on this app's output.
