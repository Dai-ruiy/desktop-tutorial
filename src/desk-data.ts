import React from 'react'

export type Quote = {planExpiresAt?:string;symbol:string;tradeDate:string;close:number;note:string;name:string;industry:string;currency:string}
export type Plan = {paused?:boolean;guard?:string;order:number;priority:string;reduce:string;trigger:string;cover:string;t:string;limit:string;cancel:string;business:string;validOn:string}
export type Study = {paused?:boolean;studyExpiresAt:string;permission:string;style:string;rank:number;watch:string;entry:string;eligible:boolean;low:number;high:number;entryLow:number|null;entryHigh:number|null;check:string;businessDate:string;businessEvidence:string;validThrough:string;review:string;alternative:string;distanceText:string;entryDistanceText:string;version:string;atr:number}
export type Row = Quote & {study?:Study;plan?:Plan}
export type PublicRow = Quote & Study
export const modes = {priority:'先看需要复核的',entry:'离首笔区间最近',watch:'离观察区间最近',risk:'持仓风险优先',rank:'行业内综合排名'}
export type Mode=keyof typeof modes
export const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
export function staleStudy(r:Row){
 return !r.study||r.study.paused||!(Date.parse(r.study.studyExpiresAt)>Date.now())
}
export function stalePlan(r:Row){
 return !r.plan||r.plan.paused||!(Date.parse(r.planExpiresAt||'')>Date.now())
}
export async function source(path:string){
 const response=await fetch(root+'monitor/'+path,{cache:'no-store'})
 if(!response.ok)throw Error()
 return response
}
export const keyName='jybd-report-key-v1'
export async function openPlans(token:string,version:string,rows:Row[]){
 const decode=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 const packed=decode((await (await source('strategies.enc')).text()).trim())
 const key=await crypto.subtle.importKey('raw',decode(token.replace(/-/g,'+').replace(/_/g,'/')),'AES-GCM',false,['decrypt'])
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:packed.slice(0,12)},key,packed.slice(12))
 const data:{version:string;guard:string;positions:(Quote&{plan:Plan})[]}=JSON.parse(new TextDecoder().decode(plain))
 if(!data.guard||data.version!==version||data.positions.length!==8||new Set(data.positions.map(p=>p.symbol)).size!==8)throw Error()
 const map=new Map(rows.map(r=>[r.symbol,r]))
 for(const p of data.positions){
  const r=map.get(p.symbol)
  if(!p.planExpiresAt||!p.plan||!p.plan.validOn||!p.plan.t||!p.plan.cover||!p.plan.reduce||!(p.close>0)||!p.tradeDate)throw Error()
  if(r&&(r.close!==p.close||r.tradeDate!==p.tradeDate||r.name!==p.name||r.currency!==p.currency))throw Error()
  p.plan.guard=data.guard
  map.set(p.symbol,r?{...r,plan:p.plan,planExpiresAt:p.planExpiresAt}:p)
 }
 if(map.size!==42)throw Error()
 return Array.from(map.values())
}
export async function studies(){
 const [data,closes]=await Promise.all([
  source('confirmed.json').then(r=>r.json() as Promise<{stocks:PublicRow[];version:string;schema:number}>),
  source('closes.json').then(r=>r.json() as Promise<PublicRow[]>)
 ])
 if(data.schema!==6||!data.version||data.stocks.length!==35||closes.length!==35||new Set(data.stocks.map(s=>s.symbol)).size!==35)throw Error()
 const rows:Row[]=data.stocks.map(s=>{
  const c=closes.find(c=>c.symbol===s.symbol)
  if(!s.studyExpiresAt||!c||c.version!==data.version||c.low!==s.low||c.high!==s.high||s.entryLow!==c.entryLow||s.entryHigh!==c.entryHigh||!(c.close>0)||!c.tradeDate||!s.watch||!s.entry)throw Error()
  return {...s,...c,study:{...s,...c}}
 })
 return {rows,version:data.version}
}
export function gap(r:Row,first:boolean){
 const s=r.study
 if(!s||r.note||staleStudy(r))return Infinity
 const [l,h]=first?[s.entryLow,s.entryHigh]:[s.low,s.high]
 if(l==null||h==null)return Infinity
 return Math.max(0,r.close/h-1,1-r.close/l)
}
export function label(r:Row){
 const s=r.study
 if(r.note)return r.note
 if(r.plan)return stalePlan(r)?'持仓待复核':day()<r.plan.validOn?'下个有效日复核':r.plan.priority
 if(!s||staleStudy(r))return '区间待复核'
 if(!s.eligible)return s.entryLow===null?'仅压力测试':'仅研究'
 if(r.close<s.low)return '跌破观察下沿'
 if(gap(r,true)===0)return '首笔待核'
 if(s.entryLow&&r.close<s.entryLow)return '低于首笔 · 先核风险'
 if(gap(r,false)===0)return '观察区间内'
 return gap(r,false)<=0.0300001?'接近观察位':'等价格'
}

export const root = new URL(/\/us\/holdings\//.test(location.pathname)?'../../':/\/(h|us|monitor)\//.test(location.pathname)?'../':'./', location.href).href
export const args=new URLSearchParams(location.search)
export const monitor=root+'monitor/'
export const jump=(code:string)=>monitor+'?q='+encodeURIComponent(code)
export function token(){try{return localStorage.getItem(keyName)||''}catch{return ''}}
export type Firm={symbol:string;name:string;industry:string;rank:number;ind:number;pen:number;star:number|null;raw:number|null;verified:string;sourceCount:string;score:number;price:string;date:string;currency:string;style:string;permission:string;role:string;pe:string;pb:string;forward:string;priced:string;pct:[number,number]|null;next:string;evidence:string;value:string;url:string;alt:string;news:string;newsURL:string;thesis:string;period:string;cash:string;unit:string;income:string;revenue:string}
export type Hub={version:string;stocks:Firm[];stamp:string;timeline:{symbol:string;kind:string;time:string;note:string}[];status:Record<string,any>;lastCheck:string;lastQuote:string;checked:number;funds:Record<string,string>[]}
export async function decrypt(text:string,t:string){
 const bytes=(v:string)=>Uint8Array.from(atob(v),x=>x.charCodeAt(0))
 const buf=bytes(text.trim()),k=await crypto.subtle.importKey('raw',bytes(t.replace(/-/g,'+').replace(/_/g,'/')),'AES-GCM',false,['decrypt'])
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},k,buf.slice(12))))
}
export async function getHub(t:string):Promise<Hub>{
 const o=await decrypt(await (await source('hub.enc')).text(),t)
 if(!o.version||o.stocks?.length!==80||new Set(o.stocks.map((s:Firm)=>s.symbol)).size!==80)throw Error('研究版本')
 return o
}
export function useDesk(){
 const [snapshot,set]=React.useState<{rows:Row[],version:string,hub?:Hub,message:string,busy:boolean}>({rows:[],version:'',message:'正在核对收盘与区间版本',busy:true})
 const [,tick]=React.useReducer(n=>n+1,0)
 const seq=React.useRef(0)
 const refresh=React.useCallback(async()=>{
  const current=++seq.current
  set(s=>({...s,busy:true}))
  try{
   const {rows,version}=await studies()
   const t=token()
   let message='公开研究 · 解锁后可查看私人策略和完整排名',shown=rows,hub:Hub|undefined
   if(t){
    const [v,b]=await Promise.allSettled([openPlans(t,version,rows),getHub(t)])
    if(b.status==='fulfilled'&&b.value.version===version)hub=b.value
    if(v.status==='fulfilled'){
     shown=v.value;message='已在本机解密持仓策略'+(hub?'':' · 研究版本待核')
    }else message='持仓未解锁或版本不同，仅展示公开研究'
   }
   if(current===seq.current&&token()===t)set({rows:shown,hub,version,message,busy:false})
  }catch{if(current===seq.current)set({rows:[],version:'',message:'版本不一致或行情读取失败，已暂停显示。请重新核对。',busy:false})}
 },[])
 React.useEffect(()=>{
  refresh()
  const timer=window.setInterval(()=>{tick()},30000)
  const poll=window.setInterval(()=>{if(!document.hidden)refresh()},300000)
  const visible=()=>{if(!document.hidden)refresh()}
  const show=(e:PageTransitionEvent)=>{if(e.persisted)refresh()}
  window.addEventListener('focus',visible);window.addEventListener('pageshow',show)
  document.addEventListener('visibilitychange',visible)
  return ()=>{++seq.current;window.clearInterval(timer);window.clearInterval(poll);window.removeEventListener('focus',visible);window.removeEventListener('pageshow',show);document.removeEventListener('visibilitychange',visible)}
 },[refresh])
 return {...snapshot,refresh}
}
export const inside=(r:Row,first=false)=>gap(r,first)===0
export const enabled=(r:Row)=>!!r.study?.eligible&&!r.note&&!staleStudy(r)
export const waiting=(r:Row)=>enabled(r)&&!r.plan
export const inDate=(r:Row)=>!!r.plan&&day()>=r.plan.validOn&&!stalePlan(r)&&!r.note
export function band(text=''){const m=text.match(/(\d+\.?\d*)\s*[–—~-]\s*(\d+\.?\d*)/);return m?[+m[1],+m[2]]:null}
export function distance(r:Row,axis:'reduce'|'cover'){
 const b=band(r.plan?.[axis])
 if(!inDate(r)||!b||!r.plan||r.note)return '—'
 const [lo,hi]=b
 return r.close>=lo&&r.close<=hi?'区间内':(r.close<lo?'低 ':'高 ')+Math.abs(r.close-(r.close<lo?lo:hi)).toFixed(3)+' · '+(100*Math.abs(r.close-(r.close<lo?lo:hi))/r.close).toFixed(1)+'%'
}
export const localDate=(date:string)=>!date?'尚无记录':date.length===10?date:isNaN(Date.parse(date))?'待核':new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(date))
export function usePref(k:string,first:string,force?:string|null){
 const key='desk.v2.'+k
 const [v,sv]=React.useState(()=>{try{return force??sessionStorage.getItem(key)??first}catch{return first}})
 const change=(next:string)=>{sv(next);try{sessionStorage.setItem(key,next)}catch{}}
 return [v,change] as const
}
export function useOutlook(){
 const [out,set]=React.useState<{date:string;summary:string;impact:string;source:string}>()
 React.useEffect(()=>{source('outlook.json').then(r=>r.json()).then(set).catch(()=>{})},[])
 return out
}
