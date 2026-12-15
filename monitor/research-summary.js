class ResearchSummary extends HTMLElement {
 async connectedCallback() {
  this.textContent = '正在读取研究日期…'
  const read = async path => {const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error();return r.json()}
  const [brief,closes,info]=await Promise.allSettled([read('./outlook.json'),read('./closes.json'),read('./confirmed.json')])
  const b=brief.status==='fulfilled'?brief.value:null, rows=closes.status==='fulfilled'?closes.value:[]
  const meta=info.status==='fulfilled'?info.value:null
  this.replaceChildren()
  const add=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;this.append(el);return el}
  const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10)
  const valid=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
  const ok=valid(b?.date)&&b.date<=today&&typeof b.summary==='string'&&b.summary.trim()&&(b.validThrough===undefined||valid(b.validThrough))
  const close=hk=>{
    const market=s=>typeof s==='string'&&s.endsWith('.HK')===hk
    if(!Array.isArray(meta?.symbols)||!Array.isArray(rows))return '待核'
    const names=meta.symbols.filter(market), group=rows.filter(r=>market(r?.symbol))
    if(!names.length||names.length!==group.length||names.some(s=>group.filter(r=>r.symbol===s).length!==1)||
      group.some(x=>!valid(x.tradeDate)||x.tradeDate>today||x.version!==meta.version||!(x.close>0)))return '待核'
    const days=[...new Set(group.map(x=>x.tradeDate))].sort()
    return days.length===1?days[0]+(group.some(r=>r.note&&r.note!=='休市')?' · 部分待核':''):days[0]+' 至 '+days.at(-1)+' · 日期不一'
  }
  add('p','跟踪股收盘 A 股 '+close(false)+' / 港股 '+close(true)+'　｜　历史四行业排名及表内估值 '+(valid(b?.rankingDate)&&b.rankingDate<=today?b.rankingDate:'待核')+'　｜　市场观点 '+(ok?b.date:'待核'))
  if(!ok){add('p','市场观点暂未载入或日期待核。');return}
  add('p',(!b.validThrough?'历史观点 · 复核日待定。':b.validThrough<today?'上期观点已到期，仅供回顾。':'')+b.summary+' '+(b.impact||''))
  try{const url=new URL(b.source);if(url.protocol==='https:'&&!url.username&&!url.password){const a=add('a',(b.sourceLabel||'相关资料')+' ↗');a.href=url.href;a.target='_blank';a.rel='noreferrer'}}catch{}
 }
}
if(!customElements.get('research-summary'))customElements.define('research-summary',ResearchSummary)
