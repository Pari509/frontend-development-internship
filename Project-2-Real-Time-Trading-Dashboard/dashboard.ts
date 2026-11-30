import { create } from 'zustand';
import type { AlertRule, Metric, Tick } from '@/lib/types';
type State = { metrics: Metric[]; history: number[]; status: 'connected'|'disconnected'; alerts: AlertRule[]; triggered: string[]; setStatus:(s:State['status'])=>void; applyBatch:(ticks:Tick[])=>void; addAlert:(a:AlertRule)=>void; clearTriggered:()=>void };
const initial: Metric[] = [
  ['BTCUSDT',67450],['ETHUSDT',3520],['SOLUSDT',178],['BNBUSDT',610],['XRPUSDT',.62],['ADAUSDT',.48]
].map(([symbol,price],i)=>({id:String(i),symbol:String(symbol),price:Number(price),change:0,volume:0,timestamp:Date.now()}));
export const useDashboard = create<State>((set,get)=>({
  metrics:initial, history:[67450], status:'disconnected', alerts:[], triggered:[],
  setStatus:status=>set({status}),
  applyBatch:ticks=>{
    if(!ticks.length)return;
    const latest = new Map(get().metrics.map(m=>[m.symbol,m]));
    const triggered:string[]=[];
    ticks.forEach(t=>{const old=latest.get(t.symbol);latest.set(t.symbol,{id:old?.id||t.symbol,symbol:t.symbol,price:t.price,change:old?((t.price-old.price)/old.price)*100:0,volume:t.volume,timestamp:t.timestamp});
      get().alerts.filter(a=>a.enabled&&a.symbol===t.symbol).forEach(a=>{if((a.operator==='above'&&t.price>a.threshold)||(a.operator==='below'&&t.price<a.threshold))triggered.push(`${a.symbol} ${a.operator} ${a.threshold}`);});
    });
    const btc=ticks.filter(t=>t.symbol==='BTCUSDT').at(-1);
    set(s=>({metrics:Array.from(latest.values()),history:btc?[...s.history,btc.price].slice(-120):s.history,triggered:[...new Set([...s.triggered,...triggered])].slice(-8)}));
  },
  addAlert:a=>set(s=>({alerts:[...s.alerts,a]})), clearTriggered:()=>set({triggered:[]})
}));
