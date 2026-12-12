// Exchange-local dates only. Missing dates never imply a holiday or an open session.
export type Market='A'|'HK'
export type Calendar=Record<Market,Record<string,number>>
export const localDay=(now=new Date())=>new Date(now.getTime()+8*3600000).toISOString().slice(0,10)
export const marketOf=(symbol:string):Market=>symbol.endsWith('.HK')?'HK':'A'
export function board(symbol:string){
 if(symbol.endsWith('.HK'))return '港股'
 if(/^(5|15|16|18)/.test(symbol))return '场内 ETF'
 if(/^30/.test(symbol))return '创业板'
 if(/^68/.test(symbol))return '科创板'
 return /^(60|00)/.test(symbol)?'主板':'其他'
}
export function phase(m:Market,sessions:Calendar,now=new Date()){
 const d=localDay(now),time=((now.getUTCHours()+8)%24)*60+now.getUTCMinutes()
 const close=sessions[m]?.[d]
 if(close==null)return {label:'日历待核',live:false,expected:''}
 const label=!close?'休市':time<570?'盘前':time>=close?'已收盘':time>=(m==='A'?690:720)&&time<780?'午休':'盘中'
 let expected=d
 if(!close||time<close){
  expected=''
  for(let i=1;i<=15;i++){
   const prior=localDay(new Date(now.getTime()-86400000*i))
   if(sessions[m][prior]==null)break
   if(sessions[m][prior]>0){expected=prior;break}
  }
 }
 return {label,live:label==='盘中',expected}
}
export function pullback(close:number,bound:number){
 const pct=(close-bound)*100/close
 return pct>0&&pct<0.05?'不足 0.1%':(Math.round((pct+1e-10)*10)/10).toFixed(1)+'%'
}
export function matching(approved:string[],actual:string[]){
 if(!Array.isArray(approved)||!Array.isArray(actual)||approved.length!==actual.length)return false
 const set=new Set(actual)
 return set.size===actual.length&&new Set(approved).size===set.size&&approved.every(k=>set.has(k))
}
export function alternatives<T extends {symbol:string,industry:string,permission:string,rank:number}>(f:T,all:T[]){
 return all.filter(x=>x.industry===f.industry&&x.permission==='主板'&&x.rank>f.rank).sort((a,b)=>a.rank-b.rank)
}
