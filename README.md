# jobs

A modern full-stack **job board** application.

- **Frontend** — React + TypeScript + Vite (`web/`)
- **Backend** — Node.js + Express + SQLite via better-sqlite3 (`server/`)
- **Monorepo** — npm workspaces

Browse open roles, search, post a job, and apply — all backed by a real REST API and a SQLite database.

## Quick start

```bash
npm install      # install all workspace dependencies
npm run seed     # populate the database with sample jobs (idempotent)
npm run dev      # start the API (:3001) and the web app (:5173) together
```

Then open http://localhost:5173.

The Vite dev server proxies `/api/*` to the Express backend on port `3001`, so the two run seamlessly together in development.

## Scripts

Run from the repository root:

| Command | Description |
| --- | --- |
| `npm install` | Install dependencies for every workspace |
| `npm run seed` | Seed the database with sample jobs (skips if data exists) |
| `npm run dev` | Start API + web dev servers concurrently |
| `npm run dev:server` | Start only the Express API (port `3001`) |
| `npm run dev:web` | Start only the Vite web app (port `5173`) |
| `npm run build` | Type-check + build both workspaces |
| `npm run typecheck` | Type-check both workspaces |

## API

Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/jobs` | List jobs (optional `?q=` search) |
| `GET` | `/api/jobs/:id` | Get a single job |
| `POST` | `/api/jobs` | Create a job (`title`, `company`, `location` required) |
| `GET` | `/api/jobs/:id/applications` | List applications for a job |
| `POST` | `/api/jobs/:id/applications` | Apply to a job (`name`, `email` required) |

The database file lives at `server/data/jobs.db` by default (override with `DATABASE_PATH`). It is git-ignored — application data is runtime state.

## Project layout

```
.
├── server/          # Express + SQLite REST API
│   └── src/
│       ├── db.ts    # SQLite schema + connection
│       ├── index.ts # API routes
│       └── seed.ts  # sample data seeder
├── web/             # Vite + React frontend
│   └── src/
│       ├── App.tsx  # UI (browse, search, post, apply)
│       └── api.ts   # typed API client
└── package.json     # npm workspaces + top-level scripts
```
