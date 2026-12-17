import React from 'react'
import { ChevronDown, CalendarClock } from 'lucide-react'
import { day, decrypt, getHub, marketOf, root, trackingStatus, snapshotPrice, token, type useDesk, type useOutlook } from './desk-data'
import { confirmationDay, dateRange, industryDates, industryGap, lastClose, quoteStatus, type Sessions, type Status } from './freshness'
import { useChoice } from './preferences'
import { reviewStatus } from './outlook'
import { matchesTracking } from './rank-update'
import './freshness.css'

type Desk = ReturnType<typeof useDesk>
type Info = Status & { name: string; pending?: boolean }
const loading = { value: '核对中', note: '' }
const failure = { value: '待核', note: '读取失败', alert: true }

async function load(file: string, signal: AbortSignal) {
  const r = await fetch(root + file, { cache: 'no-store', signal })
  if (!r.ok) throw Error()
  return r
}

// A failed file must not suppress the other rows or silently retain an old success.
function useRead<T>(read: (signal: AbortSignal) => Promise<T>, checked?: number) {
  const [data, set] = React.useState<T | null>()
  React.useEffect(() => {
    if (checked === 0) return
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])
    read(signal).then(value => {
      if (!controller.signal.aborted) set(value)
    }).catch(() => {
      if (!controller.signal.aborted) set(null)
    })
    return () => controller.abort()
  }, [checked])
  return data
}

function useSessions(checked?: number) {
  return useRead<Sessions>(async signal => (await load('market-sessions.json', signal)).json(), checked)
}

function sectorStatus(sessions: Sessions | null | undefined, market: 'A' | 'US', dates: string[]): Status {
  const stamp = dates.at(-1)!
  if (industryGap(sessions, market, dates))
    return { value: stamp, note: '交易日序列与日历不一致', alert: true }
  return quoteStatus([stamp], lastClose(sessions, market))
}

export function IndustryNotice({ us, dates, behind }: { us: boolean; dates: string[]; behind: boolean }) {
  const sessions = useSessions()
  // A sector page can stay open across the close without a tracking view mounted.
  const [, tick] = React.useReducer(n => n + 1, 0)
  React.useEffect(() => {
    const timer = window.setInterval(tick, 30000)
    window.addEventListener('focus', tick)
    return () => { clearInterval(timer); window.removeEventListener('focus', tick) }
  }, [])
  const state = sectorStatus(sessions, us ? 'US' : 'A', dates)
  if (!behind && (sessions === undefined || !state.alert)) return null
  return <p className="ds-alert" role="status">
    {behind ? '行业数据落后于 A 股跟踪页。' : ''}
    {state.alert && sessions !== undefined && (us ? '美股行业（美东）' : 'A 股行业') + state.note + '。'}
    仅供历史回看，请勿当作最新行情。
  </p>
}

function dateInfo(value: string, note: string): Status {
  if (!value || value.split(' 至 ').at(-1)! > day()) return { value: '待核', note, alert: true }
  return { value, note }
}

function DateRows({ items }: { items: Info[] }) {
  return <dl className="fresh-rows">{items.map(x =>
    <div key={x.name} className={x.alert ? 'fresh-warning' : ''}>
      <dt>{x.name}</dt><dd>{x.value}</dd><dd>{x.note}</dd>
    </div>)}</dl>
}

function PrivateDates({ d, sessions }: { d: Desk; sessions?: Sessions | null }) {
  // Only extract dates from the locally decrypted reports. Never retain report bodies here.
  const a = useRead(async signal => {
    const k = token()
    const html = await (await load('h/', signal)).text()
    const encrypted = html.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1]
    if (!k || token() !== k || !encrypted) throw Error()
    const report = await decrypt(encrypted, k)
    if (token() !== k) throw Error()
    return { date: report.snapshotDate, confirmed: confirmationDay(report.holdingsConfirmedAt) }
  }, d.checked)
  const us = useRead(async signal => {
    const k = token()
    const encrypted = await (await load('us/portfolio.enc', signal)).text()
    if (!k || token() !== k) throw Error()
    const report = await decrypt(encrypted, k)
    if (token() !== k) throw Error()
    return {
      date: report.asOf,
      coverage: report.refreshStatus?.sections?.holdings?.state,
      ib: confirmationDay(report.positionAsOf?.IBKR),
      lb: confirmationDay(report.positionAsOf?.Longbridge),
    }
  }, d.checked)
  const valuation = useRead(async () => {
    const k = token()
    if (!k) throw Error()
    const hub = d.hub || await getHub(k)
    if (token() !== k || !matchesTracking(hub, d.rows, d.version)) throw Error()
    return {
      rank: hub.rankUpdate?.rankDate || hub.stamp,
      dates: dateRange(hub.stocks.map(x => x.date)),
      sample: hub.stocks.filter(x => x.pct).length,
      total: hub.stocks.length,
    }
  }, d.checked)
  const ready = (data: unknown, status: Status) => data === undefined ? loading : data === null ? failure : status
  const coverage = us?.coverage === 'partial' ? '部分覆盖' : us?.coverage === 'success' ?
    '仅含已连接账户' : '覆盖范围待核'
  return <div><DateRows items={[
    { name: 'A 股持仓行情', ...ready(a, quoteStatus([a?.date], lastClose(sessions, 'A'))) },
    { name: '美股持仓行情', ...ready(us, quoteStatus([us?.date], lastClose(sessions, 'US'))) },
    { name: 'A 股持仓确认', ...ready(a, dateInfo(a?.confirmed || '', '仅普通账户')) },
    { name: '盈透持仓读取', ...ready(us, dateInfo(us?.ib || '', '北京时间')) },
    { name: '长桥持仓读取', ...ready(us, dateInfo(us?.lb || '', '北京时间')) },
    { name: '八行业排名', ...ready(valuation, dateInfo(valuation?.rank || '', '综合排名复核日')) },
    { name: '样本估值', ...ready(valuation, dateInfo(valuation?.dates || '',
      valuation?.sample + '/' + valuation?.total + ' 家有正 PE 分位')) },
  ]}/>
    <p>美股{coverage}。盈透和长桥的读取日期仅对应各自记录，不代表全部账户已核实。</p>
  </div>
}

export function FreshnessPanel({ d, outlook }: { d: Desk; outlook?: ReturnType<typeof useOutlook> }) {
  // The desk mounts before its initial read. Do not fetch all three files twice.
  const checked = d.checked ?? (d.error ? -1 : 0)
  const sessions = useSessions(checked)
  const [masked] = useChoice('privacy')
  const [expanded, expand] = React.useState(false)
  const a = useRead(async signal =>
    industryDates(await (await load('industry-data.json', signal)).json(), 'A'), checked)
  const us = useRead(async signal =>
    industryDates(await (await load('us/industry-data.json', signal)).json(), 'US'), checked)
  const industry = (name: string, stamp: string[] | '' | null | undefined, exchange: 'A' | 'US'): Info => {
    if (stamp === undefined || sessions === undefined) return { name, ...loading }
    if (stamp === null) return { name, ...failure }
    if (!stamp) return { name, value: '待核', note: '行业序列缺失或不一致', alert: true }
    return { name, ...sectorStatus(sessions, exchange, stamp) }
  }
  const unlocked = !!token() && !masked && !d.partial && !!d.version
  const tracking = (name: string, exchange: 'A' | 'HK'): Info => {
    const rows = d.rows.filter(r => (unlocked || r.study) && marketOf(r.symbol) === exchange)
    if (sessions === undefined || (!rows.length && d.busy)) return { name, ...loading }
    const state = trackingStatus(exchange)
    const expected = lastClose(sessions, exchange)
    if (state.pending && expected === state.expected && rows.length && rows.every(snapshotPrice))
      return { name, value: state.displayDay, pending: true, note: '按上一交易日筛选，等待今日收盘更新' }
    return { name, ...quoteStatus(rows.map(r => r.tradeDate), expected,
      rows.some(r => !!r.note && r.note !== '休市')) }
  }
  const rows = [tracking('A 股跟踪', 'A'), tracking('港股跟踪', 'HK'),
    industry('A 股行业', a, 'A'), industry('美股行业', us, 'US')]
  const warnings = rows.filter(x => x.alert)
  const publicDates = [
    { name: '研究观点', ...(outlook ? { value: outlook.date,
        note: reviewStatus(outlook.validThrough, day()),
        alert: !!outlook.validThrough && outlook.validThrough < day() } : outlook === null ? failure : loading) },
    { name: '历史四行业榜', ...(outlook === undefined ? loading : dateInfo(outlook?.rankingDate || '', '存档日期')) },
  ]
  const pending = rows.filter(x => x.pending)
  const message = warnings.length ? warnings.map(x => x.name).join('、') + '待核'
    : pending.length ? pending.map(x => x.name).join('、') + '等待收盘更新'
    : rows.some(x => x.value === loading.value) ? '正在核对收盘日期' : '跟踪与行业均为最近收盘日'
  return <details className="fresh-panel" onToggle={e => expand(e.currentTarget.open)}>
    <summary>
      <CalendarClock size={16} aria-hidden="true"/><strong>数据日期</strong>
      <span className={warnings.length ? 'fresh-warning' : ''}>{message}</span>
      <ChevronDown size={15} aria-hidden="true"/>
    </summary>
    {expanded && <div className="fresh-contents">
      <p>按各市场最近一次收盘核对。美股按美东交易日。</p>
      <div className="fresh-grid">
        <DateRows items={[...rows, ...publicDates]}/>
        {!token() ? null : unlocked ? <PrivateDates d={d} sessions={sessions}/> :
          <p>{masked ? '隐私模式已隐藏持仓和样本估值。' :
            d.busy ? '正在核对持仓资料。' : '持仓与估值版本待核，请重新检查更新。'}</p>}
      </div>
    </div>}
  </details>
}
