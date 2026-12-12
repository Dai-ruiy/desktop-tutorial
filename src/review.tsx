import React from 'react'
import {Hub,Row,root,monitor,jump,localDate,token,decrypt} from './desk-data'
type Asset={symbol:string,name:string,group:string,value:number,pnl:number|null,source:string}
const sum=(a:Asset[])=>a.reduce((n,r)=>n+r.value,0)
const fmt=(n:number)=>n.toLocaleString('zh-CN',{maximumFractionDigits:2})
function Assets({rows,title,unit}:{rows:Asset[],title:string,unit:string}){
 const list=rows.filter(r=>Number.isFinite(r.value)&&r.value!==0)
 const full=sum(list),groups=[...new Set(list.map(r=>r.group))]
 return <section className="ds-panel">
 <div className="ds-title"><h2>{title}</h2><b>{list.length?fmt(full)+' '+unit:'待核'}</b></div>
 <p className="ds-note">仅列可估算的证券。占比以本表为基数，浮盈亏按已知成本和快照价估算，不含已实现收益、汇兑和分红。</p>
 <div className="ds-facts">{groups.map(g=><span key={g}>{g} {full>0?(sum(list.filter(r=>r.group===g))/full*100).toFixed(1)+'%':'待核'}</span>)}</div>
 <div className="ds-over"><table><thead><tr><th>按持仓浮盈亏排序</th><th>市值</th><th>占比</th><th>浮盈亏</th></tr></thead><tbody>
 {list.sort((a,b)=>(b.pnl??-Infinity)-(a.pnl??-Infinity)).map((x,i)=><tr key={i}><td>{x.name} <small>{x.symbol} · {x.source}{list.filter(r=>r.symbol===x.symbol).length>1?' · 多账户重复':''}</small></td><td>{fmt(x.value)}</td><td>{full>0?(100*x.value/full).toFixed(1)+'%':'—'}</td><td>{x.pnl==null?'待核':fmt(x.pnl)}</td></tr>)}
 </tbody></table></div></section>
}
function Compare({hub,rows}:{hub:Hub,rows:Row[]}){
 const [a,A]=React.useState(''),[b,B]=React.useState('')
 const left=rows.filter(x=>x.plan),right=hub.stocks
 return <section className="ds-panel"><h2>持仓和候选股对比</h2><div className="ds-split">
 <div><select aria-label="选择持仓" value={a} onChange={e=>A(e.target.value)}><option value="">选择持仓</option>{left.map(r=><option key={r.symbol} value={r.symbol}>{r.name} · {r.symbol}</option>)}</select>
 {left.filter(r=>r.symbol===a).map(r=><div key={a}><p>{r.industry} · {r.tradeDate} 收盘 {r.close} {r.currency}</p><p>{r.plan?.business}</p><p>{r.plan?.cancel}</p><a href={jump(a)}>复核持仓计划 ↗</a></div>)}</div>
 <div><select aria-label="选择候选" value={b} onChange={e=>B(e.target.value)}><option value="">选择候选股</option>{right.map(r=><option key={r.symbol} value={r.symbol}>{r.industry} · {r.name} · {r.symbol}</option>)}</select>
 {right.filter(r=>r.symbol===b).map(r=><div key={b}><p>{r.permission} · {r.date} · PE {r.pe||'—'} · PB {r.pb||'—'}</p><p>{r.thesis}</p><p>{r.next}</p><a href={monitor+'?view=research&q='+b}>复核估值与订单 ↗</a></div>)}</div>
 </div></section>
}
export function Review({rows,hub,version,message}:{rows:Row[],hub?:Hub,version:string,message:string}){
 const [a,A]=React.useState<any>(),[u,U]=React.useState<any>()
 React.useEffect(()=>{
 const t=token();if(!t)return;let active=true
 const load=async(url:string)=>{const r=await fetch(root+url,{cache:'no-store'});if(!r.ok)throw Error();return r.text()}
 load('h/').then(s=>decrypt(s.match(/id="mobile-ciphertext"[^>]*>([^<]+)/)?.[1]||'',t)).then(x=>{if(active)A(x)}).catch(()=>{if(active)A(null)})
 load('us/portfolio.enc').then(s=>decrypt(s,t)).then(x=>{if(active)U(x)}).catch(()=>{if(active)U(null)})
 return ()=>{active=false}
 },[version])
 if(!hub)return <section className="ds-panel"><h1>投资复盘</h1><p>{message}</p><a href={root+'h/'}>解锁持仓 ↗</a></section>
 const status=hub.status
 const pos:any[]=a?[...a.stocks,...a.etfs]:[]
 const holdings=rows.filter(r=>r.plan)
 const mismatches=holdings.filter(r=>!r.symbol.endsWith('HK')&&(!a||a.snapshotDate!==r.tradeDate||!pos.some(x=>x.symbol===r.symbol&&x.price===r.close)))
 const cn:Asset[]=pos.filter(x=>Number.isFinite(x.shares)).map(x=>({symbol:x.symbol,name:x.name,group:holdings.find(r=>r.symbol===x.symbol)?.industry||'未分类',value:x.shares*x.price,pnl:Number.isFinite(x.cost)?(x.price-x.cost)*x.shares:null,source:'普通账户'}))
 const us:Asset[]=[]
 if(u){
 const add=(s:string,q:number,cost:unknown,source:string)=>{
 const symbol=s.replace('.US',''),price=Number(u.quotes.find((r:any)=>r.symbol.replace('.US','')===symbol)?.last_done)
 if(!Number.isFinite(q)||!price)return
 us.push({symbol,name:u.display?.[symbol]||symbol,source,group:u.fundSymbols?.includes(symbol)?'ETF':'股票等',value:q*price,pnl:cost!=null&&Number(cost)>0?(price-Number(cost))*q:null})}
 for(const p of u.ibkr.positions)if(p.currency==='USD'&&p.asset_class==='STK')add(p.contract_description,Number(p.position),p.average_price,'盈透')
 for(const p of u.longbridge.list.flatMap((l:any)=>l.stock_info))if(p.market==='US')add(p.symbol,Number(p.quantity),p.cost_price,'长桥')
 }
 const cash=u?.ibkrBalances?.balances?.find((x:any)=>x.currency==='USD')?.cash_balance
 const changes=hub.timeline.map(t=>({...t,name:rows.find(r=>r.symbol===t.symbol)?.name}))
 const baseline=hub.stocks.filter(r=>r.news&&r.newsURL&&rows.some(q=>q.symbol===r.symbol)).map(r=>({symbol:r.symbol,name:r.name,time:r.date,kind:'公告复核快照',note:r.news,url:r.newsURL}))
 const events=[...changes,...baseline].sort((a,b)=>b.time.localeCompare(a.time))
 const trades=[...(a?.trades||[]),...(u?.chartTrades||[])].sort((a,b)=>String(b.date).localeCompare(String(a.date)))
 return <><div className="ds-kicker">个人资料　/　本机解密</div><h1>投资复盘</h1>
 <section className="ds-panel"><div className="ds-title"><h2>数据与任务状态</h2><small>{version}</small></div>
 <div className="ds-split"><div><p>最近回读核对　{status.checked||'待核'} · {status.coverage??'—'} 只</p>
 <p>持仓与跟踪价　{!a||holdings.length!==8?'暂不可比':mismatches.length||pos.length!==7?'版本或日期不同，待核':'A 股 7 只一致'}</p>
 <p>最近盘中核验　{localDate(hub.lastQuote)} · 公告有记录 {hub.checked} 只</p><small>按收盘上传的状态显示，盘中消息以 Codex 为准。</small></div>
 <div><p>私人备份　{status.backup||'待核'} · {status.backupVerified?'已验证恢复':'恢复待核'}</p><small>{status.backupFiles} 个文件 · {status.backupId} · 仅表示该版本</small><p>{status.mode}</p><a href={status.backupLink} target="_blank" rel="noreferrer">查看私人备份记录 ↗</a></div></div></section>
 <div className="ds-flash">分市场查看，不合计为总资产。A 股持仓确认 {a?.holdingsConfirmedAt||'待核'} · 行情 {a?.snapshotDate||'待核'}。美股收盘 {u?.asOf||'待核'}，盈透美元现金（{localDate(u?.cashAsOf?.IBKR||'')} 读取）{cash!=null?fmt(Number(cash)):'待核'}。其他账户、现金和基金份额未完整确认。</div>
 <Assets rows={cn} title="A 股与场内 ETF" unit="元"/>
 <Assets rows={us} title="美股 · 盈透与长桥已覆盖部分" unit="美元"/>
 <section className="ds-panel"><h2>港股与场外基金</h2>
 {holdings.filter(r=>r.symbol.endsWith('.HK')).map(r=><p key={r.symbol}><a href={jump(r.symbol)}>{r.name}（{r.symbol}）</a>　{r.tradeDate} · {r.close} 港元，数量和市值待核。</p>)}
 <details><summary>场外基金 · {hub.funds.length} 只，单列净值与日期</summary>{hub.funds.map(f=><p key={f['代码']}>{f['名称']}（{f['代码']}） · {f['净值日']} 净值 {f['单位净值']} · {f['复核']}</p>)}</details></section>
 <Compare hub={hub} rows={rows}/>
 <section className="ds-panel"><h2>公告、提醒与区间变化</h2><p className="ds-note">公告按复核日期归档。仅显示有送达凭证的提醒，早期未留凭证的记录不计入。</p>
 {events.length===0&&<p>暂无可核实的新事件。</p>}
 {events.map((e,i)=><details key={i}><summary>{localDate(e.time)} · {e.kind} · {e.name}（{e.symbol}）</summary><p>{e.note}</p>{'url' in e&&<a href={String(e.url)} rel="noreferrer" target="_blank">原公告 ↗</a>}　<a href={jump(e.symbol)}>当前跟踪 ↗</a></details>)}</section>
 <section className="ds-panel"><details><summary>已确认日期的成交记录 · {trades.length} 条</summary><p className="ds-note">A 股已确认至 {a?.tradeAsOf||'待核'}，美股成交读取于北京时间 {localDate(u?.chartTradeCheckedAt||'')}。记录按交易所当地日期排列，部分账户未覆盖。</p>
 {trades.map((t,i)=><p key={i}>{t.date} {t.time?.includes('T')&&Number.isFinite(Date.parse(t.time))?new Intl.DateTimeFormat('zh-CN',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date(t.time))+' 美东':t.time} · {t.symbol} · {t.side==='BUY'?'买入':t.side==='SELL'?'卖出':'方向待核'} {t.quantity} × {t.price}</p>)}</details></section></>
}
