import React from 'react'
import {RefreshCw,ChevronRight,ArrowUpRight,Layers3,LockKeyhole,Table2,LayoutGrid,Activity} from 'lucide-react'
import {Row,Firm,Study,root,args,modes,Mode,day,stalePlan,staleStudy,monitor,jump,gap,label,inside,enabled,waiting,inDate,distance,usePref,useDesk,useOutlook,localDate} from './desk-data'
import {Review} from './review'
type Desk=ReturnType<typeof useDesk>
const unique=(a:string[])=>[...new Set(a.filter(Boolean))]
function who(r:Row){
 if(r.plan&&stalePlan(r))return '原计划到期或暂停'
 if(r.plan&&day()<r.plan.validOn)return r.plan.validOn.slice(5)+' 复核'
 return label(r)
}
function state(r:Row){
 return r.note||r.plan&&stalePlan(r)||r.study&&staleStudy(r)?'quiet':r.plan?'amber':!r.study?.eligible?'quiet':r.close<r.study.low?'red':inside(r)?'jade':'soft'
}
export function Unlock(){return <div className="ds-panel unlock"><LockKeyhole size={20}/><strong>在这台设备上解锁</strong><p>完整研究、持仓和复盘记录只在本机解密。请先打开持仓报告，解锁后返回本页。</p><a className="ds-primary" href={root+'h/'}>打开持仓报告 <ArrowUpRight size={15}/></a></div>}
function Head({title,note,d}:{title:string;note:string;d:Desk}){
 const date=d.rows.map(r=>r.tradeDate).sort().at(-1)
 return <><div className="ds-head"><div><div className="ds-kicker">{note}</div><h1>{title}</h1></div><button className="ds-refresh" onClick={d.refresh} disabled={d.busy}><RefreshCw size={14}/>{d.busy?'核对中':'检查更新'}</button></div><div className="ds-meta"><span>{date?date+' 收盘 · 非实时':'收盘数据待核'}</span><span role="status">{d.message}</span>{!d.rows.some(x=>x.plan)&&<a href={root+'h/'}>解锁持仓 ↗</a>}</div></>
}
function Gauge({row:r}:{row:Row}){
 const s=r.study
 if(!s||staleStudy(r)||r.note)return null
 const lo=Math.min(s.low,r.close)*.97,hi=Math.max(s.high,r.close)*1.03
 const pc=(x:number)=>(x-lo)*100/(hi-lo)+'%'
 const area=(l:number,h:number)=>({left:pc(l),width:pc(h-l+lo)})
 return <div className="ds-gauge"><div><span style={area(s.low,s.high)}/>{s.entryLow!=null&&s.entryHigh!=null&&<b style={area(s.entryLow,s.entryHigh)}/>}<i style={{left:pc(r.close)}}/></div><small>▏收盘 {r.close}　<span>■ 观察</span>　{s.entryLow!=null&&'■ 首笔模型'}</small></div>
}
function Evidence({f}:{f:Firm}){
 return <section className="ds-evidence">
 <div className="ds-facts"><span>{f.date} · {f.price} {f.currency}</span><span>滚动 PE {f.pe||'—'}</span><span>PB {f.pb||'—'}</span><span>2027 预测 PE {f.forward||'—'}</span><span>预期计入 {f.priced||'待核'}</span><span>{f.pct?'正 PE 分位 '+f.pct[0]+'% · '+f.pct[1]+' 天':'历史分位待核'}</span></div>
 <p><b>业务与订单</b>{f.evidence||f.thesis}</p>
 <p><b>业绩</b>{f.period} · 营收同比 {f.revenue||'—'} · 归母同比 {f.income||'—'} · 经营现金流 {f.cash||'—'} 亿 {f.unit}</p>
 <p><b>估值判断</b>{f.value}</p><p><b>下次核对</b>{f.next}</p>
 {f.news&&<p><b>公告记录</b>{f.news}</p>}
 {f.url?.startsWith('https://')&&<a target="_blank" rel="noreferrer" href={f.url}>公司披露 ↗</a>}　{f.newsURL&&<a target="_blank" rel="noreferrer" href={f.newsURL}>公告原文 ↗</a>}
 </section>
}
function Alt({name}:{name?:string}){
 if(!name)return null
 const code=name.match(/[\d]{5,6}\.(?:SZ|SH|HK)/)?.[0]
 return <p>主板候补　{code?<a href={monitor+'?view=research&q='+code}>{name} ↗</a>:name}</p>
}
function Body({r,f}:{r:Row;f?:Firm}){
 const s=r.study,p=r.plan
 return <div className="ds-body">
 <div className="ds-facts"><b>{r.industry}</b><span>{r.tradeDate} 收盘 {r.close} {r.currency}</span>{s&&<span>{s.permission} · {s.style} · 行业内第 {s.rank} 名</span>}</div>
 {r.note&&<p>保留原收盘 · {r.note}</p>}
 {p&&<section className="watch-held"><b>{stalePlan(r)?'原计划已到期或暂停 · 仅回看':day()<p.validOn?'待生效 · 仅 '+p.validOn+' 有效':'持仓复核 · 仅 '+p.validOn+' 有效'}</b>
 <p>{p.priority} · 计划日 {p.validOn}</p><p><b>减仓</b>{p.reduce}　{inDate(r)&&distance(r,'reduce')}</p><p>{p.trigger}</p><p><b>回补</b>{p.cover}　{inDate(r)&&distance(r,'cover')}</p>
 <p><b>做 T</b>{p.t}</p><p><b>取消</b>{p.cancel}</p><details><summary>加仓限制与经营条件</summary><p>{p.limit}</p><p>{p.business}</p><p>{p.guard}</p></details>
 {r.symbol.endsWith('.HK')?null:<a href={root+'h/?stock='+r.symbol}>持仓详情与 K 线 ↗</a>}</section>}
 {s&&<><Gauge row={r}/><p><b>{staleStudy(r)?'历史观察区间 · 已停用':'观察区间'}</b>{s.watch}　{s.distanceText}</p>
 <p><b>{staleStudy(r)?'历史首笔区间 · 已停用':r.plan?'原首笔模型 · 已持有':s.eligible?'首笔建仓':'首笔模型 · 仅研究'}</b>{s.entry}　{s.entryHigh!==null?s.entryDistanceText:''}</p>
 <p><b>还需核实</b>{s.check}</p><Alt name={s.alternative}/>
 <p>有效至 {s.validThrough} · 经营核对 {s.businessDate}　<a href={s.businessEvidence} target="_blank" rel="noreferrer">核验依据 ↗</a></p><p>{s.review}</p></>}
 {f&&<details><summary>订单、业绩与估值</summary><Evidence f={f}/></details>}
 </div>
}
function Mini({r}:{r:Row}){
 return <a className="ds-mini" href={jump(r.symbol)}><div><b>{r.name}</b><small>{r.symbol} · {r.industry}</small></div><div><b>{r.close} {r.currency}</b><small>{r.plan?who(r):r.study?.entryHigh?'距首笔 '+(gap(r,true)*100).toFixed(1)+'%':who(r)}</small></div><ChevronRight size={16}/></a>
}
const priority=(r:Row)=>r.plan?(stalePlan(r)||r.note?85:r.plan.order):!r.study?.eligible?100:r.note||staleStudy(r)?80:r.close<r.study.low?10:inside(r,true)?11:inside(r)?12:gap(r,false)<=.0300001?13:14
function Snapshot({d}:{d:Desk}){
 const date=d.rows.map(x=>x.tradeDate).sort().at(-1)
 const list=d.rows.filter(r=>r.tradeDate===date&&!r.note),held=d.rows.filter(r=>r.plan),open=list.filter(waiting)
 const insideA=open.filter(r=>inside(r)),other=list.filter(r=>!r.study?.eligible&&inside(r))
 const early=open.filter(r=>r.study&&r.close>r.study.high&&gap(r,false)<=.0300001)
 const toplist=(xs:Row[])=>xs.sort((a,b)=>priority(a)-priority(b)||gap(a,true)-gap(b,true))
 const stats:[string,number,string,string][]=[
 ['持仓复核',held.length,held.length?held.filter(inDate).length+' 条计划生效':'解锁查看','held'],
 ['接近观察',early.length,'上沿外 3% 以内','near'],
 ['主板观察区间内',insideA.length,held.length?'已排除已知持仓':'未核持仓重合','ready'],
 ['主板首笔区间内',open.filter(r=>inside(r,true)).length,'仍需核实条件','first'],
 ['仅研究到价',other.length,'港股及受限等','refIn']]
 const out=useOutlook()
 const work=toplist(open.filter(r=>inside(r)||r.close<(r.study?.low||0)||early.includes(r)))
 const active=held.filter(r=>r.note||stalePlan(r)||inDate(r))
 const tasks=active.length?active:held
 return <>
 <Head d={d} title="今日关注" note="投资观察　/　收盘速览"/>
 {!!list.length&&<>
 <section className="ds-metrics">{stats.map(([t,n,info,v],i)=><a key={v} href={!i&&!held.length?root+'h/':monitor+'?scope='+v}><span>{t}<ArrowUpRight size={14}/></span><b>{!i&&!held.length?'—':n}</b><small>{info}</small></a>)}</section>
 <div className="ds-flash"><Activity size={18}/><div><b>{list.length} / {d.rows.length} 同日收盘</b>　{insideA.length} 只主板在观察区间，{other.length} 只仅研究。{!held.length?'解锁后排除已知持仓。':held.filter(stalePlan).length?'部分原计划已停用，请先核查新风险。':'持仓操作仅看计划有效日。'}价格靠近只供复核。</div></div>
 <div className="ds-split"><section className="ds-panel"><div className="ds-title"><h2>持仓先看</h2><a href={held.length?monitor+'?scope=held':root+'h/'}>全部持仓 ↗</a></div>
 {held.length?<><p className="ds-note">按持仓复核顺序排列 · {inDate(held[0])?'执行前核对实际持仓':'未生效计划不触发操作'}</p>{toplist(tasks).slice(0,5).map(r=><Mini key={r.symbol} r={r}/>)}</>:<Unlock/>}
 </section><section className="ds-panel"><div className="ds-title"><h2>主板机会</h2><a href={monitor+'?scope=open&sort=entry'}>查看全部 ↗</a></div><p className="ds-note">先核风险，再看首笔及观察区间 · 距离按边界计算</p>{work.length?work.slice(0,5).map(r=><Mini key={r.symbol} r={r}/>):<p>暂时没有接近或进入区间的主板股。</p>}</section></div>
 <div className="ds-split"><section className="ds-panel"><div className="ds-title"><h2>市场判断</h2><a href={monitor+'?view=research'}>八行业排名 ↗</a></div>{out&&<p>{out.date}　{out.summary}</p>}<a href={root+'#industry'}>行业强弱与轮动 →</a></section>
 <section className="ds-panel"><div className="ds-title"><h2>最近变化</h2><a href={monitor+'?view=review'}>复盘与检查 ↗</a></div>
 <p>{d.hub?.timeline.length?d.hub.timeline[0].symbol+' · '+d.hub.timeline[0].note:d.hub?'暂无新增的已确认提醒或区间变更。':'解锁后查看私人提醒和复核记录。'}</p><p className="ds-note">经营公告和区间变更以核实记录为准，收盘快照不替代盘中提醒。</p></section></div>
 </>}
 </>
}


function Select({name,v,change,options}:{name:string;v:string;change:(v:string)=>void;options:Record<string,string>}){
 return <label>{name}<select value={v} onChange={e=>change(e.target.value)}>{Object.entries(options).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
}
const opts=(all:string,xs:string[])=>Object.fromEntries([['',all],...unique(xs).map(s=>[s,s])])
function Research({d}:{d:Desk}){
 const out=useOutlook(),hub=d.hub,items=hub?.stocks||[],tracked=new Set(d.rows.map(x=>x.symbol))
 const [q,set]=React.useState(args.get('q')||'')
 const [sector,sect]=React.useState(args.get('sector')||'')
 const [kind,k]=React.useState('rank'),[perm,setP]=React.useState(''),[style,setS]=React.useState('')
 const score=(f:Firm)=>kind==='star'?f.star??999:kind==='ind'?f.ind:kind==='pen'?f.pen:f.rank
 const choices=items.filter(x=>(!sector||x.industry===sector)&&(!perm||x.permission===perm)&&(!style||x.style===style)&&(x.symbol+x.name+x.role).toLowerCase().includes(q.trim().toLowerCase()))
 return <><Head d={d} note="2027　/　市场与公司" title="2027 投资研究"/>
 <section className="ds-panel ds-outlook"><div><h2>春季行情看什么</h2>{out&&<><p>{out.summary}</p><a href={out.source} target="_blank" rel="noreferrer">{out.date} · 弛策原文 ↗</a></>}</div><div><h2>对跟踪的影响</h2><p>{out?.impact} 海外利率预期缓和、国内流动性改善时再评估提前启动的可能。具体公司仍查订单、交付和回款。</p><a href="./review.html">历史归档 · 12 月 9 日四行业榜 ↗</a></div></section>
 {!hub?!d.busy&&<Unlock/>:<>
 <div className="ds-title"><h2>八行业 · 80 只</h2><small>{hub.stamp} 研究版本 · {items[0].date} 估值快照</small></div>
 <div className="ds-controls"><Select name="行业" v={sector} change={sect} options={opts('八行业',items.map(x=>x.industry))}/><Select name="排序" v={kind} change={k} options={{rank:'综合排名',ind:'独立排名',pen:'企鹅法则',star:'弛策评分'}}/><Select name="市场" v={perm} change={setP} options={opts('全部市场',items.map(x=>x.permission))}/><Select name="投资风格" v={style} change={setS} options={opts('全部风格',items.map(x=>x.style))}/><label>搜索<input placeholder="股票、代码或业务" value={q} onChange={e=>set(e.target.value)}/></label></div>
 <p className="ds-note">显示 {choices.length} 只 · 排名均为原行业名次。缺少弛策原分时按两榜综合，缺分不计零。点开查看订单与估值，主板候补按行业综合名次顺延。</p>
 {unique(choices.map(f=>f.industry)).map(name=><section className="ds-panel ds-ranking" key={name}><div className="ds-title"><h2>{name}</h2><a href={monitor+'?sector='+encodeURIComponent(name)}>日常跟踪 ↗</a></div>
 <div className="ds-rankrow ds-headrow"><span>股票 / 市场</span><span>综合</span><span>独立</span><span>企鹅</span><span>弛策 / 分</span><span>估值</span></div>
 {choices.filter(f=>f.industry===name).sort((a,b)=>score(a)-score(b)||a.rank-b.rank).map(f=><details key={f.symbol} open={choices.length===1||undefined}>
 <summary className="ds-rankrow"><span><b>{f.name}</b><small>{f.symbol} · {f.permission}</small></span><span><b>{f.rank}</b><small>{f.score} · {f.sourceCount}</small></span><span>{f.ind}</span><span>{f.pen}</span><span>{f.star??'—'}<small>{f.raw??'无原分'}</small></span><span>{f.pe?'PE '+f.pe:'PB '+(f.pb||'—')}<small>{f.style}</small></span></summary>
 <div className="ds-body"><b>{f.role} · {f.style}</b><p>{f.thesis}</p><p>弛策原表核对　{f.verified}</p><Alt name={f.alt}/>{tracked.has(f.symbol)&&<a href={jump(f.symbol)}>查看当前区间 ↗</a>}<Evidence f={f}/></div></details>)}</section>)}
 </>}</>
}
function Track({d}:{d:Desk}){
 const all=d.rows,date=all.map(r=>r.tradeDate).sort().at(-1)
 const direct=args.has('q')||args.has('sector')||args.has('scope')||args.has('sort')
 function pref(k:string){return direct?args.get(k)||'':undefined}
 const [mode,choose]=usePref('sort','priority',direct?args.get('sort')||'priority':null)
 const [scope,setScope]=usePref('scope','',pref('scope')),[industry,setI]=usePref('industry','',pref('sector')),[q,setQ]=usePref('q','',pref('q'))
 const [style,setS]=usePref('style','',pref('style')),[perm,setP]=usePref('perm','',pref('perm')),[view,setV]=usePref('view','list')
 const current=(r:Row)=>!r.note&&r.tradeDate===date
 const filters:Record<string,(r:Row)=>boolean>={held:r=>!!r.plan,eligible:enabled,open:waiting,research:r=>!!r.study,inside:r=>current(r)&&inside(r),ready:r=>current(r)&&waiting(r)&&inside(r),first:r=>current(r)&&waiting(r)&&inside(r,true),refIn:r=>current(r)&&!r.study?.eligible&&inside(r),near:r=>!!(current(r)&&waiting(r)&&r.study&&r.close>r.study.high&&gap(r,false)<=.0300001),only:r=>!!r.study&&!r.study.eligible}
 const sort=(r:Row)=>mode==='rank'?r.study?.rank??99:mode==='risk'?r.plan?.order??99:mode==='priority'?priority(r):gap(r,mode==='entry')
 const rows=all.filter(r=>(!industry||r.industry===industry)&&(!scope||filters[scope]?.(r))&&(!style||r.study?.style===style)&&(!perm||r.study?.permission===perm)&&(r.name+r.symbol).toLowerCase().includes(q.trim().toLowerCase()))
 .sort((a,b)=>(mode==='rank'?a.industry.localeCompare(b.industry,'zh'):0)||sort(a)-sort(b)||priority(a)-priority(b)||gap(a,true)-gap(b,true)||a.symbol.localeCompare(b.symbol))
 const selected=rows.filter(current),n=(test:(r:Row)=>boolean)=>selected.filter(test).length
 const clear=()=>{[setS,setP,setQ,setI,setScope].forEach(f=>f(''));choose('priority');history.replaceState(null,'',location.pathname)}
 const grid=view==='grid'
 React.useEffect(()=>{
  if(d.busy||!all.length||!direct)return
  if(!all.some(r=>r.plan)&&args.get('scope')==='held')return
  history.replaceState(null,'',location.pathname)
  setScope(scope);setI(industry);setQ(q);setS(style);setP(perm);choose(mode)
 },[d.busy])
 return <><Head title="建仓与持仓跟踪" note="A 股与港股　/　机会跟踪" d={d}/>
 <section className="ds-metrics small">{[['同日收盘',selected.length+' / '+rows.length],['主板观察区间内',n(filters.ready)],['主板首笔区间内',n(filters.first)],['仅研究到价',n(filters.refIn)],['持仓复核',all.some(r=>r.plan)?n(filters.held):'—']].map(([a,b])=><div key={a}><span>{a}</span><b>{b}</b></div>)}</section>
 <p className="ds-note">统计随筛选变化。{all.some(r=>r.plan)?'主板到价剔除已知持仓。':'解锁后核对持仓重合。'}受限及港股仅研究。已到期或暂停的区间不计入到价，离区间的百分比按边界计算。</p>
 <div className="ds-controls"><Select name="排序" v={mode} change={choose} options={modes}/><Select name="范围" v={scope} change={setScope} options={{'':'全部',held:'持仓复核',open:'主板首笔候选',eligible:'主板有首笔区间',research:'行业研究',inside:'收盘在观察区间',near:'接近观察上沿',ready:'主板观察到价',first:'主板首笔到价',refIn:'仅研究到价',only:'仅研究或压力测试'}}/>
 <Select name="行业" v={industry} change={setI} options={opts('全部行业',all.map(r=>r.industry))}/><Select name="市场" v={perm} change={setP} options={opts('研究股市场',all.map(r=>r.study?.permission||''))}/><Select name="风格" v={style} change={setS} options={opts('研究股风格',all.map(r=>r.study?.style||''))}/><label>查找<input value={q} onChange={e=>setQ(e.target.value)} placeholder="名称或代码"/></label>
 </div>
 <div className="ds-tools"><b>显示 {rows.length} 只</b><button onClick={clear}>清空筛选</button><button aria-pressed={!grid} onClick={()=>setV('list')}><Table2 size={15}/>列表</button><button aria-pressed={grid} onClick={()=>setV('grid')}><LayoutGrid size={15}/>卡片</button></div>
 {!rows.length&&!d.busy&&<p className="ds-panel">没有符合条件的股票。{!all.some(r=>r.plan)&&'持仓需先解锁。'}</p>}
 <div className={grid?'ds-cards':'ds-panel ds-list'}>
 {!grid&&<div className="ds-line ds-headrow"><span>股票 / 代码</span><span>行业 / 风格</span><span>收盘</span><span>观察 / 减仓</span><span>首笔 / 回补</span><span>当前状态</span></div>}
 {rows.map((r,i)=>{
 const s=r.study,p=r.plan,f=d.hub?.stocks.find(t=>t.symbol===r.symbol)
 const line=<div className="ds-line"><span><b>{r.name}</b><small>{r.symbol}<i className="ds-phone"> · {r.industry}</i></small></span><span>{r.industry}<small>{s?.style||'持仓专项'}</small></span><span><b>{r.close}</b><small>{r.currency} · {r.tradeDate.slice(5)}</small></span>
 {p?(['reduce','cover'] as const).map(a=><span key={a}>{a==='reduce'?'减仓':'回补'}<small>{inDate(r)?distance(r,a):'有效日 '+p.validOn.slice(5)}</small></span>):(['watch','entry'] as const).map(a=><span key={a}>{staleStudy(r)||r.note?'已停用':s?.[a]}<small>{!staleStudy(r)&&!r.note&&(a==='watch'?s?.distanceText:s?.entryDistanceText)}</small></span>)}
 <span><em className={'ds-tag '+state(r)}>{who(r)}</em><ChevronRight size={14}/></span></div>
 return <article data-code={r.symbol} key={r.symbol} className={grid?'ds-panel':''}>
 <details key={view+'-'+(rows.length===1)} open={grid||rows.length===1||undefined}><summary>{line}</summary><Body r={r} f={f}/></details>
 </article>})}</div>
 <details className="ds-note"><summary>查看跟踪规则与研究排名</summary><p>默认先按有效持仓计划、跌破下沿、触及首笔、接近观察价排序。处于区间内时距离记为零。首笔还需经营证据、企稳及风险预算，回补须有同账户减仓记录。到价不代表成交。</p><a href={monitor+'?view=research'}>八行业四榜对照 ↗</a></details>
 </>
}
export function Monitor({home=false}:{home?:boolean}){
 const d=useDesk(),view=args.get('view')
 return <main className="ds-main">{home||view==='today'?<Snapshot d={d}/>:view==='research'?<Research d={d}/>:view==='review'?<Review {...d}/>:<Track d={d}/>}</main>
}
