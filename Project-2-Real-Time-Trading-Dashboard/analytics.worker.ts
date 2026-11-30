/// <reference lib="webworker" />
import {calculateAnalytics} from '../lib/analytics';
type Message = { type: 'ANALYZE'; prices: number[]; windowSize?: number };
self.onmessage = (event: MessageEvent<Message>) => {
  if (event.data.type === 'ANALYZE') self.postMessage(calculateAnalytics(event.data.prices,event.data.windowSize||10));
};
export {};
