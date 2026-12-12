import React from 'react'
import {createRoot} from 'react-dom/client'
import {decrypt, root, token, keyName} from './desk-data'

const signal='desk.lock', remembered='desk.remember'
const supplied=location.hash.slice(1)
const linkKey=/^[A-Za-z0-9_-]{43}$/.test(supplied)?supplied:''
if(linkKey) history.replaceState(null,'',location.pathname+location.search)
let generation=0
function clearTab(){
 generation++
 sessionStorage.removeItem(keyName)
 for(const k of Object.keys(sessionStorage))if(k.startsWith('desk.'))sessionStorage.removeItem(k)
}
function reloadLocked(){
 clearTab()
 document.body.replaceChildren()
 const page=new URL(location.href)
 for(const k of [...page.searchParams.keys()])if(k!=='view')page.searchParams.delete(k)
 location.replace(page.href)
}
export function forget(){
 localStorage.removeItem(keyName)
 localStorage.removeItem(remembered)
 localStorage.setItem(signal,crypto.randomUUID())
 reloadLocked()
}
function sync(){
 try{
  if(sessionStorage.getItem('desk.epoch')!==(localStorage.getItem(signal)||'')){
   clearTab()
   sessionStorage.setItem('desk.epoch',localStorage.getItem(signal)||'')
  }
  // Keep previous installations usable in this session, without persistent opt-in.
  const previous=localStorage.getItem(keyName)
  if(previous&&!localStorage.getItem(remembered)){
   sessionStorage.setItem(keyName,previous)
   localStorage.removeItem(keyName)
  }
 }catch{/* Access will request a new key if storage is disabled. */}
}
sync()
window.addEventListener('storage',e=>{
 if(e.key===signal||e.key===null)reloadLocked()
 else if(e.key===keyName&&e.newValue){
  sessionStorage.removeItem(keyName)
  if(document.getElementById('pair-app'))location.replace(root+'h/')
  else location.reload()
 }
})
const loaded=token()
window.addEventListener('pageshow',e=>{if(e.persisted){sync();if(loaded!==token()) location.reload()}})
export function rememberDevice(t:string){
 sessionStorage.removeItem(keyName)
 localStorage.setItem(remembered,'1')
 localStorage.setItem(keyName,t)
}
export function unlockLink(){
 return root+'h/?back='+encodeURIComponent(location.pathname+location.search+location.hash)
}
export function access(mount:HTMLElement,us:boolean,ready:(payload:any)=>void){
 const dom=createRoot(mount)
 async function submit(value:string,persist:boolean,fromStore=false){
  const run=generation
  let data
  try{
   const epoch=localStorage.getItem(signal)
   let t=value.trim()
   if(/^https?:/.test(t))t=new URL(t).hash.slice(1)
   if(!/^[A-Za-z0-9_-]{43}$/.test(t))throw Error()
   const blob=us?await fetch(root+'us/portfolio.enc',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.text()}):document.querySelector('#mobile-ciphertext')?.textContent
   data=await decrypt(blob?.trim()||'',t)
   if(run!==generation||epoch!==localStorage.getItem(signal))return
   // An automatic decrypt may finish after a lock in another tab. Never write its old key back.
   if(fromStore){
    if(token()!==t)return
   }else if(persist)rememberDevice(t)
   else {sessionStorage.setItem(keyName,t);localStorage.removeItem(keyName);localStorage.removeItem(remembered)}
  }catch{
   if(run===generation)show('未能解锁，请检查密钥、网络和浏览器存储权限后重试。')
   return
  }
  const back=new URLSearchParams(location.search).get('back')
  if(back){
   const dest=new URL(back,location.origin)
   if(dest.origin===location.origin&&dest.href.startsWith(root)&&!dest.searchParams.has('back')){
    location.replace(dest.href);return
   }
  }
  dom.unmount()
  ready(data)
 }
 function show(message=''){
  dom.render(<section className="ds-panel access-box">
   <h2>{us?'解锁美股持仓':'解锁投资观察'}</h2>
   <p>仅在本机解密，默认只在当前标签页保留访问权限。</p>
   <input aria-label="解锁链接或访问密钥" type="password" autoComplete="off" placeholder="粘贴解锁链接或访问密钥" onKeyDown={e=>{if(e.key==='Enter')mount.querySelector('button')?.click()}}/>
   <label><input type="checkbox"/> 在这台私人设备上记住密钥</label>
   <button type="button" className="ds-primary" onClick={e=>{
    const inputs=mount.querySelectorAll('input')
    const raw=inputs[0].value;inputs[0].value=''
    e.currentTarget.disabled=true
    void submit(raw,inputs[1].checked).finally(()=>{const button=mount.querySelector('button');if(button)button.disabled=false})
   }}>{us?'打开持仓报告':'打开报告'}</button>
   <a className="pair-link" href={root+'pair/'}>扫码配对</a>
   {message&&<p role="alert">{message}</p>}
  </section>)
 }
 const t=linkKey||token()
 if(t)void submit(t,false,!linkKey)
 else show()
}
