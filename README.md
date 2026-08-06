# Applicant Agent — Frontend

React + Vite dashboard for the AI Job Application Agent backend.

## Setup

```bash
npm install
npm run dev
```

Runs at http://localhost:5173 and expects the FastAPI backend at
http://127.0.0.1:8000 (see `src/api/client.js` to change this).

## Architecture

- `src/api/` — axios instance + typed API calls (`getApplications`,
  `generateApplication`). Components never call axios directly, only
  through this layer.
- `src/hooks/useApplications.js` — owns the applications list, loading,
  and error state. This is the entire state management layer; no Redux
  needed given the shallow data flow (one list, consumed by a few
  components).
- `src/components/` — one folder per component, each with its own CSS
  module.
- `src/pages/DashboardPage.jsx` — composes everything together.

## Design

"Agent control room" concept: deep ink-navy console aesthetic with a
signal-cyan accent, monospace type for all data (scores, dates, URLs) to
reinforce that this is a system reading and scoring postings. The
signature element is the animated ATS score ring
(`components/shared/ScoreRing.jsx`) — a radial SVG gauge color-coded by
score tier (teal ≥80, amber 60-79, coral <60).

Design tokens (colors, fonts, spacing) live in `src/styles/tokens.css` as
CSS custom properties — change the palette or type scale there and it
propagates everywhere.
