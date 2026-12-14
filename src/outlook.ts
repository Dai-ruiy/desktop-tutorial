// The public outlook is independent of the encrypted research and quote snapshots.
const groups = [
  ['authors', '作者对比'],
  ['scenarios', '行情推演'],
  ['industries', '行业机会'],
  ['changes', '本周变化'],
  ['checks', '观点验证'],
] as const

function text(x: unknown) {
  return typeof x === 'string' ? x.trim() : ''
}

function date(x: unknown) {
  const s = text(x)
  return /^\d{4}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) &&
    new Date(s).toISOString().slice(0, 10) === s ? s : ''
}

function publicLink(x: unknown) {
  try {
    const url = new URL(text(x))
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch { /* No public source. */ }
  return ''
}

function card(row: unknown, today: string) {
  if (!row || typeof row !== 'object') return []
  const r = row as Record<string, unknown>
  const title = text(r.title), detail = text(r.detail)
  if (!title || !detail || (r.date !== undefined && (!date(r.date) || date(r.date)>today))
    || (r.validThrough !== undefined && !date(r.validThrough))) return []
  return [{ title, detail, label: text(r.label), date: date(r.date),
    validThrough: date(r.validThrough), source: publicLink(r.source) }]
}

export function readOutlook(raw: unknown, today: string) {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const stamp = date(r.date), summary = text(r.summary)
  if (!stamp || stamp > today || !summary ||
    (r.validThrough !== undefined && !date(r.validThrough))) return null
  const sections = groups.flatMap(([key, title]) => {
    const rows = r[key]
    const items = Array.isArray(rows) ? rows.flatMap(row=>card(row,stamp)) : []
    return items.length ? [{ key, title, items }] : []
  })
  return { date: stamp, summary, impact: text(r.impact), source: publicLink(r.source), sourceLabel:text(r.sourceLabel),
    validThrough: date(r.validThrough), rankingDate: date(r.rankingDate), sections }
}

export function reviewStatus(until: string, today: string) {
  if (!until) return '复核日待定'
  if (until < today) return until + ' 已到期 · 待复核'
  return until === today ? '今日复核' : until + ' 复核'
}
