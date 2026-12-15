import React from 'react'
import {createRoot} from 'react-dom/client'
import {access} from './access'
import {Monitor} from './monitor'
import {Navigation,home} from './nav'
import './styles.css'
import './desk.css'
import './studio.css'
import './next.css'
import './shell.css'
import './overview.css'
import './markets.css'
import './watch.css'

function retry(target:HTMLElement){
 const button=document.createElement('button')
 button.textContent='加载失败，点此重试'
 button.onclick=()=>location.reload()
 target.replaceChildren(button)
}
const pairing=document.getElementById('pair-app')
if(pairing){
 // A camera can hand its link back to the existing pairing tab.
 window.addEventListener('hashchange',()=>{if(location.hash)location.reload()})
 const fragment=location.hash.slice(1)
 if(fragment)history.replaceState(null,'',location.pathname)
 void import('./pairing').then(m=>m.mount(pairing,fragment)).catch(()=>retry(pairing))
}
const nav=document.querySelector<HTMLElement>('.site-tabs')
if(nav){
 const mount=document.createElement('div')
 mount.className='navigation-root';nav.before(mount)
 createRoot(mount).render(<Navigation/>)
 nav.hidden=true
}
const holdings=document.querySelector<HTMLElement>('#map-import')
if(holdings)void import('./holdings-app').then(m=>m.holdingsApp()).catch(()=>retry(holdings))
const frame=document.getElementById('industry-root')
if(frame){
 if(home){
  document.body.classList.add('ds-home')
  createRoot(frame).render(<Monitor home/>)
 }else{
  frame.textContent='正在核对行业收盘数据…'
  void import('./industry-view').then(m=>m.mount(frame)).catch(()=>retry(frame))
 }
}
const us=document.getElementById('us-app')
if(us){
 void import('./us-app').then(({USApp})=>{
  if(location.pathname.includes('/us/holdings/'))access(us,true,payload=>createRoot(us).render(<USApp payload={payload}/>))
  else createRoot(us).render(<USApp/>)
 }).catch(()=>retry(us))
}
const monitor=document.getElementById('monitor-app')
if(monitor)createRoot(monitor).render(<Monitor/>)
