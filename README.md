# Event Staffing Intelligence

Forecast the staffing mix an event operations team needs before showtime. This project delivers a Next.js dashboard that models departmental headcount using venue details, target service level, and a curated history of past events. It also ships with a production-ready n8n workflow so the same logic can run inside your automation stack.

## Features

- Dynamic staffing engine that weighs historical benchmarks against the submitted event profile.
- Rich UI with sliders, toggles, and tables that highlight recommended headcount bands and confidence scores.
- Embedded reference library showing average crew sizes per department from historical data.
- One-click access to the matching n8n workflow JSON for automation teams.

## Getting Started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Validate the production bundle with `npm run build` before shipping.

## Key Files

- `app/page.tsx` – end-user interface combining event input, recommendations, and workflow tooling.
- `app/api/recommendation/route.ts` – API endpoint that orchestrates the staffing model.
- `lib/staffing.ts` – core analytics logic distilled for reuse across web and workflow.
- `data/historicalEvents.json` – benchmark dataset used for similarity scoring and ratios.
- `data/n8n-workflow.json` – import-ready workflow for n8n with webhook trigger, normalization, and staffing calculation stages.

## Deploying

The project builds cleanly on Vercel. Run `npm run build` locally, then promote using the provided deployment command.
