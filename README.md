# Autonomous Research Engine Frontend

This project is the frontend for an autonomous research assistant built with Next.js. It lets a user ask a scientific or technical research question, sends that query to a local research backend, and renders a structured research report in real time.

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
- A sources panel with linked research material

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- React Markdown

## Project structure

- src/app/page.tsx: main page and streaming research UI
- src/components/: reusable UI panels and cards
- src/services/utils.ts: helper functions for formatting and display
- src/types/research.ts: shared TypeScript interfaces for research data

## Prerequisites

Before running this app, make sure you have:

- Node.js 18+ (recommended 20+)
- A research backend running locally on port 8000

The frontend calls the backend endpoint:

```text
GET http://localhost:8000/research?query=your-question
```

It expects streaming event responses such as:

- trace
- claims
- source
- token
- critic
- hypothesis_validation
- conflicts

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the backend service that the frontend depends on.

3. Start the frontend development server:

```bash
npm run dev
```

4. Open http://localhost:3000 in your browser.

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Development notes

- This app is currently wired for local development and expects a backend running on localhost:8000.
- The UI is fully client-side and uses a streaming fetch flow to progressively render research results.
- The design emphasizes clarity for research synthesis, not just simple chatbot-style answers.
