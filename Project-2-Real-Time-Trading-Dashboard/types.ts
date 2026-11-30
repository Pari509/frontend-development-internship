export type Metric = { id: string; symbol: string; price: number; change: number; volume: number; timestamp: number };
export type Tick = { symbol: string; price: number; volume: number; timestamp: number };
export type AlertRule = { id: string; symbol: string; operator: 'above'|'below'; threshold: number; enabled: boolean };
