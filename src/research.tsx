import {Controls,useChanges} from './organize'
import {Sheet,StyleFlag} from './visual'
import React from 'react'
import {token,type Firm,monitor,jump,sectorLink,usePref,useOutlook,args} from './desk-data'
import {alternatives} from './session'
import {intervalChanged,Body,Connections,Alt,Evidence,Head,Select,Unlock,unique,opts,useReturnPosition,type Desk} from './monitor'

function Substitute({f,items,tracked}:{f:Firm;items:Firm[];tracked:Set<string>}){
 if(f.permission==='主板')return null
 if(f.alt)return <div className="primary-alt"><Alt name={f.alt}/><small>沿用已核实的日常候补</small></div>
 const candidates=alternatives(f,items)
 const next=candidates[0]
 return !next?<p className="fallback-none">本行业后续名次没有主板候补。</p>:
 <div className="fallback"><p>主板顺延 · <a href={monitor+'?view=research&q='+next.symbol}>{next.name}（{next.symbol}）↗</a> · 第 {next.rank} 名</p>
 <small>{tracked.has(next.symbol)?'已在日常跟踪，避免重复计入。':'按行业综合名次顺延，仅供研究，未新增提醒。'}</small>
 {candidates.length>1&&<details><summary>按综合排名查看其余候补</summary>{candidates.filter(x=>x!==next).map(x=><p key={x.symbol}><a href={monitor+'?view=research&q='+x.symbol}>第 {x.rank} 名　{x.name}（{x.symbol}）↗</a>　{tracked.has(x.symbol)?'已跟踪':'仅研究'}</p>)}</details>}</div>
}
export default function Research({d}:{d:Desk}){
 const out=useOutlook(),hub=d.hub,items=hub?.stocks||[],tracked=new Set(d.rows.map(x=>x.symbol))
 const baseline=useChanges(hub)
 useReturnPosition(!!hub)
 const deep=args.has('q')||args.has('sector')
 const option=(s:string,defaultValue='')=>deep?args.get(s)||defaultValue:null
 const [q,set]=usePref('rq','',option('q')),[sector,sect]=usePref('sector','',option('sector'))
 const [kind,k]=usePref('kind','rank',option('order','rank')),[perm,setP]=usePref('rp','',option('market')),[style,setS]=usePref('rs','',option('style'))
 const [value,setValue]=usePref('rankView','rank')
 const [more,expand]=React.useState(false)
 const [pending,setPending]=usePref('rpending','',option('verify'))
 const styles=items.filter(x=>x.style!=='兑现待验证').map(x=>x.style)
 const choices=items.filter(x=>(!sector||x.industry===sector)&&(!perm||x.permission===perm)&&(!style||x.style===style)&&(!pending||x.style==='兑现待验证')&&(x.symbol+x.name+x.role).toLowerCase().includes(q.trim().toLowerCase()))
 const anyStar=choices.some(x=>x.star!=null)
 const sort=kind==='star'&&!anyStar?'rank':kind
 const score=(f:Firm)=>sort==='star'?f.star??999:sort==='ind'?f.ind:sort==='pen'?f.pen:f.rank
 const coverage=items.filter(x=>x.star!=null).length
 const reset=()=>{for(const f of [set,sect,setP,setS,setPending])f('');k('rank');if(deep)location.replace(monitor+'?view=research')}
 return <><Head d={d} note="2027　/　市场与公司" title="2027 研究"/>
 <details className="ds-panel research-summary"><summary><b>春季行情与跟踪条件</b><span>{out?.date||'观点待核'}</span></summary>
 {out?<><p>{out.summary}</p><a href={out.source} target="_blank" rel="noreferrer">{out.date} · 弛策原文 ↗</a><p>{out.impact} 海外利率预期缓和、国内流动性改善时再评估提前启动的可能。具体公司仍查订单、交付和回款。</p></>:<p>市场观点未载入，请稍后重试。</p>}
 <a href="./review.html">历史归档 · 12 月 9 日四行业榜 ↗</a></details>
 {!hub?!d.busy&&!d.error&&(token()?<p className="ds-alert">研究包加载失败或与跟踪版本不符。请检查更新。</p>:<Unlock/>):<>
 <div className="ds-title ranking-top"><b>{unique(items.map(x=>x.industry)).length} 行业 · {items.length} 家</b><small>{hub.stamp} 研究 · {items[0].date} 估值</small></div>
 <div className="industry-pick">
 <Select name="行业" v={sector} change={sect} options={opts('全部行业',items.map(x=>x.industry))}/>
 <div className="ds-tabs" aria-label="按行业筛选">{unique(items.map(x=>x.industry)).map(x=>
 <button key={x} type="button" aria-pressed={sector===x} onClick={()=>sect(sector===x?'':x)}>{x}</button>)}</div>
 <button type="button" className="only-main" aria-pressed={perm==='主板'} onClick={()=>setP(perm==='主板'?'':'主板')}><i aria-hidden="true"/>仅主板</button>
 </div>
 <div className={'ds-controls research-tools '+(more?'show':'')}>
 <label>排序<select value={sort} onChange={e=>k(e.target.value)}><option value="rank">综合排名</option><option value="ind">独立排名</option><option value="pen">企鹅法则</option><option value="star" disabled={!anyStar}>{anyStar?'弛策评分':'弛策暂无原分'}</option></select></label>
 <Select name="市场" v={perm} change={setP} options={opts('全部市场',items.map(x=>x.permission))}/>
 <Select name="投资风格" v={style} change={v=>{setS(v);if(v)setPending('')}} options={opts('全部风格',styles)}/>
 <label>搜索<input placeholder="名称、代码或业务" value={q} onChange={e=>set(e.target.value)}/></label>
 <button className="rank-more" aria-expanded={more} onClick={()=>expand(!more)}>{more?'收起':'更多筛选'} {more?'⌃':'⌄'}</button>
 <label className="pending"><input type="checkbox" checked={!!pending} onChange={e=>{setPending(e.target.checked?'1':'');setS('')}}/>仅看业绩待验证</label>
 </div>
 <div className="rank-switch"><button aria-pressed={value==='rank'} onClick={()=>setValue('rank')}>四榜</button><button aria-pressed={value==='value'} onClick={()=>setValue('value')}>估值与风格</button>
 <button onClick={reset}>{deep?'返回研究榜':'重置'}</button><small>{choices.length} 家</small></div>
 {(style||perm||pending||q)&&<small>{[q,style,perm==='主板'?'仅主板 · 保留原名次':perm,pending?'业绩待验证':''].filter(Boolean).join(' · ')}</small>}
 <div className="ds-section-summary">原分覆盖 {coverage}/{items.length} · 其余按两榜综合，缺分不计零{baseline&&' · 变化对比本机 '+baseline.date+' 版本'}</div>
 {!choices.length&&<p>未找到匹配公司，请重置筛选。</p>}
 {unique(choices.map(f=>f.industry)).map(name=>{
 const group=items.filter(f=>f.industry===name)
 const n=group.filter(x=>x.star!=null).length
 return <section className={'ds-panel ds-ranking '+value} key={name}><div className="ds-title"><div><h2>{name}</h2><small>{n?'弛策原分 '+n+' / '+group.length:'无原分 · 采用两榜'}{!n&&sort==='star'?' · 按综合排序':''}</small></div><a href={sectorLink(name,perm==='主板'||perm==='港股'?perm:/创业/.test(perm)?'创业板':/科创/.test(perm)?'科创板':/港股/.test(perm)?'港股':'')}>日常跟踪 ↗</a></div>
 <div className="ds-rankrow ds-headrow"><span>股票 / 市场</span><span>综合</span><span>独立</span><span>企鹅</span><span>弛策 / 分</span><span className="wide-value">估值</span><span className="rank-value">估值</span><span className="rank-value">风格</span></div>
 {choices.filter(f=>f.industry===name).sort((a,b)=>score(a)-score(b)||a.rank-b.rank).map(f=>{
 const price=f.pe?'PE '+f.pe:'PB '+(f.pb||'—'),style=f.style==='兑现待验证'?'—':f.style
 const r=d.rows.find(x=>x.symbol===f.symbol)
 const last=baseline?.items[f.symbol]
 const movement=last&&last.industry===f.industry?last.rank-f.rank:0
 const changed=last&&f.newsURL&&last.news!==f.newsURL
 const extra=<><b>{f.role} · {style==='—'?'业绩兑现待验证':style}</b><p>{f.thesis}</p><p>弛策原表核对　{f.verified}</p><Substitute f={f} items={items} tracked={tracked}/></>
 return <Sheet key={f.symbol} stock={f.symbol} name={f.name} symbol={f.symbol} single={choices.length===1} summary={
 <summary className="ds-rankrow"><span><b>{f.name}</b>{!!movement&&<em className="change-badge">{movement>0?'升':'降'}{Math.abs(movement)}名</em>}{changed&&<em className="change-badge">公告更新</em>}{r&&intervalChanged(r)&&<em className="change-badge">区间有调整</em>}<small className="ticker"><span>{f.symbol}</span><span className={/创业|科创/.test(f.permission)?'restricted':''}>{f.permission}</span></small></span><span><b className={f.rank===1?'number-one':undefined}>{f.rank}</b><small>{f.score}<span className="score-src"> · {f.sourceCount}</span></small></span><span>{f.ind}</span><span>{f.pen}</span><span>{f.star??'—'}<small>{f.raw??'无原分'}</small></span><span className="wide-value">{price}<small><StyleFlag value={f.style}/></small></span><span className="rank-value">{price}<small>{f.priced}</small></span><span className="rank-value"><StyleFlag value={f.style}/></span></summary>}>
 {r?<><Body r={r} f={f} extra={extra}/><Connections r={r} d={d}/></>:<div className="ds-body"><Controls code={f.symbol} tracked={false} held={false} canCompare/>{extra}<Evidence f={f}/></div>}</Sheet>})}</section>})}
 </>}</>
}
