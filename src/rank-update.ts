import type { Firm, Hub, Row } from './desk-data'

export type RankUpdate = {
  revision?: number
  rankDate: string
  previousDate: string | null
  valuationDate: string
  valuationCoverage: number
  nextRank: string
  nextValuation: string | null
  nextScreen: string
  updatedCount: number
}

// The approved tracking list retains the old rank as its identity check.
// Weekly research may change the displayed order without changing the trading plan.
export function matchesTracking(hub: Hub, rows: Row[], version: string) {
  if (hub.version !== version) return false
  const firms = new Map(hub.stocks.map(f => [f.symbol, f]))
  return rows.every(({symbol,industry,study}) => {
    if (!study) return true
    const f = firms.get(symbol)
    return !!f && f.industry === industry && Number.isInteger(study.rank) &&
      (hub.rankUpdate ? f.trackingRank : f.rank) === study.rank
  })
}

function validDate(date?: string | null): date is string {
  return !!date && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date
}

export function rankChange(f: Pick<Firm, 'rank' | 'previousRank'>, update?: RankUpdate) {
  const previous = f.previousRank
  if (!update || !validDate(update.previousDate) || !validDate(update.rankDate) ||
      update.previousDate > update.rankDate ||
      (update.previousDate === update.rankDate && !(Number.isInteger(update.revision) && (update.revision??0)>=2)) || !Number.isInteger(previous) ||
      previous == null || previous < 1 || previous > 10 ||
      !Number.isInteger(f.rank) || f.rank < 1 || f.rank > 10) return null
  const delta = previous - f.rank
  return {
    previous,
    delta,
    label: !delta ? '持平' : (delta > 0 ? '升 ' : '降 ') + Math.abs(delta) + ' 名',
  }
}

// The plan always uses Beijing time, regardless of the device's time zone.
export function nextRun(date: string | null, clock: string, now = Date.now()) {
  if (!validDate(date)) return { label: '时间待核', due: false }
  const stamp = date + 'T' + clock + ':00+08:00'
  const due = now >= Date.parse(stamp)
  const year = new Date(now + 8 * 3600000).getUTCFullYear()
  const label = (Number(date.slice(0,4)) === year ? date.slice(5) : date).replaceAll('-', '/') + ' ' + clock
  return { stamp, due, label }
}

export function metric(value: string | number | null | undefined) {
  return value != null && String(value).trim() && Number.isFinite(Number(value))
    ? Number(value).toFixed(2) : '—'
}

export function safeAlternative(name: string | undefined, blocked: Set<string>) {
  const code = name?.match(/[0-9]{5,6}\.(?:SH|SZ|HK)/)?.[0]
  return code && blocked.has(code) ? '' : name || ''
}

// Keep fallback names separate from the approved tracking data and its permissions.
export function displayResearch(rows: Row[], hub?: Hub): Row[] {
  const blocked = new Set(rows.filter(r => r.study && !r.study.eligible && r.study.entryHigh == null).map(r => r.symbol))
  const firms = new Map(hub?.stocks.map(f => [f.symbol, f]))
  return rows.map(r => {
    if (!r.study) return r
    const firm = firms.get(r.symbol)
    let alternative = r.study.alternative || ''
    if (firm && hub?.rankUpdate) {
      alternative = safeAlternative(firm.alt, blocked)
      if (!alternative && firm.permission !== '主板') {
        const next = hub.stocks.filter(x => x.industry === firm.industry && x.permission === '主板' &&
          x.rank > firm.rank && !blocked.has(x.symbol)).sort((a, b) => a.rank - b.rank)[0]
        if (next) alternative = next.name + '（' + next.symbol + '）'
      }
    }
    alternative = safeAlternative(alternative, blocked)
    return { ...r, study: { ...r.study, alternative, researchRank: firm?.rank } }
  })
}
