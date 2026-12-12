import React from 'react'
import {createRoot} from 'react-dom/client'
import {root} from './desk-data'
import {Sectors} from './sectors'
import {mountIndustryCharts,type Payload} from './industry-charts'
import template from './industry-template.html?raw'

export async function mount(host:HTMLElement){
 const response=await fetch(root+'industry-data.json',{cache:'no-store',signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error()
 const data:Payload=await response.json()
 if(!/^\d{4}-\d{2}-\d{2}$/.test(data.asOf)||data.series.length!==21||
    new Set(data.series.map(x=>x.name)).size!==data.series.length||
    data.series.some(x=>x.end!==data.asOf||x.daily.at(-1)?.[0]!==data.asOf||x.current!==x.daily.at(-1)?.[1]))throw Error()
 const status=document.createElement('div')
 status.className='industry-status'
 status.setAttribute('role','status')
 status.textContent='行业数据截至 '+data.asOf+' 收盘 · 盘中请核对最新行情'
 const box=document.createElement('div'),frame=document.createElement('iframe')
 frame.id='chart-frame'
 frame.title='A 股 20 行业一年走势'
 frame.setAttribute('sandbox','allow-scripts allow-same-origin')
 frame.referrerPolicy='no-referrer'
 frame.addEventListener('load',()=>{
  const doc=frame.contentDocument
  if(!doc?.querySelector('#sector-select'))return
  const style=doc.createElement('style')
  style.textContent=`:root{--page:#f3f6f7;--ink:#1c3933;--line:#e1e9e3;--panel:#fff} .snapshot-card,.asof-card,.hero-panel,.section-block{box-shadow:0 4px 18px #173d2b08} .trend-grid section{background:#f8fbf8} .dashboard-header h1{color:#193d33}`
  doc.documentElement.classList.toggle('night',document.documentElement.classList.contains('night'))
  style.textContent+=`html.night{color-scheme:dark;--page:#0d161a;--ink:#ecf7f2;--muted:#aabfbd;--line:#2b3c40;--panel:#162226;--green:#76debf}
 .night body,.night main{background:var(--page)!important;color:var(--ink)}
 .night :is(.snapshot-card,.asof-card,.hero-panel,.section-block,.trend-grid section,.industry-card,.trend-card,.panel,table,th,td,button,select,input,.ic-box,.ic-card,.ic-shell){background:#162226!important;border-color:#304445!important;color:#dcece9!important}
 .night :is(p,h1,h2,h3,h4,span,small,strong,label,a,summary,.dashboard-header h1){color:#cedfdb!important}.night .ic-loss{color:#60d8ad!important}.night .ic-gain{color:#ff9393!important}
 `
  doc.head.append(style)
  mountIndustryCharts(frame,data)
  createRoot(box).render(<div className="ds-main ds-sector-outer"><Sectors data={data.series} onJump={name=>{
 const doc=frame.contentDocument!,select=doc.querySelector('select')!
 select.value=name;select.dispatchEvent(new Event('change',{bubbles:true}));doc.querySelector('.hero-panel')?.scrollIntoView({behavior:'smooth'})
 }}/></div>)
 },{once:true})
 frame.srcdoc=template.replace('__INDUSTRY_SNAPSHOT__',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
 host.replaceChildren(status,box,frame)
}
