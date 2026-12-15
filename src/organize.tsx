import React from 'react'
import { decrypt, token } from './desk-data'
export type Group = 'star' | 'pin' | 'hide' | 'compare'
type Choices = Record<Group, string[]>
const empty = (): Choices => ({ star: [], pin: [], hide: [], compare: [] })
const publicLists = empty()
const prefKey = 'observation.private.list.v1'
let prefs = empty(),
  loaded = false,
  transient = false,
  revision = 0
const subs = new Set<() => void>()
function publish(next: Choices) {
  prefs = next
  subs.forEach((f) => f())
}
function subscribe(fn: () => void) {
  subs.add(fn)
  return () => {
    subs.delete(fn)
  }
}
const labels: Record<Group, string> = { star: '收藏', pin: '置顶', hide: '隐藏', compare: '加入对比' }
async function restore() {
  const rev = ++revision,
    t = token()
  try {
    const blob = localStorage.getItem(prefKey)
    const obj = blob && t ? await decrypt(blob, t) : empty()
    if (rev !== revision || token() !== t) return
    const next = empty()
    for (const id of Object.keys(next) as Group[])
      if (Array.isArray(obj[id]))
        next[id] = obj[id]
          .filter((s: unknown) => typeof s === 'string' && /^\d{5,6}\.(SH|SZ|HK)$/.test(s))
          .slice(0, id === 'compare' ? 4 : 150)
    loaded = true
    transient = false
    publish(next)
  } catch {
    if (rev === revision) {
      loaded = true
      transient = true
      publish(empty())
    }
  }
}
if (token()) void restore()
window.addEventListener('private-space-ready', () => {
  if (token()) void restore()
})
addEventListener('storage', (e) => {
  if (e.key === prefKey && token()) void restore()
})
addEventListener('pageshow', (e) => {
  if (e.persisted && token()) void restore()
})
// Only encrypted security identifiers are persisted. These lists never change the alert roster.
export async function save(next: Choices) {
  const t = token()
  if (!t || !loaded) return
  const rev = ++revision
  publish(next)
  try {
    const blob = await encryptLocal(t, next)
    if (rev !== revision || token() !== t) return
    localStorage.setItem(prefKey, blob)
    if (transient) {
      transient = false
      publish({ ...next })
    }
  } catch {
    if (rev === revision) {
      transient = true
      publish({ ...next })
    }
  }
}
export function listsReady() {
  return !!token() && loaded
}
export function useLists() {
  return React.useSyncExternalStore(subscribe, () => token() ? prefs : publicLists)
}
export function toggle(code: string, group: Group) {
  const next = { ...prefs },
    previous = prefs[group]
  if (group === 'compare' && !previous.includes(code) && previous.length >= 4) return
  next[group] = previous.includes(code) ? previous.filter((x) => x !== code) : previous.concat(code)
  if (group === 'pin') next.hide = next.hide.filter((x) => x !== code)
  if (group === 'hide') next.pin = next.pin.filter((x) => x !== code)
  void save(next)
}
export function Controls({
  code,
  tracked,
  held,
  canCompare,
}: {
  code: string
  tracked: boolean
  held: boolean
  canCompare: boolean
}) {
  const state = useLists()
  if (!token()) return null
  const groups: Group[] = tracked ? (held ? ['star', 'pin'] : ['star', 'pin', 'hide']) : []
  if (canCompare) groups.push('compare')
  return groups.length ? (
    <div className="organize">
      <div className="choices">
        {groups.map((g) => {
          const on = state[g].includes(code),
            full = g === 'compare' && !on && state.compare.length >= 4
          return (
            <button
              key={g}
              type="button"
              data-group={g}
              aria-pressed={on}
              disabled={!loaded || full}
              onClick={() => toggle(code, g)}
            >
              {full
                ? '对比已满'
                : on
                  ? g === 'hide'
                    ? '恢复显示'
                    : g === 'compare'
                      ? '移出对比'
                      : '取消' + labels[g]
                  : labels[g]}
            </button>
          )
        })}
        {canCompare && state.compare.length >= 2 && (
          <button className="compare-go" onClick={() => window.dispatchEvent(new Event('desk-compare'))}>
            查看对比 · {state.compare.length}
          </button>
        )}
      </div>
      {transient ? (
        <small>浏览器无法保存，本页临时生效。</small>
      ) : tracked && !held ? (
        <small>隐藏仅影响默认列表，提醒照常保留。</small>
      ) : null}
    </div>
  ) : null
}

async function encryptLocal(t: string, next: unknown) {
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const bytes = Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0))
  const k = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['encrypt'])
  const cipher = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    k,
    new TextEncoder().encode(JSON.stringify(next)),
  )
  return btoa(String.fromCharCode(...iv, ...new Uint8Array(cipher)))
}
import type { Hub } from './desk-data'
type Edition = { date: string; items: Record<string, { rank: number; industry: string; news: string }> }
const rankKey = 'observation.private.editions.v1'
export function useChanges(hub?: Hub) {
  const [base, setBase] = React.useState<Edition>()
  React.useEffect(() => {
    const t = token()
    if (!t || !hub) return
    let active = true
    void (async () => {
      const now: Edition = {
        date: hub.stamp,
        items: Object.fromEntries(
          hub.stocks.map((x) => [x.symbol, { industry: x.industry, rank: x.rank, news: x.newsURL || '' }]),
        ),
      }
      const raw = localStorage.getItem(rankKey)
      const old = raw ? ((await decrypt(raw, t)) as { last: Edition; prior?: Edition }) : undefined
      if (!active || t !== token() || !now.date || (old && old.last.date > now.date)) return
      const prior = old?.last.date === now.date ? old.prior : old?.last
      setBase(prior)
      if (old && JSON.stringify(old.last) === JSON.stringify(now)) return
      const value = await encryptLocal(t, { last: now, prior })
      if (active && t === token() && raw === localStorage.getItem(rankKey))
        localStorage.setItem(rankKey, value)
    })().catch(() => {
      if (active) setBase(undefined)
    })
    return () => {
      active = false
    }
  }, [hub])
  return token() ? base : undefined
}
