import {Controls,useChanges} from './organize'
import {Sheet,StyleFlag} from './visual'
import React from 'react'
import {ChevronDown,ListFilter,Search} from 'lucide-react'
import {token,type Firm,type Hub,monitor,day,sectorLink,usePref,useOutlook,args,source} from './desk-data'
import {reviewStatus} from './outlook'
import {alternatives,board} from './session'
import {intervalChanged,Body,Connections,Alt,Evidence,Head,Select,unique,opts,useReturnPosition,type Desk} from './monitor'
import {comparePublicFirms,filterResearch,readPublicResearch,type PublicResearch} from './public-research'
import {HistoricalResearch} from './history-report'
import './public-research.css'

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
function MarketOutlook({busy}:{busy:boolean}){
 const out=useOutlook(busy)
 const [selection,choose]=React.useState('')
 const section=out?.sections.find(s=>s.key===selection)??out?.sections[0]
 const today=day(),expired=!!out?.validThrough&&out.validThrough<today
 return <details className="ds-panel research-summary">
  <summary>
   <div className="outlook-lead">
    <div><b>市场判断</b>
     {out&&<><time dateTime={out.date}>{out.date} 更新</time>
      <small className={expired?'due':''}>{reviewStatus(out.validThrough,today)}</small></>}
    </div>
    {out?<p>{expired?'上期观点已到期，展开查看当时的判断和依据。':out.summary}</p>:
      <p role="status">{out===undefined?'正在读取市场观点…':'市场观点未载入，请点「检查更新」重试。'}</p>}
   </div>
   <ChevronDown size={17} aria-hidden="true"/>
  </summary>
  {out&&<>
   {expired&&<p><b>上期判断　</b>{out.summary}</p>}
   {out.impact&&<p className="outlook-impact">{out.impact}</p>}
   {section&&<>
    <div className="outlook-switch" role="group" aria-label="市场研究分类">
     {out.sections.map(s=><button key={s.key} type="button" aria-pressed={section.key===s.key}
      aria-controls="outlook-cards" onClick={()=>choose(s.key)}>{s.key==='changes'&&expired?'当期变化':s.title}</button>)}
    </div>
    <div id="outlook-cards" className="outlook-cards">
     {section.items.map((item,i)=><article key={i}>
      <header><b>{item.title}</b>{item.label&&<small>{item.label}</small>}</header>
      <p>{item.detail}</p>
      <footer>
       {item.date&&<time dateTime={item.date}>{item.date}</time>}
       {item.validThrough&&<span className={item.validThrough<today?'due':''}>{reviewStatus(item.validThrough,today)}</span>}
       {item.source?<a target="_blank" rel="noreferrer" href={item.source} aria-label={item.title+' · 查看来源'}>来源 ↗</a>:
        section.key==='authors'&&<span>未附原文链接</span>}
      </footer>
     </article>)}
    </div>
   </>}
  </>}
  {out?.source&&<footer className="outlook-links">
   <a href={out.source} target="_blank" rel="noreferrer">{out.sourceLabel||'相关资料'} ↗</a>
  </footer>}
 </details>
}
export default function Research({d}:{d:Desk}){
 const hub=token()?d.hub:undefined
 return <><Head d={d} note="2027　/　市场与公司" title="2027 研究"/>
  <MarketOutlook busy={d.busy}/>
  {hub?<><HistoricalResearch/><PrivateRankings d={d} hub={hub}/></>:<>
   {!d.busy&&token()&&<p className="ds-alert">完整研究版本待核，当前显示独立排名。请检查更新。</p>}
   <PublicRankings busy={d.busy}/>
  </>}
 </>
}

type FilterFirm=Pick<Firm,'industry'|'permission'|'symbol'|'name'|'role'|'style'>&{star?:number|null}
function useRankFilters<T extends FilterFirm>(items:T[],guest:boolean){
 const deep=args.has('q')||args.has('sector')
 const option=(s:string,defaultValue='')=>deep?args.get(s)||defaultValue:null
 const [q,set]=usePref('rq','',option('q')),[sector,sect]=usePref('sector','',option('sector'))
 const [kind,k]=usePref('kind','rank',option('order','rank')),[perm,setP]=usePref('rp','',option('market')),[style,setS]=usePref('rs','',option('style'))
 const [value,setValue]=usePref('rankView','rank')
 const [more,expand]=React.useState(false)
 const [pending,setPending]=usePref('rpending','',option('verify'))
 const styles=items.filter(x=>x.style!=='兑现待验证').map(x=>x.style)
 const choices=filterResearch(items,{sector,perm,style,pending,q})
 const anyStar=!guest&&choices.some(x=>x.star!=null)
 const sort=guest?(['pe','pb'].includes(kind)?kind:'rank'):kind==='star'&&!anyStar?'rank':kind
 const reset=()=>{for(const f of [set,sect,setP,setS,setPending])f('');k('rank');if(deep)location.replace(monitor+'?view=research')}
 const filters=<>
 <div className="industry-pick">
 <Select name="行业" v={sector} change={sect} options={opts('全部行业',items.map(x=>x.industry))}/>
 <div className="ds-tabs" role="group" aria-label="按行业筛选">{unique(items.map(x=>x.industry)).map(x=>
 <button key={x} type="button" aria-pressed={sector===x} onClick={()=>sect(sector===x?'':x)}>{x}</button>)}</div>
 <button type="button" className="only-main" aria-pressed={perm==='主板'} onClick={()=>setP(perm==='主板'?'':'主板')}><i aria-hidden="true"/>仅主板</button>
 </div>
 <div className={'ds-controls research-tools '+(more?'show':'')}>
 <label>排序<select value={sort} onChange={e=>{k(e.target.value);if(guest)setValue(e.target.value==='rank'?'rank':'value')}}>
 {guest?<><option value="rank">独立排名</option><option value="pe">PE 从低到高</option><option value="pb">PB 从低到高</option></>:
 <><option value="rank">综合排名</option><option value="ind">独立排名</option><option value="pen">企鹅法则</option><option value="star" disabled={!anyStar}>{anyStar?'弛策评分':'弛策暂无原分'}</option></>}
 </select></label>
 <Select name="市场" v={perm} change={setP} options={opts('全部市场',items.map(x=>x.permission))}/>
 <Select name="投资风格" v={style} change={v=>{setS(v);if(v)setPending('')}} options={opts('全部风格',styles)}/>
 <label className="rank-search">搜索<Search size={16} aria-hidden="true"/><input type="search" placeholder="名称、代码或业务" value={q} onChange={e=>set(e.target.value)}/></label>
 <button className="rank-more" aria-label={more?'收起筛选':'更多筛选'} aria-expanded={more} onClick={()=>expand(!more)}><ListFilter size={17} aria-hidden="true"/>{more?'收起':'筛选'}</button>
 <label className="pending"><input type="checkbox" checked={!!pending} onChange={e=>{setPending(e.target.checked?'1':'');setS('')}}/>仅看业绩待验证</label>
 </div>
 <div className="rank-switch" role="group" aria-label="排名视图">
 {(['rank','value'] as const).map(view=><button key={view} aria-pressed={value===view} onClick={()=>setValue(view)}>{view==='rank'?(guest?'独立研究':'四榜'):'估值与风格'}{value===view&&<span>{choices.length} 家</span>}</button>)}
 <button className="rank-reset" onClick={reset}>{deep?'返回研究榜':'重置'}</button></div>
 {(style||perm||pending||q)&&<small className="rank-applied">{[q,style,perm==='主板'?'仅主板 · 保留原名次':perm,pending?'业绩待验证':''].filter(Boolean).join(' · ')}</small>}
 {!choices.length&&<p>未找到匹配公司，请重置筛选。</p>}
 </>
 return {choices,sort,perm,value,filters}
}

function PublicRankings({busy}:{busy:boolean}){
 const [data,setData]=React.useState<PublicResearch|null>()
 React.useEffect(()=>{
  if(busy)return
  let active=true
  source('public-research.json').then(r=>r.json())
   .then(raw=>{if(active)setData(readPublicResearch(raw,day()))})
   .catch(()=>{if(active)setData(null)})
  return ()=>{active=false}
 },[busy])
 useReturnPosition(!!data)
 const items=(data?.stocks??[]).map(f=>({...f,permission:board(f.symbol)}))
 const {choices,sort,value,filters}=useRankFilters(items,true)
 if(!data)return <p role="status">{data===undefined||busy?'正在读取独立研究…':'独立排名未载入或版本待核，请点「检查更新」重试。'}</p>
 const valuations=value==='value'
 return <>
  <div className="ds-title ranking-top"><h2>行业排名</h2><small>{unique(items.map(x=>x.industry)).length} 行业 · {items.length} 家</small><small>{data.stamp} 独立研究 · {data.date} 估值</small></div>
  {filters}
  <div className="ds-section-summary">行业内排名依据业务兑现 30%、增长可见度 25%、利润与收现质量 25%、估值余地 20%。{sort==='pe'&&'亏损公司排在正市盈率公司之后。'}</div>
  {unique(choices.map(f=>f.industry)).map(name=>{
   const firms=choices.filter(f=>f.industry===name).sort((a,b)=>comparePublicFirms(a,b,sort))
   return <section className="ds-panel ds-ranking public-ranks" key={name}>
    <div className="ds-title"><div><h2>{name}</h2><small>{firms.length} 家</small></div></div>
    <div className="ds-rankrow ds-headrow"><span>股票 / 市场</span><span>名次</span><span>{valuations?'滚动 PE / PB':'独立判断'}</span><span>{valuations?'投资风格':'业务环节'}</span></div>
    {firms.map(f=><Sheet key={f.symbol} stock={f.symbol} name={f.name} symbol={f.symbol} single={choices.length===1} summary={
     <summary className="ds-rankrow">
      <span><b>{f.name}</b><small className="ticker"><span>{f.symbol}</span><span>{f.permission}</span></small></span>
      <span><b>{f.ind}</b></span>
      <span>{valuations?<>PE {f.pe} · PB {f.pb}<small className="mobile-style">{f.style}</small></>:f.thesis}</span>
      <span>{valuations?<StyleFlag value={f.style}/>:f.role}</span>
     </summary>}>
     <div className="ds-body">
      <b>{f.industry} · 独立排名第 {f.ind} 名</b>
      <p>{f.role} · {f.style}</p><p>{f.thesis}</p>
      <p>{data.date} 估值 · 滚动 PE {f.pe} · PB {f.pb}</p>
      <a href={f.url} target="_blank" rel="noreferrer">查看业务依据 ↗</a>
     </div>
    </Sheet>)}
   </section>
  })}
 </>
}

function PrivateRankings({d,hub}:{d:Desk;hub:Hub}){
 const items=hub.stocks,tracked=new Set(d.rows.map(x=>x.symbol))
 const baseline=useChanges(hub)
 useReturnPosition(true)
 const {choices,sort,perm,value,filters}=useRankFilters(items,false)
 const score=(f:Firm)=>sort==='star'?f.star??999:sort==='ind'?f.ind:sort==='pen'?f.pen:f.rank
 const coverage=items.filter(x=>x.star!=null).length
 return <>
 <div className="ds-title ranking-top"><h2>行业排名</h2><small>{unique(items.map(x=>x.industry)).length} 行业 · {items.length} 家</small><small>{hub.stamp} 研究 · {items[0]?.date||'待核'} 估值</small></div>
 {filters}
 <div className="ds-section-summary">原分覆盖 {coverage}/{items.length} · 其余按两榜综合，缺分不计零{baseline&&' · 变化对比本机 '+baseline.date+' 版本'}</div>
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
 </>
}
