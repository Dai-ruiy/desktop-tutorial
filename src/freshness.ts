export type Exchange = 'A' | 'HK' | 'US'
export type Sessions = Partial<Record<Exchange, Record<string, number>>>
export type Status = { value: string; note: string; alert?: boolean }

function validDay(x: unknown): x is string {
  return typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) &&
    Number.isFinite(Date.parse(x)) && new Date(x).toISOString().slice(0, 10) === x
}

const clock = (timeZone: string) => new Intl.DateTimeFormat('en-US', {
  timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit',
})
const newYork = clock('America/New_York'), beijing = clock('Asia/Shanghai')

// Search by exchange-local calendar date, never by 24h offsets from a NY instant.
export function lastClose(sessions: Sessions | null | undefined, market: Exchange, now = new Date()) {
  const calendar = sessions?.[market]
  if (!calendar || !Number.isFinite(now.getTime())) return ''
  const parts = (market === 'US' ? newYork : beijing).formatToParts(now)
  const field = (name: string) => parts.find(part => part.type === name)?.value
  const midnight = Date.parse([field('year'), field('month'), field('day')].join('-'))
  const minutes = Number(field('hour')) * 60 + Number(field('minute'))
  for (let back = 0; back <= 15; back++) {
    const day = new Date(midnight - back * 86400000).toISOString().slice(0, 10)
    const close = calendar[day]
    if (!Number.isInteger(close) || close < 0 || close >= 1440) return ''
    if (close && (back || minutes >= close)) return day
  }
  return ''
}

export function dateRange(dates: unknown[]) {
  if (!dates.length || !dates.every(validDay)) return ''
  const sorted = [...dates].sort()
  return sorted[0] === sorted.at(-1) ? sorted[0] : sorted[0] + ' 至 ' + sorted.at(-1)
}

export function quoteStatus(dates: unknown[], expected: string, incomplete = false): Status {
  const value = dateRange(dates)
  const flag = (note: string) => ({ value: value || '待核', note, alert: true })
  if (!value) return flag('日期缺失或有误')
  if (!validDay(expected)) return flag('交易日历待核')
  if (value.includes(' 至 ')) return flag('日期不一，应为 ' + expected)
  if (value < expected) return flag('滞后，应为 ' + expected)
  if (value > expected) return flag('早于收盘或日期有误')
  if (incomplete) return flag('部分报价待核')
  return { value, note: '与最近收盘日一致' }
}

// Keep broker-read dates separate from the days used for exchange closes.
export function confirmationDay(value: unknown) {
  if (validDay(value)) return value
  if (typeof value !== 'string' || !validDay(value.slice(0, 10)) ||
      !/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)?$/.test(value)) return ''
  const normalized = value.replace(' ', 'T')
  const ms = Date.parse(/(Z|[+-]\d\d:\d\d)$/.test(value) ? normalized : normalized + '+08:00')
  return Number.isFinite(ms) ? new Date(ms + 8 * 3600000).toISOString().slice(0, 10) : ''
}

const usSeries = ['SPY','QQQ','XLK','XLC','XLY','XLP','XLF','XLV','XLI','XLE','XLB','XLU','XLRE','SMH','IGV']
type Point = [string, number]
type Industry = { asOf?: string; date?: string; series?: unknown }
type ChinaLine = { name: string; end: string; current: number; daily: Point[] }

// Validate all lines before using a headline date or comparing sector returns.
export function industryDates(raw: unknown, exchange: 'A' | 'US'): string[] | '' {
  if (!raw || typeof raw !== 'object') return ''
  const { asOf, date, series } = raw as Industry
  const stamp = exchange === 'A' ? asOf : date
  if (!validDay(stamp) || !series || typeof series !== 'object') return ''
  let lines: Point[][]
  if (exchange === 'A') {
    if (!Array.isArray(series) || series.length !== 21) return ''
    const items = series as ChinaLine[]
    if (items.some(x => !x || !x.name || typeof x.name !== 'string' || x.end !== stamp ||
        !Array.isArray(x.daily) || x.current !== x.daily.at(-1)?.[1])) return ''
    const names = new Set(items.map(x => x.name))
    if (names.size !== items.length || !names.has('沪深300')) return ''
    lines = items.map(x => x.daily)
  } else {
    if (Object.keys(series).length !== usSeries.length) return ''
    lines = usSeries.map(k => (series as Record<string, Point[]>)[k])
  }
  const base = lines[0]
  if (!Array.isArray(base) || base.length < 61 || base.at(-1)?.[0] !== stamp) return ''
  if (base.some((p, i) => !Array.isArray(p) || !validDay(p[0]) || (i && p[0] <= base[i-1][0]))) return ''
  if (lines.some(line => !Array.isArray(line) || line.length !== base.length ||
      line.some((p, i) => !Array.isArray(p) || p[0] !== base[i][0] ||
        !Number.isFinite(p[1]) || p[1] <= 0))) return ''
  return base.map(point => point[0])
}

// A missing day shared by every series passes a line-to-line comparison.
// Check the chart against the published calendar, only within its declared coverage.
export function industryGap(sessions: Sessions | null | undefined, market: 'A' | 'US', dates: string[]) {
  const days = new Set(dates)
  return Object.entries(sessions?.[market] || {}).some(([day, close]) =>
    day >= dates[0] && day <= dates.at(-1)! && (close > 0) !== days.has(day))
}
