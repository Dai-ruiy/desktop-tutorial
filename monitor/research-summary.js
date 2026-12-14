class ResearchSummary extends HTMLElement {
 async connectedCallback() {
  this.textContent = '正在读取研究日期…'
  const read = async path => {const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error();return r.json()}
  const [brief,closes]=await Promise.allSettled([read('./outlook.json'),read('./closes.json')])
  const b=brief.status==='fulfilled'?brief.value:null, rows=closes.status==='fulfilled'?closes.value:[]
  const d=Array.isArray(rows)&&rows.length===35?rows.map(x=>x.tradeDate).sort().at(-1):null
  this.replaceChildren()
  const add=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;this.append(el);return el}
  const today=new Date(Date.now()+8*3600000).toISOString().slice(0,10)
  const valid=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
  const ok=valid(b?.date)&&b.date<=today&&typeof b.summary==='string'&&b.summary.trim()&&(b.validThrough===undefined||valid(b.validThrough))
  add('p','跟踪股收盘 '+(d||'待核')+'　｜　历史四行业排名及表内估值 '+(valid(b?.rankingDate)&&b.rankingDate<=today?b.rankingDate:'待核')+'　｜　市场观点 '+(ok?b.date:'待核'))
  if(!ok){add('p','市场观点暂未载入或日期待核。');return}
  add('p',(!b.validThrough?'历史观点 · 复核日待定。':b.validThrough<today?'上期观点已到期，仅供回顾。':'')+b.summary+' '+(b.impact||''))
  try{const url=new URL(b.source);if(url.protocol==='https:'&&!url.username&&!url.password){const a=add('a',(b.sourceLabel||'相关资料')+' ↗');a.href=url.href;a.target='_blank';a.rel='noreferrer'}}catch{}
 }
}
if(!customElements.get('research-summary'))customElements.define('research-summary',ResearchSummary)
