# Performance test plan

Do not invent performance claims. Capture measured results on the same machine/browser and dataset.

1. Open Chrome DevTools Performance and record 30 seconds with the mock feed running.
2. Record scripting time, long tasks (>50 ms), frame rate and React commit frequency.
3. For a baseline comparison, temporarily call store updates per tick (rather than through the 100 ms queue) and repeat the same recording.
4. Restore batching and compare results. Repeat with a larger synthetic tick burst if needed.
5. Record device, browser version, test duration, tick rate, median scripting time, long-task count and observed FPS in the report.
6. Use the Performance Monitor and React DevTools Profiler to inspect re-renders. Confirm worker calculations do not block the main thread.

| Run | Updates/sec | Median scripting time | Long tasks | FPS | Notes |
|---|---:|---:|---:|---:|---|
| Baseline (per tick) | To measure | To measure | To measure | To measure | Same device and feed |
| Optimized (100 ms batch + worker) | To measure | To measure | To measure | To measure | Same device and feed |
