// Only compare two dated, validated snapshots of the same security.
// A change of boundaries is not a price crossing.
type Bounds = { low?: number|null; high?: number|null; entryLow?: number|null; entryHigh?: number|null }
type Bar = { tradeDate: string; close: number }
type Stock = Bar & { previous?: Bar & Bounds; study?: Bounds }
const good = (p: Bar) => /^\d{4}-\d\d-\d\d$/.test(p.tradeDate) &&
  Number.isFinite(Date.parse(p.tradeDate)) && new Date(p.tradeDate).toISOString().slice(0,10)===p.tradeDate &&
  Number.isFinite(p.close) && p.close>0
const valid = (lo?: number|null, hi?: number|null) => !!lo && !!hi && lo>0 && hi>=lo && Number.isFinite(hi)
export function comparable(row:Stock, sameDay=false) {
  return !!row.previous && good(row) && good(row.previous) &&
    (row.previous.tradeDate<row.tradeDate || sameDay && row.previous.tradeDate===row.tradeDate)
}
export function closeChange(row: Stock, current: boolean, active: boolean) {
  const prev=row.previous, now=row.study
  if(!current || !good(row)) return '收盘数据待核，仅展示历史记录。'
  if(!prev || !comparable(row,true)) return '暂无可比的上次收盘。'
  const delta=(row.close-prev.close)/prev.close*100
  const same=prev.tradeDate===row.tradeDate
  const pieces=[same?'同一交易日，不计算涨跌':
    '较 '+prev.tradeDate.slice(5).replace('-','/')+' 收盘'+(delta===0?'持平':(delta>0?'上涨 ':'下跌 ')+Math.abs(delta).toFixed(2)+'%')]
  if (!now) return pieces.join(' · ')
  if (!active) return pieces.concat('区间已到期或暂停').join(' · ')
  if (!valid(prev.low,prev.high)||!valid(now.low,now.high)) return pieces.join(' · ')
  if(prev.low!==now.low||prev.high!==now.high) pieces.push('观察区间由 '+prev.low+'–'+prev.high+' 调至 '+now.low+'–'+now.high)
  else if (!same) {
    const zone=(p:number)=>p < now.low! ? -1 : p > now.high! ? 1 : 0
    const from=zone(prev.close),to=zone(row.close)
    pieces.push(from===to?to===0?'仍在观察区间':to>0?'仍高于上沿':'仍低于下沿':
      to===0?'已回到区间':to<0?'跌破观察下沿':'升至观察上沿以上')
  }
  if((prev.entryLow??null)!==(now.entryLow??null)||(prev.entryHigh??null)!==(now.entryHigh??null))
    pieces.push(valid(now.entryLow,now.entryHigh)?'首笔区间调整为 '+now.entryLow+'–'+now.entryHigh:'首笔区间暂停')
  return pieces.join(' · ')
}
