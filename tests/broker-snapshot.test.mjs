import test from 'node:test'
import assert from 'node:assert/strict'
import {matchedSnapshot,valuationSource} from '../src/broker-snapshot.ts'

const day='2025-02-19'
const row={symbol:'TEST',shares:100,available:60,price:1.25,cost:1.0001,value:125,pnl:24.99,pct:24.99}
const stock={...row,quantityScope:'ordinary_partial',positionDate:day}
const sample={stocks:[stock],etfs:[{...stock,symbol:'FUND'}],brokerSnapshot:{
  date:day,time:'10:11',dayPnl:-1,dayPct:-0.4,value:250,pnl:49.98,rows:[{...row,symbol:'FUND'},row]
}}
test('Preserve the dated broker record, use a same-day or later close for valuation',()=>{
 const b=matchedSnapshot(sample,day)
 assert.equal(b.rows.find(r=>r.symbol==='TEST').available,60)
 assert.equal(valuationSource(day,'2025-02-18',b),'broker')
 assert.equal(valuationSource(day,day,b),'close')
 assert.equal(valuationSource(day,'2025-02-20',b),'close')
 assert.equal(valuationSource(day,day,null),'close')
 assert.equal(valuationSource(day,'2025-02-18',null),'unavailable')
})
test('No mixing older positions, incomplete or inconsistent records, and other accounts',()=>{
 for(const modify of [
   x=>x.rows.pop(),x=>x.rows[0].symbol='TEST',x=>x.value++,x=>x.pnl++,x=>x.rows[1].cost++,
   x=>x.time='25:01',x=>x.rows[0].available=101,x=>x.rows[0].shares++,x=>x.date='2025-02-17',
   x=>x.rows[1].price=2
 ]){
   const copy=structuredClone(sample)
   modify(copy.brokerSnapshot)
   assert.equal(matchedSnapshot(copy,day),null)
 }
 assert.equal(matchedSnapshot({...sample,stocks:[{...stock,quantityScope:'unknown'}]},day),null)
 assert.equal(matchedSnapshot({...sample,stocks:[{...stock,shares:null}]},day),null)
 assert.equal(matchedSnapshot(null,day),null)
})
