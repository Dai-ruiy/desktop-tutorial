import {Finder} from './finder'
import {useChoice} from './preferences'
import React from 'react'
import {LayoutGrid,ChartColumn,Wallet,BookOpen,Crosshair,History,LockKeyhole,QrCode,Moon,Sun,Eye,EyeOff,Smartphone} from 'lucide-react'
import {root,keyName,token,monitor,args,useDesk,inDate,stalePlan,jump,planLabel,accessState} from './desk-data'
const href=location.pathname
const holdings=/\/(h|us\/holdings)\/|mobile-holdings\.html/.test(href)
const us=href.includes('/us/')
export const industry=!!document.querySelector('#industry-root')&&location.hash==='#industry'
export const home=!!document.querySelector('#industry-root')&&!industry
const code=home?'today':holdings?'hold':industry||us?'sector':args.get('view')||'watch'
const entries=[
 ['today','今日关注','今日',root,LayoutGrid],
 ['sector','市场行业','行业',root+'#industry',ChartColumn],
 ['hold','我的持仓','持仓',root+'h/',Wallet],
 ['research','2027 研究','研究',monitor+'?view=research',BookOpen],
 ['watch','机会跟踪','跟踪',monitor,Crosshair],
 ['review','投资复盘','复盘',monitor+'?view=review',History],
] as const
import {forget,unlockLink} from './access'
const titles:Record<string,string>={watch:'机会跟踪',research:'2027 投资研究',review:'投资复盘',today:'今日关注'}
if(!document.getElementById('pair-app')&&titles[code])document.title=titles[code]+' · 投资观察'
if(document.querySelector('#industry-root'))window.addEventListener('hashchange',()=>{if(industry!==(location.hash==='#industry'))location.reload()})
export function Navigation(){
 const [saved,update]=React.useState(!!token())
 const [night,theme]=useChoice('night'),[privateView,hide]=useChoice('privacy')
 const menu=React.useRef<HTMLDetailsElement>(null)
 React.useEffect(()=>{
  const timer=setInterval(()=>update(!!token()),800)
  const close=(e:Event)=>{if(menu.current?.open&&!menu.current.contains(e.target as Node))menu.current.open=false}
  const esc=(e:KeyboardEvent)=>{if(e.key==='Escape'&&menu.current?.open){menu.current.open=false;menu.current.querySelector('summary')?.focus()}}
  document.addEventListener('pointerdown',close);document.addEventListener('keydown',esc)
  return()=>{clearInterval(timer);document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',esc)}
 },[])
 return <><header className="ds-bar"><div><a className="ds-logo" href={root}><svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="11" fill="#086650"/><g fill="none" strokeWidth="3.3" strokeLinecap="round"><path d="M8 23 14 13" stroke="#a6f6c9"/><path d="M15 25 24 10" stroke="white"/><path d="M24 23 28 16" stroke="#8fdbbc"/></g></svg>投资观察</a>
 <nav aria-label="网站导航">{entries.map(([val,title,short,url,Icon])=><a href={url} key={val} aria-current={val===code?'page':undefined}><Icon size={17} strokeWidth={1.75}/><span>{title}</span><small>{short}</small></a>)}</nav>
 <div className="pair-tools"><Finder/>
 <button type="button" className="toolbar-icon" aria-pressed={night} aria-label="深色模式" title={night?'切换浅色':'切换深色'} onClick={theme}>{night?<Sun/>:<Moon/>}</button>
 {saved&&<><button type="button" className="toolbar-icon" aria-pressed={privateView} aria-label="隐藏私人数据" title={privateView?'显示私人数据':'隐藏金额、数量和盈亏'} onClick={hide}>{privateView?<EyeOff/>:<Eye/>}</button>
 <details ref={menu} className="device-menu"><summary aria-label="设备管理" title="设备管理"><Smartphone/></summary><div>
 <b>当前浏览器</b><small>{accessState()?'已在本机记住密钥':'仅本次会话'}</small>
 <a href={root+'pair/'}><QrCode size={16}/>授权手机</a>
 <small>锁定只影响当前浏览器</small></div></details></>}
 {saved?<button onClick={forget} className="ds-lock" title="清除本机保存的解锁凭据"><LockKeyhole size={14}/>锁定</button>:<a className="ds-lock" href={holdings?location.pathname:unlockLink()}><LockKeyhole size={14}/>解锁</a>}</div></div></header>
 {privateView&&saved&&<div className="privacy-msg" role="status"><EyeOff size={15}/>已隐藏金额和计划，股票名称仍可见 <button onClick={hide}>恢复显示</button></div>}
 {(code==='sector'||holdings)&&<nav className="ds-sub"><a aria-current={!us?'page':undefined} href={root+(holdings?'h/':'#industry')}>A 股{holdings?'持仓':'行业'}</a><a aria-current={us?'page':undefined} href={root+'us/'+(holdings?'holdings/':'')}>美股{holdings?'持仓':'行业'}</a>{holdings&&<a href={monitor+'?view=review'}>资产与复盘 ↗</a>}</nav>}
 </>
}
export function HeldSummary(){
 const d=useDesk(),t=JSON.parse(document.querySelector('#holdings-map-data')?.textContent||'{}')
 const status=t.updateStatus
 const rows=d.rows.filter(x=>x.plan&&!x.symbol.endsWith('HK')).sort((a,b)=>a.plan!.order-b.plan!.order)
 const mismatch=rows.some(x=>x.tradeDate!==t.snapshotDate||![...t.stocks,...t.etfs].some(s=>s.symbol===x.symbol&&s.price===x.close))
 const [symbol,select]=React.useState('')
 const [mode,choose]=React.useState<''|'reduce'|'cover'|'t'>('')
 const focus=rows.find(r=>r.symbol===symbol)||rows.find(r=>r.symbol===new URLSearchParams(location.search).get('stock'))||rows[0]
 const plan=focus?.plan
 const switchAction=(v:typeof mode)=>{
  choose(v)
  if(innerWidth<=800)requestAnimationFrame(()=>document.querySelector(v?'.hold-action':'.held-picks')?.scrollIntoView({block:'start'}))
 }
 const modes={reduce:'减仓',cover:'回补',t:'做 T'} as const
 return <section className="ds-held">
 <div className="ds-title"><h2>持仓复核</h2><a href={monitor+'?scope=held'}>全部计划 ↗</a></div>
 <p className={mismatch||status?.state!=='success'?'ds-alert':'ds-note'}>行情 {t.snapshotDate}　持仓确认 {t.holdingsConfirmedAt}　研究 {t.researchDate}。{mismatch?'跟踪页与持仓页日期或价格不同，先核对再操作。':status?.reason}{!rows.length&&!d.busy?'跟踪计划未加载。':''}</p>
 {t.holdingsConfirmedAt!==t.snapshotDate&&<aside className="freshness"><b>持仓与行情日期不同</b> 仓位按 {t.holdingsConfirmedAt||'未确认'} 的记录。请先核对此后成交和可用数量。{t.researchDate!==t.snapshotDate?'研究日期也早于行情，排名仅供参考。':''}</aside>}
 {plan&&<><div className="ds-tabs"><button aria-pressed={!mode} onClick={()=>switchAction('')}>全部持仓</button>{(Object.keys(modes) as (keyof typeof modes)[]).map(k=><button key={k} aria-pressed={mode===k} onClick={()=>switchAction(k)}>{modes[k]}</button>)}</div>
 <div className="hold-layout"><section className="ds-panel"><h3>复核顺序</h3>
 <div className="ds-themes held-picks">{rows.map(r=><a key={r.symbol} href={jump(r.symbol)} aria-current={focus===r?'true':undefined} onClick={e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 e.preventDefault();select(r.symbol)
 if(innerWidth<=800)requestAnimationFrame(()=>document.querySelector('.hold-action')?.scrollIntoView({block:'start'}))
 }}><div><b>{r.name}</b><small>{r.symbol} · {r.industry}</small></div><span className={'ds-tag '+(inDate(r)?'amber':'quiet')}>{planLabel(r)}</span></a>)}</div></section>
 <section className="ds-panel hold-action" aria-live="polite"><div className="ds-title"><h2>{focus.name}</h2><small>{focus.symbol}</small></div>
 <div className="ds-facts"><span>{focus.tradeDate} 收盘 {focus.close} {focus.currency}</span><span>{planLabel(focus)} · {plan.validOn}</span></div>
 <div className="is-personal"><h3>{plan.priority}</h3><p>{plan.trigger}</p>
 {inDate(focus)&&<p className="ds-alert">盘中请看已核实的提醒，收盘快照不能确认是否触发。</p>}
 {stalePlan(focus)&&<p className="ds-alert">计划已过期或暂停，仅供回看。</p>}
 {(Object.keys(modes) as (keyof typeof modes)[]).filter(k=>!mode||k===mode).map(k=><div key={k} className="hold-line"><b>{modes[k]}</b><span>{plan[k]}</span></div>)}
 <div className="hold-line"><b>取消</b><span>{plan.cancel}</span></div></div>
 <div className="ds-title"><a href={jump(focus.symbol)}>核对完整计划 ↗</a><a href={monitor+'?view=review&stock='+focus.symbol}>该股复盘 ↗</a><a href={root+'h/?stock='+focus.symbol}>{t.stocks.some((s:{symbol:string})=>s.symbol===focus.symbol)?'个股与 K 线':'基金详情'} ↗</a></div>
 <button className="back-to-hold" onClick={()=>document.querySelector('.ds-held .ds-tabs')?.scrollIntoView({block:'start'})}>↑ 返回持仓和操作选择</button>
 </section></div></>}
 </section>
}
