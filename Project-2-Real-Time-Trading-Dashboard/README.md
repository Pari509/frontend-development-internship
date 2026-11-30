# FE-01 — Pulse Real-Time Trading & Operations Dashboard

A responsive real-time market monitoring dashboard built with Next.js, React, TypeScript, WebSocket-compatible streaming, D3, AG Grid, Zustand, drag-and-drop widgets and Web Workers. The default demo uses a local simulated feed so it runs without API keys or external accounts.

## Features

- Simulated streaming feed emits burst batches for six market symbols; optional external WebSocket URL can be supplied as `?feed=wss://...`.
- Zustand store collects incoming ticks and updates the UI in 100 ms batches rather than rendering once per message.
- Draggable dashboard widgets; layout order is persisted in browser `localStorage`.
- D3-rendered responsive BTC/USD line chart with live history and range summary.
- AG Grid instrument table with sorting, filtering and row identity.
- Web Worker computes rolling moving averages and min/max away from the main UI thread.
- User-configurable above/below price threshold alerts.
- Responsive dark operations-terminal interface.

## Requirements

- Node.js 20 LTS recommended
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

## External WebSocket feed

The app accepts an optional `feed` query parameter. The feed should send JSON messages with either Binance-style keys (`s`, `p`, `q`) or generic keys (`symbol`, `price`, `volume`). Example format:

```json
{"symbol":"BTCUSDT","price":67450.25,"volume":0.84}
```

Use only a trusted public feed endpoint. The local mock feed is the default and is suitable for screenshots and evaluation without credentials.

## Project structure

```text
app/                 Next.js app router, page and global styles
components/          D3 price chart and AG Grid table
lib/                 feed adapter and shared TypeScript types
store/               Zustand store and batched state updates
workers/             moving-average analytics Web Worker
docs/                architecture, API and evaluation notes
```

## Architecture

```mermaid
flowchart LR
  WS[Mock / External WebSocket] --> AD[Feed Adapter]
  AD --> Q[100ms Tick Queue]
  Q --> Z[Zustand Store]
  Z --> UI[Next.js Dashboard]
  UI --> D3[D3 Live Chart]
  UI --> AG[AG Grid Table]
  Z --> W[Web Worker]
  W --> A[Moving Average / Min-Max]
  A --> UI
  UI --> L[Local Storage Layout]
```

## Performance approach

The mock adapter generates bursts of 12 ticks every 100 ms. The page queues events and calls `applyBatch` once per 100 ms window. The store uses a symbol-keyed map to update the latest row per instrument. The worker performs rolling-average calculations off the main thread. AG Grid uses stable symbol row IDs and disables row animation to reduce unnecessary work.

**Performance measurements:** no benchmark numbers are claimed in this repository. Record baseline and optimized results in Chrome DevTools on the target machine before reporting figures. See `docs/PERFORMANCE-TEST-PLAN.md`.

## Accessibility

Semantic headings, labelled controls, visible connection state, chart accessible name, keyboard-operable native form controls and focusable buttons are included. Validate the complete experience with axe and a screen reader before final evaluation; see `docs/ACCESSIBILITY.md`.

## Limitations / next steps

- The default feed is simulated; external exchange adapters need to normalize exchange-specific payloads and handle reconnect/backoff/rate limits.
- Historical candles, heatmap, per-user server-side layout sync, persistence backend and automated browser tests are suitable next iterations.
- Validate AG Grid module licensing/version requirements for your intended deployment.

## Author submission checklist

- [ ] Install dependencies and run typecheck/build locally.
- [ ] Capture screenshots and a short working demo recording.
- [ ] Run accessibility checks and document results.
- [ ] Profile baseline vs batched/worker version in Chrome DevTools; add measured numbers.
- [ ] Push the code to the public FE-01 folder in the final internship repository.
