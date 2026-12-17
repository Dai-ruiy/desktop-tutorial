import React from 'react'
import {reviewState} from './position-review'

export const reviewModes = {reduce:'减仓',cover:'回补',t:'做 T'} as const
type Mode = keyof typeof reviewModes
type Review = NonNullable<ReturnType<typeof reviewState>>

export function ReviewNote({review,mode=''}:{review:Review; mode?:Mode|''}){
 const {data:v,stamp,historical}=review
 return <section className="is-personal position-review">
  <h3>{v.label} · {historical?'历史复核':'盘中复核'}</h3>
  <p className="ds-note">{stamp}（北京时间） · 普通账户 {v.sourceAt.slice(11,16)} 截图</p>
  <p>{v.summary}</p>
  <p className="ds-note">{historical?'仅回看当时判断，需重新核实。':'以下为复核条件，未启用旧价提醒。'}</p>
  {(Object.keys(reviewModes) as Mode[]).filter(k=>!mode||k===mode).map(k=>
   <div key={k} className="hold-line"><b>{reviewModes[k]}</b><span>{v[k]}</span></div>)}
  <div className="hold-line"><b>取消</b><span>{v.cancel}</span></div>
 </section>
}
