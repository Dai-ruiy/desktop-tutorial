import React from 'react'
import {access} from './access'
import { createRoot } from 'react-dom/client'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { StockDetail } from '@/stock-detail'
import type { Root } from 'react-dom/client'
import {HeldSummary} from './nav'
export function holdingsApp(){
  access(document.querySelector('#map-import')!,false,data=>(window as any).renderHoldings(data))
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
        // The snapshot rebuilds and reorders these rows on every sort. Match the
        // displayed code rather than the row index, retaining the original handler.
        report?.querySelectorAll<HTMLButtonElement>('#map-stocks .map-table button:not([aria-pressed])').forEach(button => {
          const label = button.textContent?.match(/^(.+)（(\d{6})）$/)
          if (!label) return
          const code = document.createElement('small')
          code.textContent = label[2]
          button.setAttribute('aria-pressed', String(stock.symbol.slice(0, 6) === label[2]))
          button.replaceChildren(label[1], code)
        })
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
