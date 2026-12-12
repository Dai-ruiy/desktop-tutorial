import React from 'react'
import { Activity, ArrowRight, ChevronRight, X } from 'lucide-react'
import { type Row, monitor, jump, remaining, validPrice, staleStudy } from './desk-data'

function ridge(layer: number, t: number) {
  return [
    'M185 ' +
      (166 + t * 100) +
      ' Q305 ' +
      (126 + t * 80) +
      ' 395 ' +
      (137 + t * 69) +
      ' C510 ' +
      (147 + t * 30) +
      ' 560 ' +
      (47 + t * 150) +
      ' 636 ' +
      (86 + t * 145) +
      ' C714 ' +
      (127 + t * 70) +
      ' 760 ' +
      (32 + t * 123) +
      ' 840 ' +
      (54 + t * 90),
    'M100 ' +
      (202 + t * 85) +
      ' C306 ' +
      (215 + t * 72) +
      ' 365 ' +
      (57 + t * 177) +
      ' 495 ' +
      (118 + t * 131) +
      ' S680 ' +
      (107 + t * 89) +
      ' 815 ' +
      (67 + t * 96),
    'M165 ' +
      (209 + t * 63) +
      ' C298 ' +
      (208 + t * 33) +
      ' 322 ' +
      (143 + t * 42) +
      ' 422 ' +
      (175 + t * 98) +
      ' C534 ' +
      (209 + t * 96) +
      ' 566 ' +
      (100 + t * 115) +
      ' 680 ' +
      (122 + t * 148) +
      ' Q760 ' +
      (134 + t * 106) +
      ' 848 ' +
      (60 + t * 139),
  ][layer].replace(/\d+\.\d+/g, (v) => (+v).toFixed(1))
}
const Landscape = React.memo(function Landscape() {
  return (
    <svg className="land" viewBox="0 0 780 229" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ridge-ink">
          <stop offset=".23" stopColor="#53cdae" stopOpacity="0" />
          <stop offset=".62" stopColor="#6ae7be" stopOpacity=".65" />
          <stop offset="1" stopColor="#caffa1" stopOpacity=".92" />
        </linearGradient>
        <radialGradient id="mist">
          <stop stopColor="#b5f6af" stopOpacity=".33" />
          <stop offset="1" stopColor="#30deaa" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="haze">
          <stop stopColor="#073830" />
          <stop offset=".27" stopColor="#073830" />
          <stop offset=".58" stopColor="#073830" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse fill="url(#mist)" cx="669" cy="100" rx="175" ry="146" />
      <circle cx="649" cy="79" r="36" fill="#cff4ba" opacity=".92" />
      <circle cx="649" cy="79" r="52" fill="none" stroke="#cbf7cf" opacity=".17" />
      <circle cx="649" cy="79" r="73" fill="none" stroke="#cbf7cf" opacity=".12" />
      {[30, 39, 45].map((n, l) => (
        <g key={l}>
          <path d={ridge(l, 0) + 'V340H60Z'} fill={['#19634f', '#115740', '#0a443a'][l]} />
          {Array.from({ length: n }, (_, j) => (
            <path
              key={j}
              d={ridge(l, j / (n - 1))}
              fill="none"
              stroke="url(#ridge-ink)"
              strokeWidth={j ? 0.85 : 1.2}
              opacity={[0.58, 0.72, 0.86][l] * (1 - (j / (n - 1)) * 0.65)}
            />
          ))}
        </g>
      ))}
      <rect width="780" height="229" fill="url(#haze)" />
    </svg>
  )
})
export function Lead({
  title,
  note,
  link,
  retry,
  emphasis,
  action,
}: {
  title: string
  note: string
  link?: string
  retry: () =>void
  emphasis: string
  action: string
}) {
  return (
    <div className="feature">
      <Landscape />
      <span className="lead-caption">
        <Activity size={17} />
        收盘摘要
      </span>
      <h2>{title}</h2>
      <p>{note}</p><span className="lead-next">{emphasis}</span>
      {link?<a href={link}>
        {action}
        <ArrowRight size={15} />
      </a>:<button onClick={retry}>{action}</button>}
    </div>
  )
}
export function Pool({ counts, total, known }: { counts: number[]; total: number; known: boolean }) {
  const used = counts.reduce((a, b) => a + b, 0)
  const groups = ['首笔区间', '仅观察', '接近观察', '其他']
  return (
    <section className="ds-panel summary-pool">
      <div className="ds-title">
        <h2>主板观察池</h2>
        <small>{known ? '不含已持有' : '持仓重合待核'}</small>
      </div>
      <div className="pool-total">
        <b>{used || '—'}</b> 只可核实 {used < total && <small> · {total - used} 只待核</small>}
      </div>
      <div className="segments" aria-hidden="true">
        {counts.map((n, i) =>
          Array.from({ length: n }, (_, j) => <i key={i + '-' + j} className={'c' + i} />),
        )}
      </div>
      <div className="pool-keys">
        {groups.map((s, i) => (
          <span key={s}>
            <i className={'c' + i} />
            {s}
            <b>{used ? counts[i] : '—'}</b>
          </span>
        ))}
      </div>
    </section>
  )
}
export function StyleFlag({value}:{value:string}){
 if(!value)return null
 return <span className="style-flag" data-style={value}>{value}</span>
}
export function PriceScale({ r,expanded=false }: { r: Row,expanded?:boolean }) {
  const s = r.study
  if (!s || !validPrice(r) || staleStudy(r)) return null
  const start = s.entryLow,
    end = s.entryHigh
  const lo = Math.min(s.low, start ?? s.low, r.close),
    hi = Math.max(s.high, end ?? s.high, r.close)
  // Use the same relative scale around the entry ceiling where possible. Expand to fit outliers.
  const anchor = end || s.high
  const floor = Math.min(anchor * 0.785, lo),
    ceiling = Math.max(anchor * 1.125, hi)
  if (ceiling <= floor) return null
  const pos = (v: number) => 4 + (92 * (v - floor)) / (ceiling - floor)
  const area = (l: number, h: number) => ({ left: pos(l) + '%', width: pos(h) - pos(l) + '%' })
  const hint='观察 '+s.watch+'　'+(start!=null&&end!=null?'首笔 '+s.entry+'　':'')+'收盘 '+r.close+' '+r.currency
  return (<>
    <span
      className="price-scale" title={hint}
      role="img"
      aria-label={hint}
    >
      <i style={area(s.low, s.high)} />
      {start != null && end != null && <i className="entry" style={area(start, end)} />}
      <b style={{ left: pos(r.close) + '%' }} />
    </span>
    {expanded&&<span className="scale-values"><span>观察 {s.watch}</span>{start!=null&&end!=null&&<span>首笔 {s.entry}</span>}<span>收盘 {r.close}</span></span>}</>
  )
}
export function Legend() {
  return (
    <div className="scale-key">
      <span>观察区间</span>
      <span>首笔区间</span>
      <span>收盘价</span>
      <small>回落幅度按收盘价计算</small>
    </div>
  )
}
export function Proximity({
  rows,
  incomplete,
  known,
  risk,
}: {
  rows: Row[]
  incomplete: boolean
  known: boolean
  risk: boolean
}) {
  return (
    <section className="ds-panel proximity">
      <div className="ds-title">
        <h2>
          {risk ? '优先核对下沿风险' : '距首笔最近'}{' '}
          <small>{known ? '主板 · 不含已持有' : '主板 · 持仓重合待核'}</small>
        </h2>
        <a href={monitor+'?scope=all'}>
          全部跟踪 <ArrowRight size={15} />
        </a>
      </div>
      {rows.length ? (
        <>
          <div className="range-row range-columns">
            <span>股票 / 行业</span>
            <span>收盘价</span>
            <span>区间位置</span>
            <span>距首笔</span>
          </div>
          {rows.map((r) => (
            <a className="ds-mini range-row" key={r.symbol} href={jump(r.symbol)}>
              <span>
                <b>{r.name}</b>
                <small>
                  {r.industry} · {r.symbol}
                </small>
              </span>
              <b>¥{r.close}</b>
              <PriceScale r={r} />
              <b className={remaining(r).startsWith('还需') ? '' : 'review-needed'}>{remaining(r)}</b>
              <ChevronRight size={15} />
            </a>
          ))}
          <Legend />
        </>
      ) : (
        <p>{incomplete ? '完整判断需等待数据复核。' : '暂无接近观察区间的主板股。'}</p>
      )}
    </section>
  )
}
type SheetProps = {
  name: string
  symbol: string
  children: React.ReactNode
  summary: React.ReactNode
  single: boolean
  inline?: boolean
  stock?: string
}
export function Sheet({ name, symbol, children, summary, single, inline, stock }: SheetProps) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  const item = React.useRef<HTMLDetailsElement>(null)
  const close = () => {
    if (item.current) item.current.open = false
  }
  const sync = () => {
    const el = dialog.current
    if (!el || !item.current) return
    if (item.current.open && !el.open) el.showModal()
    else if (!item.current.open && el.open) el.close()
  }
  React.useLayoutEffect(() => {
    sync()
  }, [single])
  return (
    <details
      ref={item}
      data-stock={stock}
      open={single || undefined}
      onToggle={(e) => {
        if (e.target === e.currentTarget) sync()
      }}
      onClick={(e) => {
        if (!dialog.current || (e.target as Element).closest('summary') !== e.currentTarget.firstElementChild)
          return
        e.preventDefault()
        e.currentTarget.open = true
        sync()
      }}
    >
      {summary}
      {single || inline ? (
        <section className="one-stock">{children}</section>
      ) : (
        <dialog
          ref={dialog}
          className="stock-sheet"
          aria-label={name + '详情'}
          onClose={close}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close()
          }}
        >
          <div>
            <div className="sheet-top">
              <h2>
                {name} <small>{symbol}</small>
              </h2>
              <button aria-label="关闭详情" onClick={() => dialog.current?.close()}>
                <X size={19} />
              </button>
            </div>
            {children}
          </div>
        </dialog>
      )}
    </details>
  )
}
