import React from 'react'

type Stock = {name:string;symbol:string;industry:string;low:number;high:number;currency:string;eps:string;check:string}
const stocks:Stock[] = [
 {name:'瑞声科技',symbol:'2018.HK',industry:'AI 端侧',low:29.4,high:34.3,currency:'HK$',eps:'正常化 EPS 2.45 × 12–14 倍',check:'声学、光学分部利润和自由现金流能否企稳'},
 {name:'晶晨股份',symbol:'688099.SH',industry:'AI 端侧',low:71.4,high:81.6,currency:'¥',eps:'EPS 3.40 × 21–24 倍',check:'新品量产、经营现金流和存货改善'},
 {name:'星宸科技',symbol:'301536.SZ',industry:'AI 端侧',low:72.6,high:85.8,currency:'¥',eps:'EPS 3.30 × 22–26 倍',check:'批量供货、回款和库存'},
 {name:'药明康德',symbol:'603259.SH',industry:'CXO',low:128,high:143,currency:'¥',eps:'调整后滚动 EPS 7.54 × 17–19 倍',check:'持续经营订单和自由现金流，复核跨境政策及客户项目'},
 {name:'九洲药业',symbol:'603456.SH',industry:'CXO',low:12.2,high:14.3,currency:'¥',eps:'EPS 0.68 × 18–21 倍',check:'单季恢复、新项目商业化和回款'},
 {name:'康龙化成',symbol:'3759.HK',industry:'CXO',low:21.3,high:25.8,currency:'HK$',eps:'EPS 1.12 × 19–23 倍',check:'新签订单转收入、海外产能利用率及经营现金流'},
 {name:'药明生物',symbol:'2269.HK',industry:'CXO',low:35,high:40.6,currency:'HK$',eps:'EPS 1.40 × 25–29 倍',check:'剔除潜在里程碑，跟踪服务订单转商业化生产'},
 {name:'浪潮信息',symbol:'000977.SZ',industry:'国产算力',low:44.8,high:49.6,currency:'¥',eps:'EPS 3.20 × 14–15.5 倍',check:'预收转验收收入、毛利率和经营现金流同步改善'},
 {name:'中芯国际',symbol:'981.HK',industry:'国产算力',low:39.8,high:46.8,currency:'HK$',eps:'EPS 1.17 × 34–40 倍',check:'产能利用率、毛利率和资本开支覆盖率'},
 {name:'紫光股份',symbol:'000938.SZ',industry:'国产算力',low:19,high:23,currency:'¥',eps:'EPS 1.00 × 19–23 倍',check:'新华三智算及网络交付、集团经营现金流'},
 {name:'中科曙光',symbol:'603019.SH',industry:'国产算力',low:57.4,high:66.6,currency:'¥',eps:'EPS 1.85 × 31–36 倍',check:'国产集群验收、主营增长和现金转化'},
 {name:'亚太卫星',symbol:'1045.HK',industry:'商业航天',low:1.47,high:1.74,currency:'HK$',eps:'每股净资产约 HK$6.69 × 0.22–0.26 倍',check:'实际续租、经营现金趋势、换星承诺和担保'},
 {name:'铖昌科技',symbol:'001270.SZ',industry:'商业航天',low:36.1,high:47.5,currency:'¥',eps:'2027 EPS 情景 0.95 × 38–50 倍',check:'低轨芯片持续批量复购和回款'},
 {name:'铂力特',symbol:'688333.SH',industry:'商业航天',low:29.8,high:38.3,currency:'¥',eps:'2027 EPS 情景 0.85 × 35–45 倍',check:'批量复购、扣非盈利和经营现金流修复'},
 {name:'水晶光电',symbol:'002273.SZ',industry:'AI 端侧',low:15.97,high:19.51,currency:'¥',eps:'替补 · 滚动 EPS 约 0.887 × 18–22 倍情景',check:'眼镜光学是否由小批出货转为可重复订单及回款'},
 {name:'中国卫通',symbol:'601698.SH',industry:'商业航天',low:5.66,high:7.54,currency:'¥',eps:'替补 · 每股净资产约 3.77 × 1.5–2 倍情景',check:'仅估值观察，核实带宽业务利润和换星资本开支'},
 {name:'立讯精密',symbol:'002475.SZ',industry:'AI 端侧',low:35.12,high:42.14,currency:'¥',eps:'A 股 · EPS 约 2.34 × 15–18 倍情景',check:'交付增长能否伴随营运资金回收，避免库存与应收占款'},
 {name:'通富微电',symbol:'002156.SZ',industry:'国产算力',low:24.1,high:30.9,currency:'¥',eps:'敏感性观察 · EPS 约 0.965 × 25–32 倍',check:'剔除一次性收益，先进封装订单、经营现金和资本开支需同时验证'}
]
import quotes from './monitor-quotes.json'
import disclosures from './monitor-sources.json'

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
const sources:Record<string,string>=disclosures
const modes={priority:'综合关注优先级',distance:'距离观察区间最近',news:'四家公告专项跟踪',market:'大盘环境适配度（相对涨幅）',risk:'持仓风险优先',code:'股票代码',name:'股票名称'}
const review=new Set(['301536.SZ','688099.SH','001270.SZ','688333.SH'])
const returnPct=(q:typeof quotes[number])=>100*(Number(q.last_done)/Number(q.prev_close)-1)
type Close = {symbol:string;close:number;tradeDate:string;low:number;high:number;distanceText:string;note:string}
function row(s:Stock|undefined,p:Position|undefined,date?:string,close?:Close){
 if(s && close) s={...s,low:close.low,high:close.high}
 const symbol=s?.symbol||p!.symbol
 const hk=symbol.endsWith('.HK')
 const q=quotes.find(v=>v.symbol===symbol && v.trade_status==='Normal')
 const benchmark=quotes.find(v=>v.symbol===(hk?'HSI.HK':'000001.SH'))
 const price=close?.close ?? (q?Number(q.last_done):p?.price)
 const gap=s&&price!=null?100*(price>s.high?price/s.high-1:price<s.low?price/s.low-1:0):undefined
 const relative=(!close || (close.tradeDate===q?.timestamp.slice(0,10) && close.close===Number(q?.last_done)))&&q&&benchmark&&q.timestamp.slice(0,10)===benchmark.timestamp.slice(0,10)?returnPct(q)-returnPct(benchmark):undefined
 const risk=!!(p?.technical?.low && price!=null && price<=p.technical.low)
 const near=gap!==undefined && gap>0 && gap<=3
 const status=risk?'复核持仓风险':gap===undefined?'核对持仓':gap<0?'跌破区间待复核':gap===0?'区间内待复核':near?'距上沿不足或等于 3%，待验证承接':'等待回落'
 const priority=risk?0:gap!==undefined && gap<0?1:gap===0?2:near?3:p?4:5
 return {s,p,close,name:s?.name||p!.name,symbol,industry:s?.industry||p?.tag||'持仓',price,time:q?.timestamp.slice(0,19).replace('T',' ')||date,currency:hk?'港元':'元',gap,relative,risk,priority,status,check:s?.check||p?.check||p?.analysis||'复核持仓计划和最新披露'}
}

export function Monitor(){
 const [closeRows,setCloseRows]=React.useState<Close[]>([])
 React.useEffect(()=>{fetch('./closes.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then((data:Close[])=>{if(Array.isArray(data)&&data.length===stocks.length&&stocks.every(s=>data.some(c=>c.symbol===s.symbol&&Number.isFinite(c.close)&&c.close>0&&c.low>0&&c.high>=c.low&&/^\d{4}-\d{2}-\d{2}$/.test(c.tradeDate)&&typeof c.distanceText==='string'&&c.distanceText.length>0))) setCloseRows(data)}).catch(()=>{})},[])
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
 return <main className="monitor-main"><p className="monitor-kicker">A 股与港股</p><h1>建仓与持仓跟踪</h1><p className="monitor-subtitle">14 只原观察股 + 2 只 A 股替补 + 2 只新晋前三 · 长桥行情快照 · 北京时间</p>
 <div className="monitor-callout"><b>市场参考</b><span>弛策 12 月 9 日倾向于 12 月逢低买、逢高卖，1 月逢低买。春季行情仍要观察流动性改善。</span></div>
 <p><a href="./review.html">2027 股市预期 · 四行业 40 股排名与复核 ↗</a></p><p>{message} · <a href="../h/">查看持仓报告 ↗</a></p>
 <section className="monitor-controls"><label>排序<select value={mode} onChange={e=>setMode(e.target.value as keyof typeof modes)}>{Object.entries(modes).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>行业<select value={industry} onChange={e=>setIndustry(e.target.value)}><option value="">全部行业</option>{[...new Set(all.map(r=>r.industry))].map(v=><option key={v}>{v}</option>)}</select></label><span>{rows.length} 只</span></section>
 <details><summary>怎么看这个排序</summary><p>综合排序先看跌至近期低点的已确认持仓，再看跌破区间、已到区间和距上沿 3% 以内的标的。其余持仓优先，同组按距离排序。公告复核优先列出专项跟踪的四家公司。相对涨幅比较股票与同日上证指数或恒生指数的涨跌幅。</p></details>
 <section className="monitor-grid">{rows.map((r,i)=><article className="monitor-card" key={r.symbol}><div className="monitor-card-top"><span className="monitor-position">{i+1}</span><span className="monitor-industry">{r.industry}</span><b className="monitor-status">{r.status}</b></div><h2>{r.name}<small>{r.symbol}</small></h2>{r.p&&<p>已持有 · 持仓确认 {r.p.positionDate}</p>}<div className="monitor-quote"><span>{r.close?'收盘价':'快照价格'}</span><b>{r.price??'待核'} {r.currency}</b></div><div className="monitor-range"><span>观察区间</span><strong>{r.s?r.s.low+' – '+r.s.high+' '+r.currency:'尚无建仓区间'}</strong><small>{r.close?r.close.distanceText:r.gap===undefined?'':r.gap===0?'已在区间内':(r.gap>0?'高于上沿 ':'低于下沿 ')+Math.abs(r.gap).toFixed(1)+'%'}　{r.s?.eps}</small></div>
 <p className="monitor-action">{r.status} · {r.check}</p>{r.relative!==undefined&&<p>相对大盘 {r.relative.toFixed(2)} 个百分点</p>}{sources[r.symbol]&&<a href={sources[r.symbol]} target="_blank" rel="noreferrer">区间依据 · 公司披露 ↗</a>}<footer>{r.close?'交易日期　'+r.close.tradeDate+(r.close.note?' · '+r.close.note:''):'行情时间　'+(r.time||'待核')}</footer></article>)}</section></main>
}
