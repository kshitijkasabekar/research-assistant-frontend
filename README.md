# Autonomous Research Engine Frontend

This project is the frontend for an autonomous research assistant built with Next.js. It lets a user ask a scientific or technical research question, sends that query to a research backend via HTTP/SSE, and renders a structured research report in real time.

## What this app does

The interface is designed to help users explore a research topic through a multi-part analysis experience:

- A query box for entering research questions
- A streaming research report that updates as the backend responds
- A verdict card with confidence and reasoning
- Extracted claims with supporting evidence and limitations
- Conflict analysis for disagreement between sources
- Consensus view for overlapping claims across papers
- Open questions panel for unresolved gaps
- An agent trace panel that shows the internal reasoning flow
- A sources panel with linked research material (arxiv / web badges)
- Related prior research from memory hits
- Research history from past queries

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- React Markdown

## Project structure

- `src/app/page.tsx` — main page and research UI
- `src/hooks/useResearchStream.ts` — streaming state and lifecycle
- `src/services/api.ts` — API URL config and history fetch
- `src/services/researchStream.ts` — SSE parsing and event handling
- `src/components/` — reusable UI panels and cards
- `src/services/utils.ts` — helper functions for formatting and display
- `src/types/research.ts` — shared TypeScript types and `ResearchEvent` union

## Backend requirements

The frontend expects a separate FastAPI backend (no UI served from it). CORS must be enabled on the backend.

### Backend environment variables

The backend repo needs these env vars (not used directly by this frontend):

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | Yes | OpenAI API key for agent LLM calls |
| `TAVILY_API_KEY` | No | Tavily API key for web search (optional) |

### Frontend environment variables

Copy `.env.example` to `.env.local` and adjust as needed:

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Base URL for the research backend |

## API endpoints

All requests go to `{NEXT_PUBLIC_API_URL}`:

```text
GET /research?query={encodedQuery}   — SSE stream (text/event-stream)
GET /history?limit=20                — JSON: { items: [{ query, answer }] }
GET /                                 — API info JSON (not used as a UI route)
```

### SSE event types

Each event is one line: `data: {json}\n\n`

| Event | Purpose |
|-------|---------|
| `trace` | Agent step (decomposer may send `content` as string array) |
| `memory` | Related prior research hits |
| `source` | Research source with `source_type` (`arxiv`, `web`, etc.) |
| `claims` | Extracted claims |
| `conflicts` | Agreement / conflict / open question analysis |
| `research_gaps` | Identified research gaps |
| `hypothesis_validation` | Verdict and confidence |
| `token` | Full synthesized answer (replaces previous, not incremental) |
| `critic` | Critic evaluation (overwritten on retries) |
| `confidence` | Pipeline confidence with optional `retry_count` |
| `done` | Stream complete — sets loading to false |

On low confidence the pipeline retries from decomposer (up to 2 passes). The UI keeps trace visible, deduplicates sources, and updates answer/critic/confidence on each pass.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Copy environment config:

```bash
cp .env.example .env.local
```

3. Start the backend service (separate repo) with `OPENAI_API_KEY` set.

4. Start the frontend development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in your browser.

## Docker

The backend URL is read from `NEXT_PUBLIC_API_URL` in `.env` and baked into the image at build time, so rebuild after changing it.

```bash
docker compose up --build
```

Then open http://localhost:3000.

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Development notes

- API URL is read from `NEXT_PUBLIC_API_URL` at build/runtime; defaults to `http://localhost:8000`.
- The UI uses `fetch` + `ReadableStream` for SSE (buffers on `\n\n`, parses `data:` lines).
- Sources are deduplicated by URL or title across retry passes.
- Loading stays true from request start until a `done` event, error, or abort.
