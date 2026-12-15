import React from 'react'
import {IndustryNotice} from './FreshnessPanel'
import {dateRange} from './freshness'
import {monitor,useDesk} from './desk-data'
import {Clock3, ChevronDown, ArrowUpRight} from 'lucide-react'
export type Serie={name:string;daily:[string,number][];code?:string}
const themes:Record<string,string[]>={'CXO':['医疗服务','化学制药'],'创新药':['化学制药'],'电网设备':['电网设备'],'AI 端侧':['半导体','消费电子','元件'],'国产算力':['通信设备','IT服务','半导体'],'智能驾驶':['汽车','半导体'],'黄金股':['有色金属'],'商业航天':['通信设备','元件']}
const horizons=[1,5,20,60,-1]
const periods=['当日','5日','20日','60日','年初至今']
const format=(n:number)=>Number.isFinite(n)?Math.abs(n)<0.05?'0.0%':(n>0?'+':'')+n.toFixed(1)+'%':'—'
function gain(xs:[string,number][],n:number){
 const last=xs.at(-1)!
 const start=n<0?xs.filter(x=>x[0].slice(0,4)<last[0].slice(0,4)).at(-1):xs.at(-1-n)
 return start?(last[1]/start[1]-1)*100:NaN
}
const palette=['var(--ink)','var(--gold)','var(--blue)','var(--violet)','var(--cyan)','var(--fade)']
function Trend({series,benchmark,period,onJump}:{series:Serie,benchmark:Serie,period:number,onJump?:()=>void}){
 const count=horizons[period]
 const data=series.daily
 const last=data.at(-1)!
 const offset=count<0?data.filter(p=>p[0].slice(0,4)<last[0].slice(0,4)).length-1:data.length-1-count
 const windowed=offset>=0?data.slice(offset):[]
 const base=new Map(benchmark.daily)
 const aligned=windowed.length>1&&windowed.every(([d])=>base.has(d))&&windowed[0][0]===benchmark.daily.at(count<0?-windowed.length:-1-count)?.[0]
 const pct=gain(data,count),delta=pct-gain(benchmark.daily,count)
 const lines=aligned?[windowed.map(x=>x[1]),windowed.map(x=>base.get(x[0])!)].map(values=>values.map(x=>(x/values[0]-1)*100)):[]
 const low=Math.min(...lines.flat(),0),high=Math.max(...lines.flat(),0)
 const y=(n:number)=>158-136*(n-low)/(high-low||1)
 return <section className="sector-peek" aria-live="polite">
 <div className="ds-title"><h3>{series.name}</h3><small>{periods[period]}涨跌幅</small></div>
 <strong className={pct>0?'up':pct<0?'down':''}>{format(pct)}</strong>
 <p>相对{benchmark.name} {Number.isFinite(delta)?(delta>=.05?'+':'')+delta.toFixed(1)+' 个百分点':'待核'}</p>
 {aligned&&Number.isFinite(delta)?<>
 <svg viewBox="0 0 310 196" role="img" aria-label={series.name+'与'+benchmark.name+'同起点累计涨跌幅'}>
 {[22,68,113,158].map(v=><path key={v} d={'M12 '+v+'H298'} stroke="var(--edge)" strokeDasharray="3 4"/>)}
 {lines.map((line,i)=><g key={i} stroke={i?'var(--fade)':'var(--ink)'}><polyline fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={i?'5 3':undefined} points={line.map((v,j)=>(12+286*j/(line.length-1))+','+y(v)).join(' ')}/><circle cx="298" cy={y(line.at(-1)!)} r="3" fill={i?'var(--fade)':'var(--ink)'}/></g>)}
 <g fontSize="11" fill="var(--fade)"><text x="10" y="185">{windowed[0][0]}</text><text x="298" y="185" textAnchor="end">{last[0]}</text></g></svg>
 <div className="trend-label"><span>{series.name}</span><span>{benchmark.name}</span></div></>:<p>缺少同口径的日期，暂不绘制对比。</p>}
 <button className="go-chart" onClick={onJump}>展开完整走势 <ArrowUpRight size={16} aria-hidden="true"/></button>
 </section>
}

export function Sectors({data,us=false,onJump,snapshot}:{data:Serie[],us?:boolean,snapshot:React.ReactNode,onJump?:(name:string)=>void}){
 const {hub,rows}=useDesk(!us,!us)
 const [n,N]=React.useState(2),[len,L]=React.useState(60)
 const baseline=data.find(r=>r.name==='沪深300'||r.code==='SPY')!
 const items=data.filter(r=>r!==baseline&&r.code!=='QQQ')
 const [chosen,choose]=React.useState(()=>items.slice(0,2).map(s=>s.name))
 const body=items.map(s=>{
 const a=s.daily,last=a.at(-1)![1],avg=(k:number)=>a.slice(-k).reduce((sum,x)=>sum+x[1],0)/k
 const vals=horizons.map(x=>gain(a,x))
 const links=Object.keys(themes).filter(x=>themes[x].includes(s.name))
 const trend=last>avg(20)&&avg(20)>avg(60)?'上行':last<avg(20)&&avg(20)<avg(60)?'下行':vals[1]>0&&vals[2]<0?'反弹待核':'震荡'
 return {...s,vals,links,trend,rel:vals[n]-gain(baseline.daily,horizons[n])}
 }).sort((a,b)=>b.rel-a.rel)
 const [focus,select]=React.useState('')
 const current=body.find(s=>s.name===focus)||body[0]
 const traces=[...items.filter(r=>chosen.includes(r.name)),baseline].map(s=>{const a=s.daily.slice(-len);return {name:s.name,points:a.map(x=>100*x[1]/a[0][1])}})
 const values=traces.flatMap(t=>t.points),min=Math.min(...values)-1,max=Math.max(...values)+1
 const y=(v:number)=>14+162*(max-v)/(max-min)
 return <section className="ds-panel ds-sector">
 <header className="market-head">
  <h1>行业强弱与轮动</h1>
  <div className="market-snapshot"><Clock3 size={14} aria-hidden="true"/>{snapshot}</div>
 </header>
 <IndustryNotice us={us} dates={baseline.daily.map(p=>p[0])} behind={!us&&rows.some(r=>/\.(SH|SZ)$/.test(r.symbol)&&r.tradeDate>baseline.daily.at(-1)![0])}/>
 <div className="ds-tabs" role="group" aria-label="行业排名周期">{periods.map((s,i)=><button key={s} onClick={()=>{N(i);select('')}} aria-pressed={i===n}>{s}</button>)}</div>
 <div className="market-guide">
  <span>{items.length} 个{us?'行业及细分方向':'行业指数'} · 相对{baseline.name}{us?'（SPY）':''}</span>
  <span>红涨绿跌 · 点选行业看走势</span>
 </div>
 <div className="market-grid"><div key={n} className="ds-over ds-heat"><table aria-label={'行业排名 · '+periods[n]}><thead><tr><th>行业</th>{periods.map((s,k)=><th className={n===k?'active-period':''} aria-sort={n===k?'descending':undefined} key={s}>{s}</th>)}<th className="excess">超额百分点</th><th>均线趋势</th>{!us&&<th>相关主题</th>}</tr></thead><tbody>
 {body.map((s,i)=><tr key={s.name} aria-selected={s.name===current?.name} onClick={e=>{
 if((e.target as Element).closest('a'))return
 select(s.name)
 if(matchMedia('(max-width: 800px)').matches)onJump?.(s.name)
 }}><td><button type="button" aria-pressed={s.name===current.name}>
  <span className="market-rank">{i+1}</span><span>{s.name}<small className="market-trend">{s.trend}</small></span>
 </button></td>
 {s.vals.map((v,k)=><td key={k} className={(n===k?'active-period ':'')+(v>0?'up':v<0?'down':'')} style={{background:!Number.isFinite(v)||Math.abs(v)<.05?'transparent':'rgba('+(v>0?'206,77,49':'17,137,93')+','+Math.min(.22,.018+Math.abs(v)/(k===0?22:105))+')'}}>{format(v)}</td>)}
 <td className={'excess '+(s.rel>0?'up':s.rel<0?'down':'')}>{Number.isFinite(s.rel)?(s.rel>=.05?'+':'')+s.rel.toFixed(1):'—'}</td><td>{s.trend}</td>{!us&&<td className="topic-links">{s.links.map(l=><a key={l} href={monitor+'?sector='+encodeURIComponent(l)}>{l} ↗</a>)}</td>}</tr>)}
 </tbody></table></div>{current&&<Trend series={current} benchmark={baseline} period={n} onJump={()=>onJump?.(current.name)}/>}</div>
 <details className="ds-expand"><summary>自选对比 · 最多五个行业和基准 <ChevronDown size={16} aria-hidden="true"/></summary>
 <div className="ds-tabs">{items.map(s=><button key={s.name} disabled={chosen.length>=5&&!chosen.includes(s.name)} aria-pressed={chosen.includes(s.name)} onClick={()=>choose(chosen.includes(s.name)?chosen.filter(x=>x!==s.name):[...chosen,s.name])}>{s.name}</button>)}</div>
 <div className="ds-tools"><b>起点 100</b>{[20,60,120,250].map(x=><button key={x} aria-pressed={x===len} onClick={()=>L(x)}>{x===250?'一年':x+'日'}</button>)}</div>
 <svg viewBox="0 0 730 192" width="100%" role="img" aria-label="行业价格同起点比较">
 {[min,100,max].map(v=><g key={v}><text x="0" y={y(v)+4} fill="var(--fade)" fontSize={12}>{v.toFixed(1)}</text><path d={'M42 '+y(v)+' H728'} stroke="var(--edge)" strokeDasharray="4 4"/></g>)}
 {traces.map((t,i)=><polyline key={t.name} points={t.points.map((v,j)=>(42+j*685/(t.points.length-1))+','+y(v)).join(' ')} fill="none" stroke={palette[i]} strokeWidth="2" strokeDasharray={i===traces.length-1?'5 3':undefined}/>)}
 </svg><div className="ds-facts">{traces.map((t,i)=><b key={t.name} style={{color:palette[i]}}>{t.name} {format(t.points.at(-1)!-100)}</b>)}</div></details>
 {!us&&<><div className="ds-title"><h2>2027 研究主题</h2><a href={monitor+'?view=research'}>完整排名 ↗</a></div>
 <p className="ds-note">下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。{hub?'估值日 '+(dateRange(hub.stocks.filter(r=>r.pct).map(r=>r.date))||'待核'):'解锁查看样本估值。'}</p>
 <div className="ds-themes">{Object.keys(themes).map(t=>{
 const rates=hub?.stocks.filter(r=>r.industry===t&&r.pct).map(x=>x.pct![0]).sort((a,b)=>a-b)||[]
 const median=rates.length?(rates[Math.floor(rates.length/2)]+rates[Math.floor((rates.length-1)/2)])/2:null
 const a=rows.filter(r=>r.industry===t)
 return <a key={t} href={monitor+'?sector='+encodeURIComponent(t)}><b>{t} ↗</b><small>跟踪 {a.length} 只{a.some(r=>r.plan)?' · 已持有':''}</small><span>{median!=null?'分位 '+median+'% · '+rates.length+' 家':'分位待核'}</span></a>})}</div>
 {rows.some(r=>r.plan)&&<p className="ds-note">持仓涉及　{[...new Set(rows.filter(r=>r.plan).map(r=>r.industry))].join('、')}</p>}</>}
 </section>
}
