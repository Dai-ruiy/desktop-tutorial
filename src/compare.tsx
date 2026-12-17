import React from 'react'
import type { Desk } from './monitor'
import { useLists, save, toggle } from './organize'
import { type Firm, type Row, remaining, staleStudy, snapshotPrice, researchLink, jump } from './desk-data'
import { StyleFlag } from './visual'
import { useChoice } from './preferences'
import { rankChange,metric,type RankUpdate } from './rank-update'

type Item = { f: Firm; r?: Row }
function table(items: Item[], masked: boolean, update?: RankUpdate) {
  const rows: [string, (f: Firm, r?: Row) => React.ReactNode][] = [
    [
      '行业内排名',
      (f) => (
        <>
          {f.industry} · 第 {f.rank} 名
          <small>
            独立 {f.ind} / 企鹅 {f.pen} / 星球 {f.star ?? '—'}
          </small>
        </>
      ),
    ],
    [
      '权限与风格',
      (f) => (
        <>
          {f.permission}
          <small>
            <StyleFlag value={f.style} />
          </small>
          {!!f.alt && f.permission !== '主板' && <small>主板候补 {f.alt}</small>}
        </>
      ),
    ],
    [
      '收盘快照',
      (f, r) =>
        r && snapshotPrice(r) ? (
          <>
            {r.close} {r.currency}
            <small>{r.tradeDate}</small>
          </>
        ) : r ? (
          '行情待核'
        ) : (
          '未日常跟踪'
        ),
    ],
    [
      '观察 / 首笔',
      (f, r) => {
        if (!r?.study) return r ? '无研究区间' : '研究候选 · 未设区间'
        if (staleStudy(r) || !snapshotPrice(r)) return '区间待核'
        const s = r.study
        if (!s.eligible)
          return (
            <>
              仅研究 · {s.watch}
              <small>有效至 {s.validThrough}</small>
            </>
          )
        return (
          <>
            {s.watch} / {s.entry}
            <small>{r.plan ? (masked ? '仅看模型' : '已有持仓 · 看原仓计划') : remaining(r)}</small>
            <small>有效至 {s.validThrough}</small>
          </>
        )
      },
    ],
    [
      '估值基准',
      (f) => (
        <>
          {f.price || '—'} {f.currency}
          <small>{f.date}</small>
        </>
      ),
    ],
    ['滚动 PE / PB', (f) => metric(f.pe) + ' / ' + metric(f.pb)],
    ['正 PE 分位', (f) => (f.pct && f.pct[1] > 0 ? f.pct[0] + '% · ' + f.pct[1] + ' 天' : Number(f.pe)<0?'亏损不计':'待核')],
    ['研究日期', (f) => f.researchedOn || '待核'],
    ['2027 预测 PE', (f) => f.forward || '—'],
    ['预期计入', (f) => f.priced || '待核'],
    ['报告期', (f) => f.period],
    ['营收同比', (f) => f.revenue],
    ['归母同比', (f) => f.income],
    ['经营现金流', (f) => (f.cash !== '' && f.cash != null ? f.cash + ' 亿 ' + f.unit : '—')],
    ['业务与订单', (f) => f.evidence || f.thesis],
    ['估值与风险', (f) => f.value],
    [
      '下一步核实',
      (f, r) => (
        <>
          {f.next}
          {r?.study?.check && f.next !== r.study.check && <small>{r.study.check}</small>}
        </>
      ),
    ],
    [
      '查看依据',
      (f, r) => (
        <>
          <a href={r ? jump(f.symbol) : researchLink(f.symbol)}>个股详情</a>
          {f.url?.startsWith('https://') && (
            <a href={f.url} target="_blank" rel="noreferrer">
              公司披露 ↗
            </a>
          )}
        </>
      ),
    ],
  ]
  if (update?.previousDate) {
    rows.splice(1, 0, ['综合排名变化', f => {
      const change = rankChange(f, update)
      return change ? <>上期第 {change.previous} 名 · {change.label}
        {change.delta !== 0 && <small>{f.rankReason || '原因待核'}</small>}</> : '暂无上期'
    }])
  }
  return (
    <div className="compare-scroll" tabIndex={0}>
      <table style={{ minWidth: 'calc(var(--label-w) + ' + items.length + ' * var(--company-w))' }}>
        <thead>
          <tr>
            <th>对比项</th>
            {items.map(({ f }) => (
              <th key={f.symbol} scope="col">
                <button aria-label={'移除' + f.name} onClick={() => toggle(f.symbol, 'compare')}>
                  ×
                </button>
                {f.name}
                <small>{f.symbol}</small>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, render]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {items.map(({ f, r }) => (
                <td key={f.symbol}>{render(f, r) || '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function Comparer({ d }: { d: Desk }) {
  const ref = React.useRef<HTMLDialogElement>(null)
  const [open, set] = React.useState(false),
    [q, query] = React.useState(''),
    [main, only] = React.useState(false)
  const [masked] = useChoice('privacy')
  const state = useLists(),
    stocks = d.hub?.stocks || []
  const selected = state.compare.flatMap((code) => {
    const f = stocks.find((f) => f.symbol === code)
    return f ? [{ f, r: d.rows.find((r) => r.symbol === code) }] : []
  })
  const n = selected.length
  const show = React.useCallback(() => {
    set(true)
    ref.current?.showModal()
  }, [])
  React.useEffect(() => {
    window.addEventListener('desk-compare', show)
    return () => window.removeEventListener('desk-compare', show)
  }, [show])
  React.useEffect(() => {
    if (stocks.length && n !== state.compare.length)
      void save({ ...state, compare: selected.map((x) => x.f.symbol) })
  }, [state, stocks])
  const results = stocks.filter(
    (f) =>
      (!main || f.permission === '主板') &&
      !state.compare.includes(f.symbol) &&
      [f.symbol, f.name, f.industry].some((s) => s.toLowerCase().includes(q.trim().toLowerCase())),
  )
  return (
    <>
      <button className="compare-trigger" onClick={show}>
        对比 {n}/4
      </button>
      <dialog
        ref={ref}
        className="compare-box"
        aria-label="股票横向对比"
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current?.close()
        }}
        onClose={() => {
          set(false)
          query('')
        }}
      >
        {open && (
          <div>
            <div className="cmp-title">
              <h2>股票对比 · {n}/4</h2>
              {!!n && <button onClick={() => void save({ ...state, compare: [] })}>清空</button>}
              <button onClick={() => ref.current?.close()}>关闭</button>
            </div>
            <div className="find-bar">
              <input
                placeholder="搜索股票、代码或行业"
                aria-label="搜索对比股票"
                value={q}
                onChange={(e) => query(e.target.value)}
              />
              <button aria-pressed={main} onClick={() => only(!main)}>
                仅主板
              </button>
            </div>
            <div className="compare-pick">
              {n >= 4
                ? '已选满 4 只，移除后可替换'
                : results.length
                  ? results.slice(0, 6).map((f) => (
                      <button
                        key={f.symbol}
                        title={f.symbol + ' · ' + f.permission}
                        onClick={() => {
                          toggle(f.symbol, 'compare')
                          query('')
                        }}
                      >
                        + {f.name}
                      </button>
                    ))
                  : '没有其他匹配项'}
            </div>
            {n < 2 ? (
              <div className="cmp-hint">
                {selected.map(({ f }) => (
                  <button key={f.symbol} onClick={() => toggle(f.symbol, 'compare')}>
                    {f.name} ×
                  </button>
                ))}
                再选 {2 - n} 只即可对比，可从研究榜或跟踪详情加入。
              </div>
            ) : (
              <>
                <small className="cmp-hint">
                  排名仅在各自行业内比较。滚动估值按各行日期，预测与判断按研究日期。横滑查看更多。
                </small>
                {table(selected, masked, d.hub?.rankUpdate)}
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  )
}
