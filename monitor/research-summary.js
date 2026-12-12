class ResearchSummary extends HTMLElement {
 async connectedCallback() {
  this.textContent = '正在读取研究日期…'
  const read = async path => {const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error();return r.json()}
  const [brief,closes]=await Promise.allSettled([read('./outlook.json'),read('./closes.json')])
  const b=brief.status==='fulfilled'?brief.value:null, rows=closes.status==='fulfilled'?closes.value:[]
  const d=Array.isArray(rows)&&rows.length===35?rows.map(x=>x.tradeDate).sort().at(-1):null
  this.replaceChildren()
  const add=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;this.append(el);return el}
  add('p','跟踪股收盘 '+(d||'待核')+'　｜　历史四行业排名及表内估值 '+(b?.rankingDate||'待核')+'　｜　市场观点 '+(b?.date||'待核'))
  if(!b){add('p','市场观点暂未载入。');return}
  add('p',b.summary+' '+b.impact)
  try{const url=new URL(b.source);if(url.protocol==='https:'){const a=add('a','查看观点原文 ↗');a.href=url.href;a.target='_blank';a.rel='noreferrer'}}catch{}
 }
}
if(!customElements.get('research-summary'))customElements.define('research-summary',ResearchSummary)
