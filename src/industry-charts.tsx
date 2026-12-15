import {followTheme} from './plot-theme'
import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { createChart, LineSeries, ColorType, CrosshairMode, LineStyle, type Time, type IChartApi } from 'lightweight-charts'

type Point=[string,number]
type Series={group:string;name:string;start:string;end:string;current:number;high:number;highDate:string;drawdown:number;return1y:number;daily:Point[]}
export type Payload={start:string;asOf:string;series:Series[]}
const color=['#517cc8','#ca903e','#259779','#c2658d','#9072db','#979797']
const number=(n:number)=>n.toLocaleString('zh-CN',{maximumFractionDigits:2})
const pct=(n:number)=>(n>0?'+':'')+n.toFixed(1)+'%'
const chartOptions={layout:{background:{type:ColorType.Solid,color:'#ffffff'},textColor:'#84958b',fontFamily:'-apple-system, BlinkMacSystemFont, PingFang SC, sans-serif',fontSize:11,attributionLogo:true},grid:{vertLines:{color:'#f4f7f3'},horzLines:{color:'#edf2ed'}},crosshair:{mode:CrosshairMode.Normal},rightPriceScale:{borderVisible:false,scaleMargins:{top:.15,bottom:.12}},timeScale:{borderVisible:false,rightOffset:2},handleScroll:{mouseWheel:false,pressedMouseMove:true,horzTouchDrag:true,vertTouchDrag:false},handleScale:{mouseWheel:true,pinch:true,axisPressedMouseMove:true}} as const
const dateText=(time:unknown)=>{if(typeof time==='string')return time;if(typeof time==='object'&&time!==null&&'year' in time){const t=time as {year:number;month:number;day:number};return `${t.year}-${String(t.month).padStart(2,'0')}-${String(t.day).padStart(2,'0')}`}return ''}
function average(rows:Point[],size=20):Point[]{let sum=0;return rows.map(([d,v],i)=>{sum+=v;if(i>=size)sum-=rows[i-size][1];return [d,sum/Math.min(size,i+1)]})}
function fitOnResize(element:HTMLElement,chart:IChartApi){
 let width=-1, pending=0
 const observer=new ResizeObserver(entries=>{const next=Math.round(entries[0].contentRect.width);if(next===width||next<=0)return;width=next;cancelAnimationFrame(pending);pending=requestAnimationFrame(()=>{})})
 observer.observe(element)
 return ()=>{observer.disconnect();cancelAnimationFrame(pending)}
}
function Credit(){return <a className="ic-credit" href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView Lightweight Charts™ · © 2025 TradingView, Inc. ↗</a>}
function Range({value,onChange}:{value:string;onChange:(x:string)=>void}){return <div className="ic-range" role="group" aria-label="图表时间范围">{[['60','60日'],['120','120日'],['all','一年']].map(([v,label])=><button type="button" key={v} aria-pressed={value===v} onClick={()=>onChange(v)}>{label}</button>)}</div>}
function IndustrySelect({selector,doc,series}:{selector:HTMLSelectElement;doc:Document;series:Series[]}){
 const [value,setValue]=React.useState(selector.value)
 const [query,setQuery]=React.useState('')
 React.useEffect(()=>{const sync=()=>setValue(selector.value);selector.addEventListener('industry-selected',sync);return ()=>selector.removeEventListener('industry-selected',sync)},[selector])
 const [placement,setPlacement]=React.useState<{side:'top'|'bottom';height:number}>({side:'bottom',height:320})
 const onOpenChange=(open:boolean)=>{
  if(!open)return
  const trigger=doc.querySelector<HTMLElement>('.ic-selector-trigger')
  const frame=doc.defaultView?.frameElement
  if(!trigger||!frame)return
  const outer=frame.getBoundingClientRect(),inner=trigger.getBoundingClientRect()
  const top=outer.top+inner.top,bottom=outer.top+inner.bottom
  const footer=document.querySelector('.os-mobile')?.getBoundingClientRect().height||0
  const above=Math.max(0,top-12),below=Math.max(0,window.innerHeight-footer-bottom-12)
  const side=below<240&&above>below?'top':'bottom'
  setPlacement({side,height:Math.max(80,Math.min(320,(side==='top'?above:below)-8))})
 }
 const options=Array.from(selector.options).map(option=>({value:option.value,label:option.text}))
 React.useEffect(()=>{selector.hidden=true;selector.setAttribute('aria-hidden','true');selector.tabIndex=-1;return ()=>{selector.hidden=false;selector.removeAttribute('aria-hidden');selector.tabIndex=0}},[selector])
 const visible=options.filter(o=>!query || (o.label + ' ' + (series.find(s=>s.name===o.value)?.group??'')).toLowerCase().includes(query.toLowerCase()))
 return <><input className="ic-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="搜索行业或分类" aria-label="搜索行业"/><Select value={value} items={options} onOpenChange={onOpenChange} onValueChange={next=>{if(!next||next===selector.value)return;setValue(String(next));selector.value=String(next);selector.dispatchEvent(new Event('change',{bubbles:true}))}}><SelectTrigger aria-label="选择行业查看日线明细" className="ic-selector-trigger"><SelectValue/></SelectTrigger><SelectContent className="ic-selector-menu" positionerClassName="ic-selector-positioner" portalContainer={doc.body} align="start" side={placement.side} style={{maxHeight:placement.height}} alignItemWithTrigger={false}>{visible.map(option=><SelectItem className="ic-selector-option" key={option.value} value={option.value}>{option.label} <small>{series.find(s=>s.name===option.value)?.group}</small></SelectItem>)}{!visible.length&&<div className="ic-empty">没有匹配的行业</div>}</SelectContent></Select></>
}
function Detail({item,asOf}:{item:Series;asOf:string}){
  const [range,setRange]=React.useState('all');const [hover,setHover]=React.useState<{date:string;value:number;ma:number}|null>(null);const el=React.useRef<HTMLDivElement>(null);const chartRef=React.useRef<IChartApi|null>(null)
  const bars=range==='all'?item.daily:item.daily.slice(-Number(range));const mas=average(item.daily);const available=mas.slice(-bars.length)
  React.useEffect(()=>{
    if(!el.current)return
    const chart=createChart(el.current,{...chartOptions,autoSize:true,height:310});const stopTheme=followTheme(chart);chartRef.current=chart
    const line=chart.addSeries(LineSeries,{color:color[0],lineWidth:2,lastValueVisible:true,priceLineVisible:false,title:'收盘',crosshairMarkerVisible:true})
    const ma=chart.addSeries(LineSeries,{color:color[1],lineWidth:2,lineStyle:LineStyle.Dashed,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:true})
    line.setData(bars.map(([time,value])=>({time:time as Time,value})));ma.setData(available.map(([time,value])=>({time:time as Time,value})));chart.timeScale().fitContent()
    const values=new Map(bars.map(([d,v],i)=>[d,{date:d,value:v,ma:available[i][1]}]))
    chart.subscribeCrosshairMove(e=>setHover(values.get(dateText(e.time))??null))
    const disposeResize=fitOnResize(el.current,chart)
    return ()=>{disposeResize();chartRef.current=null;stopTheme();chart.remove()}
  },[item,range])
  const display=hover??{date:asOf,value:item.current,ma:available.at(-1)?.[1]??0}
  return <div className="ic-detail"><div className="ic-detail-head"><div><div className="ic-caption">INDUSTRY TREND</div><h3>{item.name} <span>{range==='all'?'一年日线':`近 ${range} 个交易日`}</span></h3><div className="ic-selected">{display.date} <span>收盘 <b>{number(display.value)}</b></span><span>20日均线 <b>{number(display.ma)}</b></span></div></div><div><Range value={range} onChange={setRange}/><button className="ic-reset" type="button" onClick={()=>chartRef.current?.timeScale().fitContent()}>恢复图表范围</button></div></div><div className="ic-summary"><div><small>最新收盘</small><strong>{number(item.current)}</strong></div><div><small>一年最高收盘</small><strong>{number(item.high)}</strong><span>{item.highDate}</span></div><div><small>距一年高点</small><strong className="ic-loss">{pct(item.drawdown)}</strong></div><div><small>一年涨跌</small><strong className={item.return1y>=0?'ic-up':'ic-loss'}>{pct(item.return1y)}</strong></div></div><div className="ic-plot" ref={el} role="img" aria-label={`${item.name}日收盘和20日均线图，可拖动和缩放`}/><div className="ic-footer"><div className="ic-key"><span><i style={{background:color[0]}}/>日收盘</span><span><i style={{background:color[1]}}/>20日均线</span><span>拖动或缩放 · 数据截至 {asOf}</span></div><Credit/></div></div>
}
function Group({group,items,benchmark,asOf}:{group:string;items:Series[];benchmark:Series;asOf:string}){
 const [hidden,setHidden]=React.useState<string[]>([]);const [focus,setFocus]=React.useState<{date:string;values:Record<string,number>}|null>(null);const el=React.useRef<HTMLDivElement>(null);const chartRef=React.useRef<IChartApi|null>(null);const savedRange=React.useRef<{from:number;to:number}|null>(null)
 React.useEffect(()=>{
  if(!el.current)return
  const chart=createChart(el.current,{...chartOptions,autoSize:true,height:220,layout:{...chartOptions.layout,fontSize:10},rightPriceScale:{...chartOptions.rightPriceScale,scaleMargins:{top:.12,bottom:.1}}})
  const all=[...items,benchmark];const lines=all.map((item,i)=>{if(hidden.includes(item.name))return null;const line=chart.addSeries(LineSeries,{color:color[i],lineWidth:i===5?1:2,lineStyle:i===5?LineStyle.Dashed:LineStyle.Solid,lastValueVisible:false,priceLineVisible:false,crosshairMarkerVisible:true,priceFormat:{type:'price',precision:1,minMove:.1}});line.setData(item.daily.map(([time,value])=>({time:time as Time,value:value/item.daily[0][1]*100})));return line})
  const stopTheme=followTheme(chart);chartRef.current=chart; if(savedRange.current)chart.timeScale().setVisibleLogicalRange(savedRange.current);else chart.timeScale().fitContent();const maps=all.map(item=>new Map(item.daily.map(([date,value])=>[date,value/item.daily[0][1]*100])))
  chart.subscribeCrosshairMove(e=>{const date=dateText(e.time);if(!date){setFocus(null);return}const values:Record<string,number>={};all.forEach((item,i)=>{const v=maps[i].get(date);if(v!==undefined&&!hidden.includes(item.name))values[item.name]=v});setFocus({date,values})})
  const disposeResize=fitOnResize(el.current,chart)
  return ()=>{lines.length;savedRange.current=chart.timeScale().getVisibleLogicalRange();chartRef.current=null;disposeResize();stopTheme();chart.remove()}
 },[items,benchmark,hidden])
 const toggle=(name:string)=>setHidden(h=>h.includes(name)?h.filter(x=>x!==name):[...h,name])
 return <section className="ic-group"><div className="ic-group-head"><div><div className="ic-caption">SECTOR COMPARISON</div><h3>{group}</h3><p>起点 = 100 · 同期比较</p></div><button type="button" className="ic-reset" onClick={()=>chartRef.current?.timeScale().fitContent()}>恢复范围</button></div><div className="ic-group-readout">{focus?`${focus.date} · ${Object.entries(focus.values).map(([name,value])=>`${name} ${value.toFixed(1)}`).join('  /  ')}`:'移动至图表查看当日指数 · 点击图例显示或隐藏'}</div><div className="ic-group-plot" ref={el} role="img" aria-label={`${group}五个行业与沪深300的近一年标准化走势，可拖动和缩放`}/><div className="ic-legend">{[...items,benchmark].map((item,i)=><button key={item.name} type="button" className={hidden.includes(item.name)?'is-muted':''} aria-pressed={!hidden.includes(item.name)} onClick={()=>toggle(item.name)}><i style={{background:color[i]}}/><span>{item.name}</span><b>{pct(item.return1y)}</b></button>)}</div><div className="ic-group-foot"><span>图例涨跌为完整一年 · {asOf} 收盘</span><Credit/></div></section>
}
export function mountIndustryCharts(frame:HTMLIFrameElement,payload:Payload){
 const doc=frame.contentDocument;if(!doc)return
 const selector=doc.querySelector<HTMLSelectElement>('#sector-select'),detail=doc.querySelector<HTMLElement>('#detail-chart'),grid=doc.querySelector<HTMLElement>('#trend-grid'),benchmark=payload.series.find(s=>s.group==='基准')
 if(!selector||!detail||!grid||!benchmark||!payload.series.length)return
 let detailRoot:Root|undefined
 function updateDetail(){const item=payload.series.find(s=>s.name===selector!.value);if(!item)return;detailRoot?.unmount();detail!.replaceChildren();detailRoot=createRoot(detail!);detailRoot.render(<Detail key={item.name} item={item} asOf={payload.asOf}/>)}
 updateDetail();selector.addEventListener('change',event=>{event.stopImmediatePropagation();updateDetail();selector.dispatchEvent(new Event('industry-selected'))},true)
 const selectMount=doc.createElement('div');selectMount.className='ic-selector-root';selector.after(selectMount);createRoot(selectMount).render(<IndustrySelect selector={selector} doc={doc} series={payload.series}/>)
 const jump=(name:string)=>{selector.value=name;selector.dispatchEvent(new Event('change',{bubbles:true}));doc.querySelector('.hero-panel')?.scrollIntoView({behavior:'smooth',block:'start'})}
 const bindRows=()=>{doc.querySelectorAll<HTMLElement>('.drawdown-row, #sector-table tbody tr').forEach(row=>{const name=row.querySelector('.drawdown-name strong, .drawdown-name b')?.textContent?.trim()||row.querySelector('td')?.textContent?.trim()||Array.from(selector.options).find(o=>row.textContent?.includes(o.value))?.value;if(!name||!Array.from(selector.options).some(o=>o.value===name))return;row.dataset.jump=name;row.setAttribute('tabindex','0');row.setAttribute('role','button');row.setAttribute('aria-label',`${name}，查看日线趋势`);row.addEventListener('click',()=>jump(name));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jump(name)}})})};bindRows()
 const header=doc.querySelector('.dashboard-header');if(header){const n=doc.createElement('nav');n.className='ic-jump';n.setAttribute('aria-label','页面快速导航');[['日线趋势','.hero-panel'],['回撤排行','[aria-label=回撤排序]'],['行业对比','[aria-label=行业分组走势]'],['行业明细','[aria-label=行业明细表]']].forEach(([label,target])=>{const a=doc.createElement('a');a.href='#';a.textContent=label;a.addEventListener('click',e=>{e.preventDefault();doc.querySelector(target)?.scrollIntoView({behavior:'smooth',block:'start'})});n.append(a)});header.after(n)}
 const groups=['科技','先进制造','消费医药','资源金融'];grid.replaceChildren();const groupRoot=createRoot(grid);groupRoot.render(<>{groups.map(group=><Group key={group} group={group} items={payload.series.filter(s=>s.group===group)} benchmark={benchmark} asOf={payload.asOf}/>)}</>)
 const main=doc.getElementById('industry-drawdown-vis');if(main){const resize=()=>{if(frame.isConnected)frame.style.height=`${Math.ceil(main.getBoundingClientRect().height)}px`};const observer=new ResizeObserver(resize);observer.observe(main);resize()}
}
