// Display dates only when an issuer or regulator has actually published them.
// Dates and times below are local to the stated market.
export type Appointment = {
  start: string
  end?: string
  kind: '财报' | '会议'
  title: string
  source: string
  symbol?: string
  note: string
}
const federalReserve = 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm'
export const meetings: Appointment[] = [
  '01-26',
  '03-16',
  '04-27',
  '06-08',
  '07-27',
  '09-14',
  '10-26',
  '11-16',
].map((day) => ({
  start: '2027-' + day,
  end: '2027-' + day.slice(0, 3) + String(Number(day.slice(-2)) + 1).padStart(2, '0'),
  kind: '会议',
  title: day === '10-26' ? '美联储策略讨论会' : '美联储议息会议',
  source: federalReserve,
  note:
    day === '10-26'
      ? '美国当地暂定日期 · 货币政策策略讨论，不按常规会议预期利率决议。'
      : '美国当地暂定日期 · 跟进利率预期变化。',
}))
function date(d: string) {
  return (
    /^\d{4}-\d\d-\d\d$/.test(d) &&
    Number.isFinite(Date.parse(d)) &&
    new Date(d).toISOString().slice(0, 10) === d
  )
}
function link(url: string) {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && !u.username && !u.password
  } catch {
    return false
  }
}
export function appointments(items: Appointment[], asOf: string, universe: Set<string>) {
  const seen = new Set<string>()
  return [...(Array.isArray(items) ? items : []), ...meetings].filter((x) => {
    if (
      !x ||
      !['财报', '会议'].includes(x.kind) ||
      !link(x.source) ||
      !date(x.start) ||
      typeof x.title !== 'string' ||
      !x.title.trim() ||
      typeof x.note !== 'string'
    )
      return false
    if ((x.end != null && (!date(x.end) || x.end < x.start)) || (x.end || x.start) < asOf) return false
    if ((x.symbol && !universe.has(x.symbol)) || (x.kind === '财报' && !x.symbol)) return false
    const id = JSON.stringify([x.symbol, x.kind, x.title, x.start])
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
}
