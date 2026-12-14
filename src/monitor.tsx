import {Controls,useLists} from './organize'
import {Daily} from './today'
import {Comparer} from './compare'
import {StyleFlag,Legend,PriceScale,Sheet,Lead,Pool,Proximity} from './visual'
import {token,current,validPrice,marketOf,board,status,remaining,planLabel} from './desk-data'
import {unlockLink} from './access'
import React from 'react'
import {reviewStatus} from './outlook'
import {RefreshCw,ChevronRight,ArrowUpRight,LockKeyhole,Table2,LayoutGrid,ArrowRight,FileText,Clock3} from 'lucide-react'
import {Row,Firm,Study,root,args,modes,Mode,day,stalePlan,staleStudy,monitor,jump,gap,label,inside,enabled,waiting,inDate,planHint,usePref,useDesk,useOutlook,localDate} from './desk-data'
const Research=React.lazy(()=>import('./research'))
const Review=React.lazy(()=>import('./review').then(m=>({default:m.Review})))
export type Desk=ReturnType<typeof useDesk>
export const unique=(a:string[])=>[...new Set(a.filter(Boolean))]
const who=(r:Row)=>r.plan?planLabel(r):label(r)
function state(r:Row){
 if(!validPrice(r)||r.plan&&stalePlan(r)||!r.plan&&r.study&&staleStudy(r))return 'quiet'
 return r.plan?(inDate(r)?'amber':'quiet'):!r.study?.eligible?'quiet':r.close<(r.study.entryLow||r.study.low)?'red':inside(r,true)?'blue':inside(r)?'jade':near(r)?'amber':'soft'
}
function summary(rows:Row[]){
 const watched=rows.filter(r=>r.study)
 const suspended=watched.filter(staleStudy)
 const missing=rows.filter(r=>!current(r))
 const shut=watched.filter(r=>r.note==='休市')
 return {suspended,missing,shut,expired:watched.length>0&&suspended.length===watched.length}
}
function measure(rows:Row[],test:(r:Row)=>boolean){
 const list=rows.filter(r=>r.study)
 const good=list.filter(r=>validPrice(r)&&!staleStudy(r))
 const n=good.filter(test).length
 return !list.length?'—':!good.length?(list.every(staleStudy)?'待复核':list.every(r=>r.note==='休市')?'休市':'待核'):good.length<list.length?(n?n+' · 部分':'待核'):n
}
export function Unlock(){return <div className="ds-panel unlock"><LockKeyhole size={20}/><strong>在这台设备上解锁</strong><p>完整研究、持仓和复盘记录只在本机解密，解锁后自动返回。</p><a className="ds-primary" href={unlockLink()}>解锁并返回 <ArrowUpRight size={15}/></a></div>}
export function Head({title,note,d}:{title:string;note:string;d:Desk}){
 const {suspended,missing,expired,shut}=summary(d.rows)
 return <><div className="ds-head"><div><h1 title={note}>{title}</h1></div><div className="desk-tools">{title!=="今日关注"&&d.hub&&<Comparer d={d}/>}<button className="ds-refresh" onClick={d.refresh} disabled={d.busy}><RefreshCw size={14}/>{d.busy?'核对中':'检查更新'}</button></div></div>
 <div className="ds-meta"><span><Clock3 size={13}/> 收盘快照 · 非实时</span>{(['A','HK'] as const).map(m=>{
 const rs=d.rows.filter(x=>marketOf(x.symbol)===m)
 return rs.length?<span key={m}>{m==='A'?'A 股':'港股'} {unique(rs.map(x=>x.tradeDate)).sort().join(' / ')} · {status(m).label}</span>:null})}
 <span role="status">{d.message}</span>{!token()&&<a href={unlockLink()}>解锁持仓 ↗</a>}</div>
 {(['A','HK'] as const).some(m=>status(m).live&&d.rows.some(r=>marketOf(r.symbol)===m))&&<div className="session-note">盘中 · 网站按上次收盘复盘，盘中触发请看提醒。</div>}
 {d.error?<div className="ds-alert" role="alert">未取得完整数据，无法判断到价情况。<button onClick={d.refresh}>重试</button></div>:null}
 {(suspended.length>0||missing.length>0||shut.length>0||d.partial)&&<div className="ds-alert" role="status">
 {expired?'全部研究区间已到期或暂停，等待复核。':suspended.length>0?suspended.length+' 只研究区间已停用。':''}
 {missing.length>0&&missing.length+' 只收盘或交易日待核。'}{shut.length>0&&shut.length+' 只休市，保留上次收盘。'}{d.partial&&'持仓未核实。'}仅统计可核实项目。</div>}
 </>
}

function Gauge({row:r}:{row:Row}){
 const s=r.study
 if(!s||staleStudy(r)||!validPrice(r))return null
 return <div className="detail-scale"><PriceScale r={r} expanded/><Legend/></div>
}
export function Evidence({f}:{f:Firm}){
 return <section className="ds-evidence">
 <div className="ds-facts"><span>{f.date} · {f.price} {f.currency}</span><span>滚动 PE {f.pe||'—'}</span><span>PB {f.pb||'—'}</span><span>2027 预测 PE {f.forward||'—'}</span><span>预期计入 {f.priced||'待核'}</span><span>{f.pct?'正 PE 分位 '+f.pct[0]+'% · '+f.pct[1]+' 天':'历史分位待核'}</span></div>
 <p><b>业务与订单</b>{f.evidence||f.thesis}</p>
 <p><b>业绩</b>{f.period} · 营收同比 {f.revenue||'—'} · 归母同比 {f.income||'—'} · 经营现金流 {f.cash||'—'} 亿 {f.unit}</p>
 <p><b>估值判断</b>{f.value}</p><p><b>下次核对</b>{f.next}</p>
 {f.news&&<p><b>公告记录</b>{f.news}</p>}
 {f.url?.startsWith('https://')&&<a target="_blank" rel="noreferrer" href={f.url}>公司披露 ↗</a>}　{f.newsURL&&<a target="_blank" rel="noreferrer" href={f.newsURL}>公告原文 ↗</a>}
 </section>
}
export function Alt({name}:{name?:string}){
 if(!name)return null
 const code=name.match(/[\d]{5,6}\.(?:SZ|SH|HK)/)?.[0]
 return <p>主板候补　{code?<a href={monitor+'?view=research&q='+code}>{name} ↗</a>:name}</p>
}
export function Body({r,f,extra}:{r:Row;f?:Firm;extra?:React.ReactNode}){
 const s=r.study,p=r.plan,liveStudy=!!s&&!staleStudy(r)&&validPrice(r)
 return <div className="ds-body"><div className="stock-quote"><b>{r.currency==='港元'?'HK$':'¥'}{r.close}</b><span className={'ds-tag '+state(r)}>{who(r)}</span></div>
 <div className="ds-facts"><b>{r.industry}</b><span>{r.tradeDate} 收盘 · {r.currency}</span>{s&&<span>{s.permission} · <StyleFlag value={s.style}/> · 行业内第 {s.rank} 名</span>}</div>
 <Controls code={r.symbol} tracked held={!!p} canCompare={!!f}/>
 {r.note&&<p>保留原收盘 · {r.note}</p>}
 {p&&<section className="watch-held is-personal"><b>{stalePlan(r)?'原计划已到期或暂停 · 仅回看':day()<p.validOn?'待生效 · 仅 '+p.validOn+' 有效':planLabel(r)+' · 计划日 '+p.validOn}</b>
 {inDate(r)&&<p className="ds-alert">这里只有上次收盘价。盘中是否触发，请以核实过的提醒为准。</p>}<p>{p.priority} · 计划日 {p.validOn}</p><p><b>减仓</b>{p.reduce}</p><p>{p.trigger}</p><p><b>回补</b>{p.cover}</p>
 <p><b>做 T</b>{p.t}</p><p><b>取消</b>{p.cancel}</p><details><summary>加仓限制与经营条件</summary><p>{p.limit}</p><p>{p.business}</p><p>{p.guard}</p></details>
 {r.symbol.endsWith('.HK')?null:<a href={root+'h/?stock='+r.symbol}>持仓详情与 K 线 ↗</a>}</section>}
 {s&&!liveStudy&&<details className="retired"><summary>{staleStudy(r)?'区间到期或暂停 · 查看历史观察区间':'收盘待核 · 查看历史区间'}</summary>
 <p>{r.tradeDate} 快照，仅供回看。原观察 {s.watch}，原首笔 {s.entry}。</p><p>原有效期至 {s.validThrough} · {s.review}</p><p>{s.check}</p>{!extra&&<Alt name={s.alternative}/>}</details>}
 {s&&liveStudy&&<><Gauge row={r}/><p><b>观察区间</b>{s.watch}　{s.distanceText}</p>
 <p><b>{r.plan?'原首笔模型 · 已持有':s.eligible?'首笔建仓':'首笔模型 · 仅研究'}</b>{s.entry}　{s.entryHigh!==null?s.entryDistanceText:''}</p>
 {!p&&s.eligible&&<p><b>从收盘价算</b>{remaining(r)}</p>}<p><b>还需核实</b>{s.check}</p>{!extra&&<Alt name={s.alternative}/>}
 <p>有效至 {s.validThrough} · 经营核对 {s.businessDate}　<a href={s.businessEvidence} target="_blank" rel="noreferrer">核验依据 ↗</a></p><p>{s.review}</p></>}
 {extra}
 {f&&<details open={!!extra}><summary>订单、业绩与估值</summary><Evidence f={f}/></details>}
 </div>
}
export function Connections({r,d}:{r:Row,d:Desk}){
 const events=d.hub?.events.filter(e=>e.symbol===r.symbol).slice(0,4)||[]
 return <div className="stock-links">
 {events.length>0&&<><b className="is-personal">相关记录</b>{events.map(e=><a className="is-personal" key={e.id} href={monitor+'?view=review&event='+encodeURIComponent(e.id)}>{e.time} · {e.title} ↗</a>)}</>}
 {r.study&&<a href={monitor+'?view=research&q='+encodeURIComponent(r.symbol)}>查行业排名、订单与估值 ↗</a>}
 {r.plan&&<a href={monitor+'?view=review&stock='+r.symbol}>核对提醒与成交记录 ↗</a>}
 </div>
}
function Mini({r}:{r:Row}){
 return <a className="ds-mini" href={jump(r.symbol)}><div><b>{r.name}</b><small>{r.symbol} · {r.industry}</small></div><div><b>{r.plan?who(r):remaining(r)}</b><small>收盘 {r.close} {r.currency}{!r.plan&&r.study?.entryHigh?' · 上沿 '+r.study.entryHigh:''}</small></div><ChevronRight size={16}/></a>
}
const priority=(r:Row)=>r.plan?(stalePlan(r)||r.note?85:r.plan.order):!r.study?.eligible?100:!validPrice(r)||staleStudy(r)?80:r.close<(r.study.entryLow||r.study.low)?10:inside(r,true)?11:inside(r)?12:gap(r,false)<=.0300001?13:14
export function intervalChanged(r:Row){
 const a=r.previous,s=r.study
 return !!(a?.low&&a.high&&s&&validPrice(r)&&!staleStudy(r)&&a.tradeDate<=r.tradeDate&&(a.low!==s.low||a.high!==s.high||a.entryLow!==s.entryLow||a.entryHigh!==s.entryHigh))
}
function Headlines({rows}:{rows:Row[]}){
 const list=rows.filter(r=>r.study&&r.previous&&validPrice(r)&&!staleStudy(r))
 const changes=list.flatMap(r=>{
  const a=r.previous!,s=r.study!
  if(!a.low||!a.high)return []
  const kind=intervalChanged(r)?'区间有调整':
   r.close<s.low&&a.close>=a.low?'跌破观察下沿':
   inside(r,true)&&a.entryLow&&a.entryHigh&&(a.close<a.entryLow||a.close>a.entryHigh)?(s.eligible&&!r.plan?'进入首笔区间 · 待核':'进入参考区间'):
   inside(r)&&(a.close<a.low||a.close>a.high)?'已回到观察区间':!inside(r)&&a.close>=a.low&&a.close<=a.high?'离开观察区间':''
  return kind?[{r,kind}]:[]
 })
 return <section className="ds-panel latest"><div className="ds-title"><h2>与上次收盘相比</h2><a href={monitor+'?view=review'}>公告与复盘 ↗</a></div>
 {!list.length?<p className="ds-note">暂无可比的上次收盘。下一次有效更新后显示变化。</p>:<>
 <small>可比较 {list.length} 只 · {changes.length} 只变化</small>
 {changes.map(({r,kind})=><a className="ds-mini" key={r.symbol} href={jump(r.symbol)}><b>{r.name} · {r.symbol}</b><span>{kind} ↗</span></a>)}</>}
 </section>
}
const near=(r:Row)=>!!(r.study&&waiting(r)&&r.close>r.study.high&&gap(r,false)<=.0300001)
function Snapshot({d}:{d:Desk}){
 const held=d.rows.filter(r=>r.plan),open=d.rows.filter(waiting)
 const eligible=d.rows.filter(r=>r.study?.eligible&&!r.plan)
 const ref=d.rows.filter(r=>r.study&&!r.study.eligible)
 const toplist=(xs:Row[])=>[...xs].sort((a,b)=>gap(a,true)-gap(b,true)||priority(a)-priority(b)||a.symbol.localeCompare(b.symbol))
 const first=measure(eligible,r=>inside(r,true)),risks=open.filter(x=>x.close<(x.study?.entryLow||x.study?.low||0))
 const active=held.filter(inDate)
 const {suspended,missing,expired,shut}=summary(d.rows)
 const incomplete=!!(suspended.length||missing.length||shut.length||d.partial)
 const stats=[
 ['持仓计划',held.length||'—',held.length?active.length+' 条处于交易时段':d.partial?'读取待核':'解锁查看','held'],
 ['接近观察',measure(eligible,near),'上沿外 3% 以内','near'],
 ['主板观察区间内',measure(eligible,r=>inside(r)),held.length?'剔除已知持仓':'持仓重合待核','ready'],
 ['主板首笔区间内',first,'仍需核实条件','first'],
 ['仅研究到价',measure(ref,r=>inside(r)),'受限或仅参考','refIn']] as const
 const out=useOutlook(d.busy)
 const work=[...toplist(risks),...toplist(open.filter(r=>!risks.includes(r)&&(inside(r)||near(r))))]
 const heldRows=held.slice().sort((a,b)=>Number(inDate(b))-Number(inDate(a))||a.plan!.order-b.plan!.order)
 const verified=open.filter(r=>inside(r,true)).length
 const justWatching=open.filter(r=>inside(r)&&!inside(r,true)).length
 const nearby=open.filter(r=>near(r)&&!inside(r,true)).length
 const title=expired?'区间到期，先复核':incomplete?'部分数据待核':risks.length?risks.length+' 只跌破下沿，先核风险':first===0?'主板暂无股票进入首笔区间':first==='—'?'暂无主板样本':first+' 只进入首笔区间，条件待核'
 const link=d.partial?undefined:!held.length?unlockLink():incomplete||risks.length?monitor:first?monitor+'?scope=first':root+'h/'
 const note=d.partial?'持仓未核实，暂时无法排除已持有的股票。':held.length?(active.length?'盘中条件和送达状态请查看实际提醒。':'当前为收盘复核。'):'解锁后可核对持仓。'
 const news=d.recent||[]
 const emphasis=incomplete?'先核对数据，再看区间':risks.length?'低于下沿需先排查风险':verified?'先核订单兑现和止跌条件':justWatching||nearby?'仅观察 '+justWatching+' 只　接近观察 '+nearby+' 只':'暂无接近观察位的主板候选'
 return <><Head d={d} title="今日关注" note="投资观察　/　收盘速览"/>
 {!!d.rows.length&&<>
 <div className="day-grid">
 <Lead title={title} emphasis={emphasis} note={note+'收盘到价仍需核实。'} link={link} retry={d.refresh} action={d.partial?'重新读取':!held.length?'解锁持仓':incomplete||risks.length?'复核跟踪':first?'查看首笔条件':'查看持仓'}/>
 <Pool counts={[verified,justWatching,nearby,open.length-verified-justWatching-nearby]} total={eligible.length} known={!!held.length}/>
 </div>
 <Daily d={d}/>
 <div className="day-grid">
 <Proximity risk={risks.length>0} rows={work.slice(0,5)} incomplete={incomplete} known={!!held.length}/>
 {news.length?<section className="ds-panel today-news"><div className="ds-title"><h2>最近变化</h2><a href={monitor+'?view=review'}>查看复盘 <ArrowRight size={15}/></a></div>
 <div className="bulletins">{news.slice(0,4).map(e=><a className="ds-mini" key={e.id} href={monitor+'?view=review&event='+encodeURIComponent(e.id)}><i><FileText size={17}/></i><div><b>{e.title}</b><small>{d.rows.find(r=>r.symbol===e.symbol)?.name} · {e.symbol}</small><small>{e.time}</small></div><ChevronRight size={15}/></a>)}</div></section>:<section className="ds-panel bulletin-empty"><h2>公告与持仓变化</h2>{held.length?<p>暂无可核对的近期事件。</p>:d.partial?<p>读取失败，请重新检查。</p>:<Unlock/>}</section>}
 </div>
 <section className="ds-metrics">{stats.map(([t,n,info,v],i)=><a key={v} href={!i&&!held.length&&!d.partial?unlockLink():monitor+'?scope='+v}><span>{t}<ArrowUpRight size={14}/></span><b>{n}</b><small>{info}</small></a>)}</section>
 <div className="ds-split more-today"><section className="ds-panel"><div className="ds-title"><h2>持仓风险与计划</h2><a href={held.length||d.partial?monitor+'?scope=held':unlockLink()}>全部持仓 ↗</a></div>
 {held.length?heldRows.slice(0,5).map(r=><Mini key={r.symbol} r={r}/>):<p>{d.partial?'读取持仓失败，请检查更新后重试。':'解锁后显示持仓复核顺序。'}</p>}</section>
 <div><Headlines rows={d.rows}/>
 <section className="ds-panel"><div className="ds-title"><h2>市场判断</h2><a href={monitor+'?view=research'}>观点与行业排名 ↗</a></div>
 {out?<><small>{out.date} 更新 · {reviewStatus(out.validThrough,day())}</small><p>{out.validThrough&&out.validThrough<day()?'上期判断已到期，可在研究页查看历史依据。':out.summary}</p></>:<p>{out===undefined?'正在读取观点…':'观点未载入，请检查更新。'}</p>}
 <a href={root+'#industry'}>行业强弱与轮动 →</a></section></div></div>
 </>}</>
}

function savedBoard(){try{return sessionStorage.getItem('desk.v3.rp')==='主板'?'主板':''}catch{return ''}}
export function Select({name,v,change,options}:{name:string;v:string;change:(v:string)=>void;options:Record<string,string>}){
 return <label>{name}<select value={v} onChange={e=>change(e.target.value)}>{Object.entries(options).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
}
export const opts=(all:string,xs:string[])=>Object.fromEntries([['',all],...unique(xs).map(s=>[s,s])])
function Track({d}:{d:Desk}){
 const all=d.rows
 const lists=useLists()
 const [personal,focusList]=React.useState('')
 const pin=(r:Row)=>Number(lists.pin.includes(r.symbol))
 const canHide=(r:Row)=>!r.plan&&!!r.study&&!staleStudy(r)&&validPrice(r)&&r.close>=(r.study.entryLow||r.study.low)
 const direct=['q','sector','scope','sort','perm'].some(k=>args.has(k))
 const pref=(k:string)=>direct?args.get(k)||'':null
 const [mode,choose]=usePref('sort','priority',direct?args.get('sort')||'priority':null)
 const [scope,setScope]=usePref('scope','',args.get('scope')==='all'?'':pref('scope')),[industry,setI]=usePref('industry','',pref('sector')),[q,setQ]=usePref('q','',pref('q'))
 const [style,setS]=usePref('style','',pref('style')),[perm,setP]=usePref('board',savedBoard(),pref('perm')),[view,setV]=usePref('view','list')
 const [more,setMore]=React.useState(false)
 const [verify,setVerify]=usePref('tVerify','',pref('verify'))
 const filters:Record<string,(r:Row)=>boolean>={held:r=>!!r.plan,eligible:enabled,open:waiting,research:r=>!!r.study,inside:r=>inside(r),ready:r=>waiting(r)&&inside(r),first:r=>waiting(r)&&inside(r,true),refIn:r=>!r.study?.eligible&&inside(r),near,only:r=>!!r.study&&!r.study.eligible}
 const sort=(r:Row)=>mode==='rank'?r.study?.rank??99:mode==='risk'?r.plan?.order??99:mode==='priority'?priority(r):gap(r,mode==='entry')
 const rows=all.filter(r=>personal==='star'?lists.star.includes(r.symbol):personal==='hide'?lists.hide.includes(r.symbol):personal==='pin'?!!pin(r):personal==='all'||direct||!!q||!!scope||!!industry||!!perm||!!style||!!verify||!canHide(r)||!lists.hide.includes(r.symbol)).filter(r=>(!industry||r.industry===industry)&&(!scope||filters[scope]?.(r))&&(!style||r.study?.style===style)&&(!verify||r.study?.style==='兑现待验证')&&(!perm||board(r.symbol)===perm)&&(r.name+r.symbol).toLowerCase().includes(q.trim().toLowerCase()))
 .sort((a,b)=>(mode==='priority'?pin(b)-pin(a):0)||(mode==='rank'?a.industry.localeCompare(b.industry,'zh'):0)||sort(a)-sort(b)||priority(a)-priority(b)||gap(a,true)-gap(b,true)||a.symbol.localeCompare(b.symbol))
 const clear=()=>{focusList('all');sessionStorage.removeItem('desk.v3.rp');for(const f of [setS,setP,setQ,setI,setScope,setVerify])f('');choose('priority');setMore(false)
  if(direct){for(const k of ['scope','industry','q','style','board','sort','tVerify'])sessionStorage.removeItem('desk.v3.'+k);location.replace(location.pathname+'?scope=all')}
 }
 const grid=view==='grid'
 const eligible=rows.filter(r=>r.study?.eligible&&!r.plan)
 const scopes:Record<string,string>={'':'全部',held:'持仓复核',open:'主板首笔候选',eligible:'主板有首笔区间',research:'行业研究',inside:'收盘在观察区间',near:'接近观察上沿',ready:'主板观察到价',first:'主板首笔到价',refIn:'仅研究到价',only:'仅研究或压力测试'}
 const applied=[personal==='star'?'我的收藏':personal==='hide'?'已隐藏':personal==='pin'?'置顶':'',scope?scopes[scope]:'',industry,perm,style,verify?'业绩待验证':'',q].filter(Boolean)
 const chooseScope=(v:string)=>{focusList('');setScope(v);if(v==='held'){setS('');setVerify('')}}
 const held=all.some(r=>r.plan)
 const count=rows.filter(r=>r.plan).length
 const issue=summary(all)
 const pending=issue.missing.length||issue.suspended.length||issue.shut.length
 return <><Head title="机会跟踪" note="A 股与港股　/　机会跟踪" d={d}/>
 {all.length>0&&<>
 <div className="quick-filter">
 <div className="pills" aria-label="快捷范围">{['','held','ready','first','near','only'].map((s,i)=><button key={s} aria-pressed={s?s===scope:!applied.length} onClick={()=>s?chooseScope(s):clear()}><span className="full-pill">{['全部','持仓','观察到价','首笔到价','接近观察','仅研究'][i]}</span><span className="short-pill">{['全部','持仓','观察到价','首笔到价','接近','仅研究'][i]}</span></button>)}</div>
 <div className="searchline"><input aria-label="搜索股票" value={q} onChange={e=>setQ(e.target.value)} placeholder="名称或代码"/><button aria-expanded={more} onClick={()=>setMore(!more)}>{more?'收起':'更多筛选'} {more?'⌃':'⌄'}</button></div>
 <div className={'ds-controls expandable '+(more?'show':'')}><Select name="排序" v={mode} change={choose} options={modes}/><Select name="范围" v={scope} change={chooseScope} options={scopes}/>
 <Select name="行业" v={industry} change={setI} options={opts('全部行业',all.map(r=>r.industry))}/><Select name="市场与类型" v={perm} change={setP} options={opts('全部市场',all.map(r=>board(r.symbol)))}/>{scope!=='held'&&<><Select name="投资风格" v={style} change={v=>{setS(v);if(v)setVerify('')}} options={opts('全部风格',all.map(r=>r.study?.style||'').filter(v=>v!=='兑现待验证'))}/><label className="pending"><input type="checkbox" checked={!!verify} onChange={e=>{setVerify(e.target.checked?'1':'');setS('')}}/>仅看业绩待验证</label></>}</div>
 {token()&&!!(lists.star.length||lists.pin.length||lists.hide.length)&&<div className="custom-tabs choices">
 {([['star','收藏'],['pin','置顶'],['hide','已隐藏']] as const).map(([id,title])=>lists[id].length>0&&<button key={id} aria-pressed={personal===id} onClick={()=>{focusList(personal===id?'':id);for(const f of [setS,setP,setQ,setI,setScope,setVerify])f('')}}>{title} {lists[id].length}</button>)}
 </div>}
 <div className="ds-tools"><b>{rows.length} / {all.length} 只</b><button onClick={clear}>清空筛选</button><button aria-pressed={!grid} onClick={()=>setV('list')}><Table2 size={15}/>列表</button><button aria-pressed={grid} onClick={()=>setV('grid')}><LayoutGrid size={15}/>卡片</button></div>
 {!!(applied.length||mode!=='priority')&&<div className="applied">{[...applied,mode!=='priority'?modes[mode as Mode]:''].filter(Boolean).join(' · ')}</div>}
 </div>
 {rows.length>0&&<div className="compact-count">主板观察 <b>{measure(eligible,r=>inside(r))}</b>　首笔 <b>{measure(eligible,r=>inside(r,true))}</b>　仅研究到价 <b>{measure(rows.filter(r=>!r.study?.eligible),r=>inside(r))}</b>　持仓 <b>{held?count:'—'}</b></div>}
 {!rows.length&&!d.busy&&<p className="ds-panel">{scope==='held'&&!held?(d.partial?'持仓未能加载。请先看上方提示，再重新检查。':'持仓需先解锁。'):pending&&['first','inside','ready','near','open','eligible','refIn'].includes(scope)?'区间或行情尚待核实，当前筛选结果不完整。':'没有符合条件的股票，试试清空筛选。'}</p>}
 <div className={grid?'ds-cards':'ds-panel ds-list'}>
 {!grid&&<div className="ds-line ds-headrow"><span>股票 / 代码</span><span>行业 / 风格</span><span>收盘</span><span>观察 / 减仓</span><span>首笔 / 回补</span><span>当前状态</span></div>}
 {rows.map(r=>{
 const s=r.study,p=r.plan,f=d.hub?.stocks.find(t=>t.symbol===r.symbol)
 const line=<div className="ds-line"><span><b>{r.name}{intervalChanged(r)&&<em className="change-badge">区间有调整</em>}{pin(r)?<i className="pin-label">顶</i>:lists.star.includes(r.symbol)?<i className="pin-label">★</i>:null}</b><small>{r.symbol}<i className="ds-phone">{r.industry} · {s?<StyleFlag value={s.style}/>:board(r.symbol)}</i></small></span><span>{r.industry}<small>{s?<StyleFlag value={s.style}/>:board(r.symbol)}</small></span><span><b><i className="phone-unit">{r.currency==='港元'?'HK$':'¥'}</i>{r.close}</b><small><span className="wide-currency">{r.currency} · </span>{r.tradeDate.slice(5)}</small>{s&&!p&&<PriceScale r={r}/>}</span>
 {p?(['reduce','cover'] as const).map(a=><span key={a}>{a==='reduce'?'减仓':'回补'}<small className="private-note">{planHint(r)}</small></span>):(['watch','entry'] as const).map(a=><span key={a}>{staleStudy(r)||!validPrice(r)?'待复核':s?.[a]}<small>{!staleStudy(r)&&validPrice(r)&&(a==='watch'?s?.distanceText:remaining(r))}</small></span>)}
 <span><em className={'ds-tag '+state(r)}>{who(r)}</em>{!p&&s?.eligible&&<small className="ds-phone">{s.entryHigh&&!staleStudy(r)&&validPrice(r)&&<span className="limit-price">首笔上沿 {s.entryHigh}</span>}{remaining(r)}</small>}<ChevronRight size={14}/></span></div>
 return <article data-code={r.symbol} key={r.symbol}>
 <Sheet key={view+'-'+(rows.length===1)} single={rows.length===1} name={r.name} symbol={r.symbol} inline={grid} summary={<summary>{line}{grid&&s&&!p&&!staleStudy(r)&&validPrice(r)&&<div className="grid-note">观察 {s.watch} · 首笔 {s.entry} · {remaining(r)}</div>}{grid&&p&&<div className="grid-note private-note">{p.priority} · 计划日 {p.validOn}</div>}</summary>}><Body r={r} f={f}/><Connections r={r} d={d}/></Sheet>
 </article>})}</div>
 <details className="ds-note"><summary>查看跟踪规则与研究排名</summary><p>主板到价排除已解锁的持仓。收盘未更新、休市和停用的区间不参与到价统计。回落幅度以收盘价为基数，高于上沿的幅度以上沿为基数。到价后仍要核对经营、止跌、公告和预算。回补须有同账户减仓记录。</p><a href={monitor+'?view=research'}>四榜对照 ↗</a></details>
 </>}</>
}

// Store only presentation state on the current history entry, never symbols or prices.
export function useReturnPosition(ready:boolean){
 const restored=React.useRef(false)
 React.useLayoutEffect(()=>{
  if(!ready||restored.current)return
  restored.current=true
  const state=history.state?.desk
  if(state&&Array.isArray(state.open)&&Number.isFinite(state.top)){
   const details=document.querySelectorAll<HTMLDetailsElement>('main details')
   if(state.count===details.length){
    for(const i of state.open)if(details[i])details[i].open=true
    requestAnimationFrame(()=>window.scrollTo({top:state.top,behavior:'instant'}))
   }
  }
 },[ready])
 React.useEffect(()=>{
  const save=()=>{
   const details=Array.from(document.querySelectorAll<HTMLDetailsElement>('main details'))
   const open=details.flatMap((item,i)=>item.open?[i]:[])
   history.replaceState({...history.state,desk:{open,count:details.length,top:scrollY}},'')
  }
  let timer:number
  const delayed=()=>{clearTimeout(timer);timer=window.setTimeout(save,70)}
  const departing=(e:MouseEvent)=>{if((e.target as HTMLElement)?.closest?.('a[href]'))save()}
  document.addEventListener('click',departing,true)
  document.addEventListener('toggle',delayed,true)
  addEventListener('scroll',delayed,{passive:true})
  return ()=>{
   clearTimeout(timer)
   document.removeEventListener('click',departing,true)
   document.removeEventListener('toggle',delayed,true)
   removeEventListener('scroll',delayed)
  }
 },[])
}
export function Monitor({home=false}:{home?:boolean}){
 const view=args.get('view'),d=useDesk(!home&&view!=='today')
 useReturnPosition(d.rows.length>0&&view!=='review'&&view!=='research')
 return <main className={'ds-main '+(home?'today-page':view==='review'?'review-page':view==='research'?'research-page':'watch-page')}>{home||view==='today'?<Snapshot d={d}/>:view==='research'?<React.Suspense fallback={<p>正在打开研究榜…</p>}><Research d={d}/></React.Suspense>:view==='review'?<React.Suspense fallback={<p>正在打开复盘…</p>}><Review {...d}/></React.Suspense>:<Track d={d}/>}</main>
}
