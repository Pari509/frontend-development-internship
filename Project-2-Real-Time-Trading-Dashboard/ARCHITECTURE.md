# Architecture

The browser feed adapter isolates transport from presentation. The mock transport is the default; a WebSocket URL can be passed with the `feed` query parameter. Incoming messages are normalized to the `Tick` type.

The page buffers ticks and flushes once per 100 ms. Zustand applies each batch atomically, retaining the latest quote per symbol and a bounded BTC history. React components subscribe to the relevant state. D3 renders the history as SVG; AG Grid handles tabular sorting/filtering. A dedicated Web Worker calculates rolling averages and extrema.

Widget order is managed by dnd-kit and persisted in local storage. This is per-browser persistence rather than authenticated multi-user persistence; a backend can replace the storage adapter in a production deployment.
