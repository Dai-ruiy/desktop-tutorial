import React from 'react'
import {Home,BarChart3,Wallet,BookOpen,Bell,ChartPie,LockKeyhole,QrCode} from 'lucide-react'
import {root,keyName,token,monitor,args,useDesk,inDate,stalePlan,jump,distance,planLabel} from './desk-data'
const href=location.pathname
const holdings=/\/(h|us\/holdings)\/|mobile-holdings\.html/.test(href)
const us=href.includes('/us/')
export const industry=!!document.querySelector('#industry-root')&&location.hash==='#industry'
export const home=!!document.querySelector('#industry-root')&&!industry
const code=home?'today':holdings?'hold':industry||us?'sector':args.get('view')||'watch'
const entries=[
 ['today','今日关注','今日',root,Home],
 ['sector','市场行业','行业',root+'#industry',BarChart3],
 ['hold','我的持仓','持仓',root+'h/',Wallet],
 ['research','2027 研究','研究',monitor+'?view=research',BookOpen],
 ['watch','机会跟踪','跟踪',monitor,Bell],
 ['review','投资复盘','复盘',monitor+'?view=review',ChartPie],
] as const
import {forget,unlockLink} from './access'
const titles:Record<string,string>={watch:'机会跟踪',research:'2027 投资研究',review:'投资复盘',today:'今日关注'}
if(titles[code])document.title=titles[code]+' · 投资观察'
if(document.querySelector('#industry-root'))window.addEventListener('hashchange',()=>{if(industry!==(location.hash==='#industry'))location.reload()})
export function Navigation(){
 const [saved,update]=React.useState(!!token())
 React.useEffect(()=>{const timer=setInterval(()=>update(!!token()),800);return()=>clearInterval(timer)},[])
 return <><header className="ds-bar"><div><a className="ds-logo" href={root}><BarChart3 size={21}/>投资观察</a>
 <nav aria-label="网站导航">{entries.map(([val,title,short,url,Icon])=><a href={url} key={val} aria-current={val===code?'page':undefined}><Icon size={16}/><span>{title}</span><small>{short}</small></a>)}</nav>
 <div className="pair-tools">{saved&&<a href={root+'pair/'} className="pair-open"><QrCode size={16}/>授权手机</a>}
 {saved?<button onClick={forget} className="ds-lock" title="清除本机保存的解锁凭据"><LockKeyhole size={14}/>锁定</button>:<a className="ds-lock" href={holdings?location.pathname:unlockLink()}><LockKeyhole size={14}/>解锁</a>}</div></div></header>
 {(code==='sector'||holdings)&&<nav className="ds-sub"><a aria-current={!us?'page':undefined} href={root+(holdings?'h/':'#industry')}>A 股{holdings?'持仓':'行业'}</a><a aria-current={us?'page':undefined} href={root+'us/'+(holdings?'holdings/':'')}>美股{holdings?'持仓':'行业'}</a>{holdings&&<a href={monitor+'?view=review'}>资产与复盘 ↗</a>}</nav>}
 </>
}
export function HeldSummary(){
 const d=useDesk(),t=JSON.parse(document.querySelector('#holdings-map-data')?.textContent||'{}')
 const status=t.updateStatus
 const rows=d.rows.filter(x=>x.plan&&!x.symbol.endsWith('HK')).sort((a,b)=>a.plan!.order-b.plan!.order)
 const mismatch=rows.some(x=>x.tradeDate!==t.snapshotDate||![...t.stocks,...t.etfs].some(s=>s.symbol===x.symbol&&s.price===x.close))
 return <section className="ds-panel ds-held"><div className="ds-title"><h2>持仓复核</h2><a href={monitor+'?scope=held'}>减仓、回补与做 T ↗</a></div>
 <p className={mismatch||status?.state!=='success'?'ds-alert':'ds-note'}>行情 {t.snapshotDate}　持仓确认 {t.holdingsConfirmedAt}　研究 {t.researchDate}。{mismatch?'跟踪页与持仓页日期或价格不同，先核对再操作。':status?.reason}{!rows.length&&!d.busy?'跟踪计划未加载。':''}</p>
 <div className="ds-themes">{rows.map(r=><a key={r.symbol} href={jump(r.symbol)}><b>{r.name} ↗</b><small>{r.symbol} · {r.tradeDate.slice(5)}</small><span>{inDate(r)?r.plan?.priority:planLabel(r)}</span>{inDate(r)&&<small>减仓 {distance(r,'reduce')} · 回补 {distance(r,'cover')}</small>}</a>)}</div></section>
}
