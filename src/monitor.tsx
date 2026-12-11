import React from 'react'
import confirmed from '../monitor/confirmed.json'

type Stock = {name:string;symbol:string;industry:string;low:number|null;high:number|null;currency:string;eps:string;check:string;source:string;businessStatus:string;businessDate:string;businessEvidence:string}
const stocks:Stock[] = confirmed.stocks
import quotes from './monitor-quotes.json'


type Position = {symbol:string;name:string;price:number;positionDate:string;tag?:string;analysis?:string;check?:string;technical?:{low:number}}
type Report = {stocks:Position[];etfs:Position[];snapshotDate:string}
async function readHoldings():Promise<Report|null>{
 const token=localStorage.getItem('jybd-report-key-v1')
 if (!token) return null
 const response=await fetch('../h/',{cache:'no-store'})
 if (!response.ok) throw Error()
 const doc=new DOMParser().parseFromString(await response.text(),'text/html')
 const decode=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 const packed=decode(doc.querySelector('#mobile-ciphertext')?.textContent?.trim()||'')
 const key=await crypto.subtle.importKey('raw',decode(token.replace(/-/g,'+').replace(/_/g,'/')),'AES-GCM',false,['decrypt'])
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:packed.slice(0,12)},key,packed.slice(12))
 return JSON.parse(new TextDecoder().decode(plain))
}
const sources:Record<string,string>=Object.fromEntries(stocks.map(s=>[s.symbol,s.source]))
const modes={priority:'综合关注优先级',distance:'距离观察区间最近',news:'四家公告专项跟踪',market:'大盘环境适配度（相对涨幅）',risk:'持仓风险优先',code:'股票代码',name:'股票名称'}
const review=new Set(['603893.SH','688099.SH','001270.SZ','688333.SH'])
const returnPct=(q:typeof quotes[number])=>100*(Number(q.last_done)/Number(q.prev_close)-1)
type Close = {symbol:string;close:number;tradeDate:string;low:number|null;high:number|null;distanceText:string;note:string}
function row(s:Stock|undefined,p:Position|undefined,date?:string,close?:Close){

 const symbol=s?.symbol||p!.symbol
 const hk=symbol.endsWith('.HK')
 const q=quotes.find(v=>v.symbol===symbol && v.trade_status==='Normal')
 const benchmark=quotes.find(v=>v.symbol===(hk?'HSI.HK':'000001.SH'))
 const price=close?.close ?? (q?Number(q.last_done):p?.price)
 const gap=s&&s.low!=null&&s.high!=null&&price!=null?100*(price>s.high?price/s.high-1:price<s.low?price/s.low-1:0):undefined
 const relative=(!close || (close.tradeDate===q?.timestamp.slice(0,10) && close.close===Number(q?.last_done)))&&q&&benchmark&&q.timestamp.slice(0,10)===benchmark.timestamp.slice(0,10)?returnPct(q)-returnPct(benchmark):undefined
 const risk=!!(p?.technical?.low && price!=null && price<=p.technical.low)
 const near=gap!==undefined && gap>0 && gap<=3
 const status=risk?'复核持仓风险':gap===undefined?(s&&s.low==null?'观察区间待核定':'核对行情与持仓'):gap<0?'低于观察区间':gap===0?'已在观察区间':near?'距上沿不足或等于 3%，待验证承接':'等待回落'
 const priority=risk?0:gap!==undefined && gap<0?1:gap===0?2:near?3:p?4:5
 return {s,p,close,name:s?.name||p!.name,symbol,industry:s?.industry||p?.tag||'持仓',price,time:q?.timestamp.slice(0,19).replace('T',' ')||date,currency:hk?'港元':'元',gap,relative,risk,priority,status,check:s?.check||p?.check||p?.analysis||'复核持仓计划和最新披露'}
}

export function Monitor(){
 const [closeRows,setCloseRows]=React.useState<Close[]>([])
 React.useEffect(()=>{fetch('./closes.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then((data:Close[])=>{if(Array.isArray(data)&&data.length===stocks.length&&stocks.every(s=>data.some(c=>c.symbol===s.symbol&&Number.isFinite(c.close)&&c.close>0&&c.low===s.low&&c.high===s.high&&/^\d{4}-\d{2}-\d{2}$/.test(c.tradeDate)&&typeof c.distanceText==='string'&&c.distanceText.length>0))) setCloseRows(data)}).catch(()=>{})},[])
 const dates=[...new Set(closeRows.map(c=>c.tradeDate))].sort(); const lastDate=dates.at(-1); const kept=closeRows.filter(c=>c.tradeDate!==lastDate||c.note);
 const [mode,setMode]=React.useState<keyof typeof modes>('priority')
 const [industry,setIndustry]=React.useState('')
 const [report,setReport]=React.useState<Report|null>(null)
 const [message,setMessage]=React.useState('正在读取本机持仓')
 React.useEffect(()=>{readHoldings().then(data=>{setReport(data);setMessage(data?'已加载 A 股账户快照':'解锁 A 股持仓后返回此页即可合并查看')}).catch(()=>setMessage('持仓读取失败，请重新解锁后返回'))},[])
 const positions=[...(report?.stocks||[]),...(report?.etfs||[])]
 const all=[...stocks.map(s=>row(s,positions.find(p=>p.symbol===s.symbol),undefined,closeRows.find(c=>c.symbol===s.symbol))),...positions.filter(p=>!stocks.some(s=>s.symbol===p.symbol)).map(p=>row(undefined,p,report?.snapshotDate))]
 const dist=(r:typeof all[number])=>Math.abs(r.gap??Infinity)
 const rows=all.filter(r=>!industry||r.industry===industry).sort((a,b)=>{
  const fallback=a.priority-b.priority||dist(a)-dist(b)||a.symbol.localeCompare(b.symbol)
  switch(mode){
   case 'distance':return dist(a)-dist(b)||fallback
   case 'news':return Number(review.has(b.symbol))-Number(review.has(a.symbol))||fallback
   case 'market':return (b.relative??-Infinity)-(a.relative??-Infinity)||fallback
   case 'risk':return Number(b.risk)-Number(a.risk)||Number(!!b.p)-Number(!!a.p)||fallback
   case 'name':return a.name.localeCompare(b.name,'zh-CN')
   case 'code':return a.symbol.localeCompare(b.symbol)
   default:return fallback
  }
 })
 return <main className="monitor-main"><p className="monitor-kicker">A 股与港股</p><h1>建仓与持仓跟踪</h1><p className="monitor-subtitle">18 只日常观察股 · 长桥行情快照 · 北京时间</p>
 <div className="monitor-callout" role="status"><b>收盘更新</b><span>{lastDate?`行情截至 ${lastDate} · 该日有效收盘 ${closeRows.length-kept.length}/18 · 沿用旧价或有备注 ${kept.length} 只`:"尚未载入有效收盘表，以下为旧快照，请核对逐只日期"}{kept.length>0?" · "+kept.map(c=>c.symbol).join("、"):""}</span></div>
 <section className="monitor-callout"><b>研究日期与观点</b>{React.createElement('research-summary')}</section>
 <p><a href="./review.html">2027 股市预期 · 四行业 40 股排名与复核 ↗</a></p><p>{message} · <a href="../h/">查看持仓报告 ↗</a></p>
 <section className="monitor-controls"><label>排序<select value={mode} onChange={e=>setMode(e.target.value as keyof typeof modes)}>{Object.entries(modes).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>行业<select value={industry} onChange={e=>setIndustry(e.target.value)}><option value="">全部行业</option>{[...new Set(all.map(r=>r.industry))].map(v=><option key={v}>{v}</option>)}</select></label><span>{rows.length} 只</span></section>
 <details><summary>怎么看这个排序</summary><p>综合排序先看跌至近期低点的已确认持仓，再看跌破区间、已到区间和距上沿 3% 以内的标的。其余持仓优先，同组按距离排序。公告复核优先列出专项跟踪的四家公司。相对涨幅比较股票与同日上证指数或恒生指数的涨跌幅。</p></details>
 <section className="monitor-grid">{rows.map((r,i)=><article className="monitor-card" key={r.symbol}><div className="monitor-card-top"><span className="monitor-position">{i+1}</span><span className="monitor-industry">{r.industry}</span><b className="monitor-status">{r.status}</b></div><h2>{r.name}<small>{r.symbol}{r.symbol.startsWith('688')?' · 科创板':''}</small></h2>{r.p&&<p>已持有 · 持仓确认 {r.p.positionDate}</p>}<div className="monitor-quote"><span>{r.close?'收盘价':'快照价格'}</span><b>{r.price??'待核'} {r.currency}</b></div><div className="monitor-range"><span>价格位置 · 观察区间</span><strong>{r.s&&r.s.low!=null&&r.s.high!=null?r.s.low+' – '+r.s.high+' '+r.currency:r.s?'待核定':'尚无建仓区间'}</strong><small>{r.close?r.close.distanceText:r.gap===undefined?'':r.gap===0?'已在区间内':(r.gap>0?'高于上沿 ':'低于下沿 ')+Math.abs(r.gap).toFixed(1)+'%'}　{r.s?.eps}</small></div>
 <p className="monitor-action">{r.s?'经营核验 · '+r.s.businessStatus+' · ':''}{r.check}{r.s?.businessDate?' · '+r.s.businessDate:''}{r.s?.businessEvidence&&<a href={r.s.businessEvidence}> 核验依据 ↗</a>}</p>{r.relative!==undefined&&<p>相对大盘 {r.relative.toFixed(2)} 个百分点</p>}{sources[r.symbol]&&<a href={sources[r.symbol]} target="_blank" rel="noreferrer">{r.s?.low==null?'经营依据':'区间依据'} · 公司披露 ↗</a>}<footer>{r.close?'交易日期　'+r.close.tradeDate+(r.close.note?' · '+r.close.note:''):'行情时间　'+(r.time||'待核')}</footer></article>)}</section></main>
}
