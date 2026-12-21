# hackernews-web

React frontend for [hackernews-crawler](../hackernews-crawler). Pick a filter, see the filtered
Hacker News front page, and watch the usage stats update.

Built with Vite, React and TypeScript. Tests use Vitest and Testing Library.

## Run

Start the frontend (port 5173):

```bash
npm install
npm run dev
```

Open http://localhost:5173.

The app calls the deployed API at `https://bkw0mbwx49.execute-api.us-east-1.amazonaws.com` directly
(it sends CORS headers). Set `VITE_API_URL` to use another one, e.g. a local crawler:
`VITE_API_URL=http://localhost:8000 npm run dev`.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | dev server |
| `npm test` | run tests once (no API needed) |
| `npm run build` | type-check and build to `dist/` |
| `npm run lint` | oxlint |

## Structure

| Path | Contains |
|---|---|
| `src/api/` | typed API client (`/filters`, `/entries`, `/stats`) |
| `src/components/` | `FilterSelector`, `EntriesTable`, `StatsPanel` |
| `src/App.tsx` | page state: selected filter, entries, stats, errors |
