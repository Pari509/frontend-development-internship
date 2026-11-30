# Feed and state API

## Normalized Tick

| Field | Type | Description |
|---|---|---|
| symbol | string | Instrument identifier, e.g. BTCUSDT |
| price | number | Latest price |
| volume | number | Quantity in the received tick |
| timestamp | number | Unix epoch milliseconds |

## Feed payload mapping

- Generic: `symbol`, `price`, `volume`
- Binance-style trade: `s`, `p`, `q`

The `connectMockFeed(onTick, onStatus)` adapter returns a cleanup function. `onStatus` reports `connected` or `disconnected`.

## Worker protocol

Request: `{ "type": "ANALYZE", "prices": number[], "windowSize": number }`

Response: `{ movingAverage: number[], min: number, max: number, count: number }`

## Alert rule

`{ id, symbol, operator: 'above' | 'below', threshold, enabled }`
