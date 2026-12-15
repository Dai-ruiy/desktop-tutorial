import assert from 'node:assert/strict'
import test from 'node:test'
import {closeChange,comparable} from '../src/close-change.ts'
const study={low:90,high:100,entryLow:91,entryHigh:96}
const x={close:99,tradeDate:'2026-12-14',study,previous:{...study,tradeDate:'2026-12-11',close:110}}
test('dated snapshots compare at the upper edge and for a holding without a study',()=>{
  assert.match(closeChange(x,true,true),/下跌 10.00% · 已回到区间/)
  assert.match(closeChange({...x,close:100},true,true),/已回到区间/)
  assert.equal(closeChange({...x,study:undefined},true,false),'较 12/11 收盘下跌 10.00%')
})
test('changed bounds are never labeled a price crossing',()=>{
  const t=closeChange({...x,study:{...study,high:105,entryHigh:94}},true,true)
  assert.match(t,/由 90–100 调至 90–105/)
  assert.match(t,/首笔区间调整为 91–94/)
  assert.doesNotMatch(t,/已回到/)
})
test('missing, stale, out-of-order and same-day data suppress crossing signals',()=>{
  for(const v of [undefined,{...x.previous,close:0},{...x.previous,tradeDate:'2026-12-16'},{...x.previous,tradeDate:x.tradeDate}])
    assert.doesNotMatch(closeChange({...x,previous:v},true,true),/%|已回到/)
  const edited={...x,previous:{...x.previous,tradeDate:x.tradeDate}}
  assert.equal(comparable(edited),false)
  assert.equal(comparable(edited,true),true)
  assert.equal(comparable({...x,previous:{...x.previous,close:Infinity}},true),false)
  assert.match(closeChange(x,false,true),/待核/)
  assert.match(closeChange(x,true,false),/到期或暂停/)
  assert.doesNotMatch(closeChange(x,true,false),/已回到/)
})
