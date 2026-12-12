import React from 'react'
import {monitor,root,token,getHub,Hub,useDesk} from './desk-data'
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
const palette=['#1d7557','#ba6819','#536dbc','#995378','#21919c','#738277']
export function Sectors({data,us=false,onJump}:{data:Serie[],us?:boolean,onJump?:(name:string)=>void}){
 const {hub,rows}=useDesk()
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
 const traces=[...items.filter(r=>chosen.includes(r.name)),baseline].map(s=>{const a=s.daily.slice(-len);return {name:s.name,points:a.map(x=>100*x[1]/a[0][1])}})
 const values=traces.flatMap(t=>t.points),min=Math.min(...values)-1,max=Math.max(...values)+1
 const y=(v:number)=>14+162*(max-v)/(max-min)
 return <section className="ds-panel ds-sector">
 <div className="ds-title"><h2>行业强弱与轮动</h2><small>{baseline.daily.at(-1)?.[0]} · 相对{baseline.name}</small></div>
 {!us&&rows.some(r=>/\.(SH|SZ)$/.test(r.symbol)&&r.tradeDate>baseline.daily.at(-1)![0])&&<p className="ds-alert">行业数据落后于 A 股跟踪页。仅展示上次核准的收盘结果，请勿当作最新行情。</p>}
 <p className="ds-note">按相对基准的涨跌幅排序。红涨绿跌，颜色越深幅度越大。趋势依据收盘与 20、60 日均线排列。{us?'数据为 ETF 代理。':'行业为指数口径，主题股单独查看。'}</p>
 <div className="ds-tabs">{periods.map((s,i)=><button key={s} onClick={()=>N(i)} aria-pressed={i===n}>{s}</button>)}</div>
 <div className="ds-over ds-heat"><table><thead><tr><th>排名 · 点名称看走势</th>{periods.map(s=><th key={s}>{s}</th>)}<th>超额百分点</th><th>均线趋势</th>{!us&&<th>相关主题</th>}</tr></thead><tbody>
 {body.map((s,i)=><tr key={s.name}><td><button onClick={()=>onJump?.(s.name)}>{i+1}　{s.name}</button></td>
 {s.vals.map((v,k)=><td key={k} style={{background:!Number.isFinite(v)?'transparent':'rgba('+(v>0?'206,77,49':'17,137,93')+','+Math.min(.38,.045+Math.abs(v)/(k===0?10:50))+')'}}>{format(v)}</td>)}
 <td>{Number.isFinite(s.rel)?s.rel.toFixed(1):'—'}</td><td>{s.trend}</td>{!us&&<td>{s.links.map(l=><a key={l} href={monitor+'?sector='+encodeURIComponent(l)}>{l} ↗　</a>)}</td>}</tr>)}
 </tbody></table></div>
 <details className="ds-expand"><summary>自选对比 · 最多五个行业和基准</summary>
 <div className="ds-tabs">{items.map(s=><button key={s.name} disabled={chosen.length>=5&&!chosen.includes(s.name)} aria-pressed={chosen.includes(s.name)} onClick={()=>choose(chosen.includes(s.name)?chosen.filter(x=>x!==s.name):[...chosen,s.name])}>{s.name}</button>)}</div>
 <div className="ds-tools"><b>起点 100</b>{[20,60,120,250].map(x=><button key={x} aria-pressed={x===len} onClick={()=>L(x)}>{x===250?'一年':x+'日'}</button>)}</div>
 <svg viewBox="0 0 730 192" width="100%" role="img" aria-label="行业价格同起点比较">
 {[min,100,max].map(v=><g key={v}><text x="0" y={y(v)+4} fill="#688278" fontSize={12}>{v.toFixed(1)}</text><path d={'M42 '+y(v)+' H728'} stroke="#cfded7" strokeDasharray="4 4"/></g>)}
 {traces.map((t,i)=><polyline key={t.name} points={t.points.map((v,j)=>(42+j*685/(t.points.length-1))+','+y(v)).join(' ')} fill="none" stroke={palette[i]} strokeWidth="2" strokeDasharray={i===traces.length-1?'5 3':undefined}/>)}
 </svg><div className="ds-facts">{traces.map((t,i)=><b key={t.name} style={{color:palette[i]}}>{t.name} {format(t.points.at(-1)!-100)}</b>)}</div></details>
 {!us&&<><div className="ds-title"><h2>2027 研究主题</h2><a href={monitor+'?view=research'}>完整排名 ↗</a></div>
 <p className="ds-note">下方显示研究样本中个股正 PE 历史分位的中位数，最多 750 个交易日，至少 120 个有效样本。仅用于观察样本估值，不代表整个行业。{hub?'估值日 '+hub.stocks[0].date:'解锁查看样本估值。'}</p>
 <div className="ds-themes">{Object.keys(themes).map(t=>{
 const rates=hub?.stocks.filter(r=>r.industry===t&&r.pct).map(x=>x.pct![0]).sort((a,b)=>a-b)||[]
 const median=rates.length?(rates[Math.floor(rates.length/2)]+rates[Math.floor((rates.length-1)/2)])/2:null
 const a=rows.filter(r=>r.industry===t)
 return <a key={t} href={monitor+'?sector='+encodeURIComponent(t)}><b>{t} ↗</b><small>跟踪 {a.length} 只{a.some(r=>r.plan)?' · 已持有':''}</small><span>{median!=null?'分位 '+median+'% · '+rates.length+' 家':'分位待核'}</span></a>})}</div>
 {rows.some(r=>r.plan)&&<p className="ds-note">持仓涉及　{[...new Set(rows.filter(r=>r.plan).map(r=>r.industry))].join('、')}</p>}</>}
 </section>
}
export function IndustryTop({frame}:{frame:HTMLIFrameElement}){
 const [data,setData]=React.useState<Serie[]>([])
 React.useEffect(()=>{
 const read=()=>{const doc=frame.contentDocument
 const script=[...doc?.scripts||[]].find(s=>s.textContent?.includes('const payload = {'))
 const raw=script?.textContent?.match(/const payload = (\{.*?\});\s*\n/)?.[1]
 if(raw)try{const d=JSON.parse(raw);if(d.series?.length===21)setData(d.series)}catch{}}
 read();frame.addEventListener('load',read);return()=>frame.removeEventListener('load',read)
 },[frame])
 return data.length?<div className="ds-main ds-sector-outer"><Sectors data={data} onJump={name=>{
 const doc=frame.contentDocument!,select=doc.querySelector('select')!
 select.value=name;select.dispatchEvent(new Event('change',{bubbles:true}));doc.querySelector('.hero-panel')?.scrollIntoView({behavior:'smooth'})
 }}/></div>:null
}
