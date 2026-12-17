// A review can explain a paused plan. It never grants a trading permission.
export type PositionReview = {
  forPlan: string; sourceId: string; sourceAt: string; asOf: string; until: string
  shares: number; available: number; cost: number
  label: string; summary: string; reduce: string; cover: string; t: string; cancel: string
}
type Reviewed = {plan?: {paused?: boolean; validOn: string}; positionReview?: PositionReview; tradeDate: string; note: string}
type Broker = {sourceId?:string; date: string; time: string; rows: {symbol:string; shares:number; available:number; cost:number}[]}

export function reviewState(r: Reviewed, now = Date.now()) {
  const v = r.positionReview
  if (!r.plan?.paused || !v || v.forPlan !== r.plan.validOn) return null
  const fields = [v.label,v.summary,v.reduce,v.cover,v.t,v.cancel]
  if (fields.some(x => typeof x !== 'string' || !x.trim())) return null
  const stamps = [v.sourceAt,v.asOf,v.until]
  if (stamps.some(t => typeof t !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+08:00$/.test(t))) return null
  const [source, at, end] = stamps.map(t => Date.parse(t))
  const date = v.asOf.slice(0,10)
  if (!stamps.every(t => t.startsWith(date)) || date < v.forPlan || !(source <= at && at <= now && at < end)) return null
  const historical = now >= end || r.tradeDate >= date || !!r.note
  return {data:v, historical, date, stamp:date+' '+v.asOf.slice(11,16)}
}

export function matchesPosition(v: PositionReview, b: Broker|null, symbol: string) {
  const row = b?.rows.find(r => r.symbol === symbol)
  return !!b && !!row && /^[a-f0-9]{64}$/.test(v.sourceId) && b.sourceId===v.sourceId &&
    b.date+'T'+b.time === v.sourceAt.slice(0,16) &&
    row.shares === v.shares && row.available === v.available && row.cost === v.cost
}
