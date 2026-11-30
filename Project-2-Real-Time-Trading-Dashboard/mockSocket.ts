import type { Tick } from './types';

/** Browser-side mock WebSocket feed. Uses a real WebSocket when a URL is provided,
 * otherwise emits deterministic-shape simulated market ticks for local demos. */
export function connectMockFeed(onTick: (tick: Tick) => void, onStatus: (s: 'connected'|'disconnected') => void) {
  const url = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('feed') : null;
  if (url && typeof WebSocket !== 'undefined') {
    const ws = new WebSocket(url);
    ws.onopen = () => onStatus('connected');
    ws.onclose = () => onStatus('disconnected');
    ws.onerror = () => onStatus('disconnected');
    ws.onmessage = e => { try { const d = JSON.parse(e.data); onTick({symbol:d.s || d.symbol || 'BTCUSDT',price:Number(d.p || d.price),volume:Number(d.q || d.volume || 0),timestamp:Date.now()}); } catch {} };
    return () => ws.close();
  }
  let active = true;
  const symbols = ['BTCUSDT','ETHUSDT','SOLUSDT','BNBUSDT','XRPUSDT','ADAUSDT'];
  const prices: Record<string,number> = {BTCUSDT:67450,ETHUSDT:3520,SOLUSDT:178,BNBUSDT:610,XRPUSDT:0.62,ADAUSDT:0.48};
  onStatus('connected');
  const timer = window.setInterval(() => {
    if (!active) return;
    // Simulate a burst so batching behavior can be observed in the UI.
    for (let i=0;i<12;i++) {
      const symbol = symbols[Math.floor(Math.random()*symbols.length)];
      prices[symbol] *= 1 + (Math.random()-.5)*.0018;
      onTick({symbol,price:Number(prices[symbol].toFixed(4)),volume:Math.random()*18+0.1,timestamp:Date.now()});
    }
  }, 100);
  return () => { active=false; window.clearInterval(timer); onStatus('disconnected'); };
}
