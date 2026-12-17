// This is an optional part of the decrypted report. Never replace closing prices with these quotes.
type Position = {symbol:string; shares:number|null; cost:number|null; positionDate:string; quantityScope:string}
type BrokerRow = {symbol:string; shares:number; available:number; price:number; cost:number; value:number; pnl:number; pct:number}
type Snapshot = {sourceId?:string; date:string; time:string; value:number; pnl:number; dayPnl:number; dayPct:number; rows:BrokerRow[]}
type Report = {brokerSnapshot?:Snapshot; stocks:Position[]; etfs:Position[]}

export function matchedSnapshot(report:Report|null, confirmed:string):Snapshot|null {
  const b=report?.brokerSnapshot
  if(!report||!b||!confirmed||b.date!==confirmed||!/^([01]\d|2[0-3]):[0-5]\d$/.test(b.time))return null
  const positions=[...report.stocks,...report.etfs]
  if(!Array.isArray(b.rows)||!b.rows.length||b.rows.length!==positions.length||
      ![b.value,b.pnl,b.dayPnl,b.dayPct].every(Number.isFinite))return null
  const records=new Map(b.rows.map(row=>[row.symbol,row]))
  if(records.size!==positions.length||new Set(positions.map(p=>p.symbol)).size!==positions.length)return null
  for(const p of positions){
    const r=records.get(p.symbol)
    if(!r||p.positionDate!==confirmed||!['ordinary','ordinary_partial'].includes(p.quantityScope)||
       r.shares!==p.shares||r.cost!==p.cost||!Number.isSafeInteger(r.shares)||r.shares<=0||
       !Number.isSafeInteger(r.available)||r.available<0||r.available>r.shares||
       ![r.price,r.value,r.cost,r.pnl,r.pct].every(Number.isFinite)||r.price<=0||
       Math.abs(r.shares*r.price-r.value)>.005)return null
  }
  for(const key of ['value','pnl'] as const){
    if(Math.abs(b.rows.reduce((n,r)=>n+r[key],0)-b[key])>.005)return null
  }
  return b
}

// A later same-day close supersedes the intraday mark in the valuation table only.
export function valuationSource(confirmed:string,close:string,snapshot:Snapshot|null) {
  if(!confirmed)return 'unavailable'
  if(close && close>=confirmed)return 'close'
  return snapshot?.date===confirmed?'broker':'unavailable'
}
