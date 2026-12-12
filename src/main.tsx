import React from 'react'
import { createRoot } from 'react-dom/client'
import { BarChart3, Layers3, LockKeyhole, ArrowUpRight } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { USApp } from '@/us-app'
import { StockDetail } from '@/stock-detail'
import { Monitor } from '@/monitor'
import { mountIndustryCharts } from '@/industry-charts'
import type { Root } from 'react-dom/client'
import './styles.css'

const isUS = /\/us(?:\/|$)/.test(location.pathname)
const isUSHoldings = /\/us\/holdings(?:\/|$)/.test(location.pathname)
const isMobileAlias = /\/mobile-holdings\.html$/.test(location.pathname)
const isHoldings = /\/h\/?$|\/mobile-holdings\.html$/.test(location.pathname)
import {Navigation,home,industry,HeldSummary} from './nav'
import {IndustryTop} from './sectors'
import './desk.css'
const nav = document.querySelector<HTMLElement>('.site-tabs')
if (nav) {const mount = document.createElement('div'); nav.before(mount); createRoot(mount).render(<Navigation/>); nav.hidden = true}
if (isHoldings) {
  const report = document.querySelector('#map-report')
  let detailRoot: Root | undefined
  let detailMount: HTMLElement | undefined
  let sought=false
  const enhance = () => {
    if(report?.querySelector('#map-stock-detail')&&!report.querySelector('.ds-held-root')){
      const box=document.createElement('div');box.className='ds-held-root'
      report.prepend(box);createRoot(box).render(<HeldSummary/>)
    }
    if(!sought&&report?.querySelector('#map-stock-detail')){
      sought=true
      const q=new URLSearchParams(location.search).get('stock')
      if(q){const stocks=JSON.parse(document.querySelector('#holdings-map-data')?.textContent||'{}').stocks||[]
      const i=stocks.findIndex((s:any)=>s.symbol===q)
      if(i>=0)requestAnimationFrame(()=>{report.querySelector<HTMLElement>('[data-stock-index="'+i+'"]')?.click();report.querySelector('#map-stock-detail')?.scrollIntoView()})
      else requestAnimationFrame(()=>report.querySelector('#map-etfs')?.scrollIntoView())}
    }
    if (detailMount && !detailMount.isConnected) { detailRoot?.unmount(); detailRoot = undefined; detailMount = undefined }
    const detail = report?.querySelector<HTMLElement>('#map-stock-detail')
    const active = report?.querySelector<HTMLElement>('[data-stock-index][aria-pressed="true"]')
    const data = document.querySelector<HTMLScriptElement>('#holdings-map-data')
    if (detail && active && data && !detail.querySelector('.stock-workspace-mount')) {
      try {
        const payload = JSON.parse(data.textContent || '')
        const stock = payload.stocks[Number(active.dataset.stockIndex)]
        const bars = payload.history[stock.symbol]
        if (stock && Array.isArray(bars) && bars.length) {
          const originals = Array.from(detail.children) as HTMLElement[]
          const mount = document.createElement('div')
          mount.className = 'stock-workspace-mount'
          detail.append(mount)
          detailMount = mount
          detailRoot = createRoot(mount)
          detailRoot.render(<StockDetail stock={stock} bars={bars} payload={payload} onReady={() => {if (mount.isConnected) originals.forEach(element => {element.hidden = true})}} />)
        }
      } catch { /* Keep the original report visible if enhancement is unavailable. */ }
    }

    const nativeSelect = report?.querySelector<HTMLSelectElement>('select[aria-label="股票排序方式"]')
    if (nativeSelect && !nativeSelect.dataset.enhanced) {
      nativeSelect.dataset.enhanced = 'true'
      const options = Array.from(nativeSelect.options).map(option => ({ value: option.value, label: option.text }))
      const mount = document.createElement('span')
      mount.className = 'workspace-sort-control'
      nativeSelect.after(mount)
      nativeSelect.classList.add('workspace-native-select')
      nativeSelect.setAttribute('aria-hidden', 'true')
      nativeSelect.tabIndex = -1
      createRoot(mount).render(<Select value={nativeSelect.value} items={options} onValueChange={(value) => {
        if (value && value !== nativeSelect.value) {
          nativeSelect.value = value
          nativeSelect.dispatchEvent(new Event('change', { bubbles: true }))
        }
      }}><SelectTrigger aria-label="股票排序方式" className="workspace-select-trigger"><SelectValue /></SelectTrigger><SelectContent className="workspace-select-menu">{options.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent></Select>)
    }

    const shortcuts = report?.querySelector<HTMLElement>('.map-shortcuts')
    if (shortcuts && !shortcuts.dataset.enhanced) {
      shortcuts.dataset.enhanced = 'true'
      shortcuts.querySelectorAll('a').forEach(a => { a.classList.add('workspace-shortcut'); const icon = document.createElement('span'); icon.textContent = '↗'; icon.setAttribute('aria-hidden','true'); a.append(icon) })
    }
  }
  if (report) new MutationObserver(enhance).observe(report,{childList:true,subtree:true})
  enhance()
}
const frame = document.querySelector<HTMLIFrameElement>('#chart-frame')
const themeIndustry = () => {
  const doc = frame?.contentDocument
  if (!doc?.head || doc.getElementById('workspace-industry-theme')) return
  const style = doc.createElement('style')
  style.id = 'workspace-industry-theme'
  style.textContent = `:root{--page:#f4f6f2;--ink:#1c3933;--line:#e1e9e3;--panel:#fff} .snapshot-card,.asof-card,.hero-panel,.section-block{box-shadow:0 4px 18px #173d2b08} .trend-grid section{background:#f8fbf8} .dashboard-header h1{color:#193d33}`
  doc.head.append(style)
  mountIndustryCharts(frame!)
}
if(frame){
 const box=document.createElement('div')
 frame.before(box)
 if(home){
  document.body.classList.add('ds-home')
  document.title='今日关注 · 投资观察'
  createRoot(box).render(<Monitor home/>)
 }else{
  frame.addEventListener('load',themeIndustry);themeIndustry()
  createRoot(box).render(<IndustryTop frame={frame}/>)
 }
}
void ArrowUpRight

const usRoot = document.getElementById('us-app')
if (usRoot) createRoot(usRoot).render(<USApp holdings={isUSHoldings} />)
const monitorRoot = document.getElementById('monitor-app')
if (monitorRoot) createRoot(monitorRoot).render(<Monitor />)
