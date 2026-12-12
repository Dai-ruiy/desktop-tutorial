import React from 'react'

type Quote = {planExpiresAt?:string;symbol:string;tradeDate:string;close:number;note:string;name:string;industry:string;currency:string}
type Plan = {paused?:boolean;guard?:string;order:number;priority:string;reduce:string;trigger:string;cover:string;t:string;limit:string;cancel:string;business:string;validOn:string}
type Study = {paused?:boolean;studyExpiresAt:string;permission:string;style:string;rank:number;watch:string;entry:string;eligible:boolean;low:number;high:number;entryLow:number|null;entryHigh:number|null;check:string;businessDate:string;businessEvidence:string;validThrough:string;review:string;alternative:string;distanceText:string;entryDistanceText:string;version:string;atr:number}
type Row = Quote & {study?:Study;plan?:Plan}
type PublicRow = Quote & Study
const modes = {priority:'先看需要复核的',entry:'离首笔区间最近',watch:'离观察区间最近',risk:'持仓风险优先',rank:'行业内综合排名'}
type Mode=keyof typeof modes
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
function staleStudy(r:Row){
 return !r.study||r.study.paused||!(Date.parse(r.study.studyExpiresAt)>Date.now())
}
function stalePlan(r:Row){
 return !r.plan||r.plan.paused||!(Date.parse(r.planExpiresAt||'')>Date.now())
}
async function source(path:string){
 const response=await fetch('./'+path,{cache:'no-store'})
 if(!response.ok)throw Error()
 return response
}
const keyName='jybd-report-key-v1'
async function openPlans(token:string,version:string,rows:Row[]){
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
async function studies(){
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
function gap(r:Row,first:boolean){
 const s=r.study
 if(!s||r.note||staleStudy(r))return Infinity
 const [l,h]=first?[s.entryLow,s.entryHigh]:[s.low,s.high]
 if(l==null||h==null)return Infinity
 return Math.max(0,r.close/h-1,1-r.close/l)
}
function label(r:Row){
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
function Card({r,index}:{r:Row;index:number}){
 const s=r.study,p=r.plan
 return <article className="monitor-card" data-code={r.symbol}>
  <div className="monitor-card-top"><span className="monitor-position">{index}</span><span className="monitor-industry">{r.industry}</span><b className="monitor-status">{label(r)}</b></div>
  <h2>{r.name}<small>{r.symbol}</small></h2>
  {s&&<p className="watch-meta">{s.permission} · {s.style} · 行业内第 {s.rank} 名</p>}
  <div className="monitor-quote"><span>{r.tradeDate} 收盘</span><b>{r.close} {r.currency}</b></div>
  {r.note&&<p>保留原收盘 · {r.note}</p>}
  {p&&<section className="watch-held"><b>{stalePlan(r)?'原计划已到期或暂停 · 仅回看':day()<p.validOn?'待生效 · 仅 '+p.validOn+' 有效':'持仓复核 · 仅 '+p.validOn+' 有效'}</b>
   {stalePlan(r)&&<p>原价位不再发出操作提示，仍跟踪新增风险。</p>}
   <small>计划日 {p.validOn} · {p.priority}</small>
   <p><strong>减仓</strong>　{p.reduce}</p><p>{p.trigger}</p>
   <p><strong>回补</strong>　{p.cover}</p><p><strong>做 T</strong>　{p.t}</p>
   <p>{p.cancel}</p><details><summary>加仓限制与经营条件</summary><p>{p.limit}</p><p>{p.business}</p></details>
  </section>}
  {s&&<>
   <div className="monitor-range"><span>{staleStudy(r)?'历史观察区间 · 已停用':'观察区间'}</span><strong>{s.watch}</strong><small>{s.distanceText}</small></div>
   <div className="monitor-range"><span>{staleStudy(r)?'历史首笔区间 · 已停用':'首笔建仓'}{!s.eligible&&' · 仅研究'}</span><strong>{s.entry}</strong>{s.entryLow!==null&&<small>{s.entryDistanceText}</small>}</div>
   <p className="monitor-action">{s.check}</p>
   {s.alternative&&<p className="watch-meta">主板候补 · {s.alternative}</p>}
   <footer>有效至 {s.validThrough}　<a href={s.businessEvidence} target="_blank" rel="noreferrer">核验依据 ↗</a></footer>
   <details><summary>复核日期与失效条件</summary>经营核对 {s.businessDate} · {s.review}</details>
  </>}
 </article>
}
export function Monitor(){
 const [,tick]=React.useReducer((n:number)=>n+1,0)
 React.useEffect(()=>{
  const handle=window.setInterval(tick,30000)
  window.addEventListener('focus',tick)
  return ()=>{window.clearInterval(handle);window.removeEventListener('focus',tick)}
 },[])
 const [mode,setMode]=React.useState<Mode>('priority')
 const [industry,setIndustry]=React.useState(''),[filter,setFilter]=React.useState(''),[q,setQ]=React.useState('')
 const [all,setAll]=React.useState<Row[]>([]),[message,setMessage]=React.useState('正在核对收盘与区间版本')
 React.useEffect(()=>{
  let seq=0
  const refresh=async()=>{
   const current=++seq
   setAll([]);setFilter('');setIndustry('');setQ('')
   try{
    const {rows,version}=await studies()
    if(current!==seq)return
    setAll(rows)
    try{
     const token=localStorage.getItem(keyName)
     if(!token){setMessage('仅显示公开研究。请在本机解锁 A 股持仓后返回，合并查看私人策略。');return}
     const merged=await openPlans(token,version,rows)
     if(current===seq){setAll(merged);setMessage('已在本机解密持仓策略，重合证券合并显示。持仓请以实际账户为准。')}
    }catch{if(current===seq)setMessage('持仓未解锁或版本不同，暂时只展示公开研究。请刷新或重新解锁。')}
   }catch{if(current===seq)setMessage('收盘和区间版本不一致或暂未载入，请刷新后再看。')}
  }
  const change=(e:StorageEvent)=>{if(!e.key||e.key===keyName)refresh()}
  const page=(e:PageTransitionEvent)=>{if(e.persisted)refresh()}
  refresh();window.addEventListener('storage',change);window.addEventListener('pageshow',page)
  return ()=>{seq++;window.removeEventListener('storage',change);window.removeEventListener('pageshow',page)}
 },[])
 const lastDate=all.map(r=>r.tradeDate).sort().at(-1)
 const valid=all.filter(r=>!r.note&&r.tradeDate===lastDate)
 const inBand=(r:Row,first:boolean)=>{
  const s=r.study
  if(!s||staleStudy(r))return false
  const [l,h]=first?[s.entryLow,s.entryHigh]:[s.low,s.high]
  return l!=null&&h!=null&&r.close>=l&&r.close<=h
 }
 const held=all.filter(r=>r.plan).length
 const weight=(r:Row)=>r.plan?r.plan.order:!r.study?.eligible?100:r.note||staleStudy(r)?80:r.close<r.study.low?10:gap(r,true)===0?11:gap(r,false)===0?12:gap(r,false)<=.0300001?13:14
 const sort=(r:Row)=>mode==='rank'?r.study?.rank??99:mode==='risk'?r.plan?.order??99:mode==='priority'?weight(r):gap(r,mode==='entry')
 const rows=all.filter(r=>(!industry||r.industry===industry)&&(!filter||(filter==='held'?r.plan:filter==='eligible'?r.study?.eligible&&!staleStudy(r)&&!r.note:filter==='research'?r.study:filter==='inside'?valid.includes(r)&&inBand(r,false):r.study&&!r.study.eligible))&&(r.name+r.symbol).toLowerCase().includes(q.trim().toLowerCase()))
 .sort((a,b)=>(mode==='rank'?a.industry.localeCompare(b.industry,'zh'):0)||sort(a)-sort(b)||weight(a)-weight(b)||gap(a,true)-gap(b,true)||a.symbol.localeCompare(b.symbol))
 return <main className="monitor-main"><p className="monitor-kicker">2027 股市预期　/　A 股与港股</p><h1>建仓与持仓跟踪</h1>
 <p className="monitor-subtitle">八行业研究 · 收盘快照 · 北京时间</p>
 {all.length>0&&<section className="watch-summary">{[['同日收盘',valid.length+' / '+all.length],['观察区间内',valid.filter(r=>inBand(r,false)).length],['首笔区间内',valid.filter(r=>inBand(r,true)).length],['行情截至',lastDate]].map(([name,v])=><div key={name}><span>{name}</span><b>{v}</b></div>)}</section>}
 {all.length>0&&<p className="watch-tip">到期或暂停 · 研究 {all.filter(r=>r.study&&staleStudy(r)).length} 只{held>0&&' · 持仓 '+all.filter(r=>r.plan&&stalePlan(r)).length+' 只'}。已停用区间不计入到价统计。</p>}
 <div role="status" className="monitor-callout"><span>{message}　<a href="../h/">A 股持仓 ↗</a></span></div>
 {!!held&&<details className="watch-tip"><summary>持仓减仓、回补与做 T 的共同条件</summary><p>{all.find(r=>r.plan)?.plan?.guard}</p></details>}
 <p className="watch-tip">进入观察区间先核实经营情况。触及首笔区间还要确认止跌和风险预算。港股与受限股不提示新买入。过期价位仅供回看。</p>
 <section className="monitor-controls"><label>排序<select value={mode} onChange={e=>setMode(e.target.value as Mode)}>{Object.entries(modes).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 <label>范围<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">全部</option>{!!held&&<option value="held">持仓复核</option>}<option value="research">行业研究</option><option value="eligible">主板有首笔区间</option><option value="inside">收盘在观察区间</option><option value="only">仅研究或压力测试</option></select></label>
 <label>行业<select value={industry} onChange={e=>setIndustry(e.target.value)}><option value="">全部行业</option>{[...new Set(all.map(r=>r.industry))].map(v=><option key={v}>{v}</option>)}</select></label>
 <input aria-label="搜索名称或代码" placeholder="名称或代码" value={q} onChange={e=>setQ(e.target.value)}/><span>显示 {rows.length} 只</span></section>
 <details className="watch-tip"><summary>排序说明、市场观点和历史排名</summary><p>先按持仓复核顺序，再看跌破观察区间、触及首笔和接近观察价的主板股。距离排序按最近边界计算，区间内为零。</p>{React.createElement('research-summary')}<p><a href="./review.html">查看历史四行业排名 ↗</a></p></details>
 <section className="monitor-grid">{rows.map((r,i)=><Card key={r.symbol} r={r} index={i+1}/>)}</section></main>
}
