import React from 'react'
import { root, useDesk, token, jump, researchLink, decrypt, source, day, board } from './desk-data'
import { readPublicResearch, type PublicResearch } from './public-research'
type Hit = { name: string; symbol: string; note: string; href: string; research?: boolean }
export function Finder() {
  const [open, set] = React.useState(false)
  React.useEffect(() => {
    const keyboard = (e: KeyboardEvent) => {
      if (e.defaultPrevented || document.querySelector('dialog[open]')) return
      if (
        (e.key === '/' && !(e.target as Element)?.closest('input,select,textarea,[contenteditable]')) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault()
        set(true)
      }
    }
    document.addEventListener('keydown', keyboard)
    return () => document.removeEventListener('keydown', keyboard)
  }, [])
  return (
    <>
      <button
        className="toolbar-icon find-trigger"
        title="搜索股票  ⌘ K"
        aria-label="全站搜索"
        onClick={() => set(true)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round">
          <circle cx="10" cy="10" r="7" />
          <path d="m16 16 5 5" />
        </svg><span>搜索股票</span><kbd>⌘ K</kbd>
      </button>
      {open && <Lookup close={() => set(false)} />}
    </>
  )
}
function Lookup({ close }: { close: () => void }) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const [q, set] = React.useState('')
  const [us, select] = React.useState(false)
  const [foreign, fill] = React.useState<Hit[]>()
  const [error, fail] = React.useState(false)
  const unlocked = !!token()
  const d = useDesk(unlocked)
  const [research, setResearch] = React.useState<PublicResearch | null>()
  React.useEffect(() => {
    dialog.current?.showModal()
    input.current?.focus()
    if (token() && !d.hub) void d.refresh()
  }, [])
  React.useEffect(() => {
    if (unlocked) return
    let active = true
    source('public-research.json')
      .then((r) => r.json())
      .then((raw) => {
        if (active) setResearch(readPublicResearch(raw, day()))
      })
      .catch(() => {
        if (active) setResearch(null)
      })
    return () => { active = false }
  }, [unlocked])
  React.useEffect(() => {
    const t = token()
    if (!us || !t || foreign) return
    const ctl = new AbortController()
    fail(false)
    fetch(root + 'us/portfolio.enc', { cache: 'no-store', signal: ctl.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return r.text()
      })
      .then((raw) => decrypt(raw, t))
      .then((obj) => {
        if (ctl.signal.aborted || token() !== t) return
        const names = new Map<string, string>()
        const add = (code: string, n?: string) => {
          if (!code) return
          const s = code.replace(/\.US$/, '')
          names.set(s, obj.display?.[s] || n || s)
        }
        for (const x of obj.ibkr.positions) if (x.currency === 'USD') add(x.contract_description)
        for (const x of obj.longbridge.list.flatMap((z: any) => z.stock_info))
          if (x.market === 'US') add(x.symbol, x.symbol_name)
        for (const x of obj.extraHoldings || []) add(x.symbol)
        fill(
          [...names].map(([symbol, name]) => ({
            symbol,
            name,
            note: '美股持仓报告',
            href:
              root +
              'us/holdings/?stock=' +
              encodeURIComponent(symbol) +
              (obj.fundSymbols?.includes(symbol) ? '#funds' : '#stock-detail'),
          })),
        )
      })
      .catch(() => {
        if (!ctl.signal.aborted) fail(true)
      })
    return () => ctl.abort()
  }, [us, foreign])
  const hits = new Map<string, Hit>()
  if (unlocked && us) {
    for (const x of foreign || []) hits.set(x.symbol, x)
  } else {
    const companies = unlocked ? d.hub?.stocks : research?.stocks
    for (const x of companies || [])
      hits.set(x.symbol, {
        name: x.name,
        symbol: x.symbol,
        note: x.industry + ' · ' + ('permission' in x ? x.permission : board(x.symbol)),
        href: researchLink(x.symbol),
      })
    for (const r of d.rows) {
      if (!unlocked && !r.study) continue
      hits.set(r.symbol, {
        symbol: r.symbol,
        name: r.name,
        href: jump(r.symbol),
        note: r.industry + (unlocked && r.plan ? ' · 持仓' : ' · 跟踪'),
        research: hits.has(r.symbol),
      })
    }
  }
  const term = q.trim().toUpperCase()
  const result = [...hits.values()].filter((x) =>
    (x.name + ' ' + x.symbol + ' ' + x.note).toUpperCase().includes(term),
  )
  const loading = us ? !foreign && !error : d.busy || (!unlocked && research === undefined)
  const failed = us ? error : d.error && (unlocked || research === null)
  return (
    <dialog
      ref={dialog}
      className="finder"
      aria-label="查找股票"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div>
        <div className="find-bar">
          <input
            autoComplete="off"
            ref={input}
            placeholder="搜索名称、代码或行业"
            aria-label="名称、代码或行业"
            value={q}
            onChange={(e) => set(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && result.length)
                location.assign(result[0].href)
            }}
          />
          <button onClick={() => dialog.current?.close()}>取消</button>
        </div>
        <div className="choices">
          <button aria-pressed={!us} onClick={() => select(false)}>
            A 股与港股
          </button>
          {unlocked && (
            <button aria-pressed={us} onClick={() => select(true)}>
              美股持仓
            </button>
          )}
          <small>{result.length} 个结果</small>
        </div>
        <div className="find-list">
          {result.map((x) => (
            <div key={x.symbol}>
              <a href={x.href}>
                <b>
                  {x.name}　{x.symbol}
                </b>
                <small>{x.note}</small>
              </a>
              {x.research && <a href={researchLink(x.symbol)}>研究 ↗</a>}
            </div>
          ))}
          {!result.length && (
            <p>
              {failed
                ? '读取失败，请重新打开搜索。'
                : loading
                  ? '正在读取…'
                  : '没有匹配结果'}
            </p>
          )}
        </div>
        {!unlocked && !d.error && research === null && <p role="status">研究榜暂未载入，搜索仅覆盖机会跟踪。</p>}
        {!unlocked && d.error && research && <p role="status">跟踪数据暂未载入，搜索仅覆盖研究榜。</p>}
      </div>
    </dialog>
  )
}
