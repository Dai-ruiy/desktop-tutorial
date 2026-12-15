import {test} from 'node:test'
import assert from 'node:assert/strict'
import {board, phase, trackingPhase, pullback, matching, alternatives} from '../src/session.ts'

const cal={A:{'2026-12-23':900,'2026-12-24':900,'2026-12-25':900},
           HK:{'2026-12-23':960,'2026-12-24':720,'2026-12-25':0}}
const at=(m,time)=>phase(m,cal,new Date('2026-12-'+time+':00+08:00'))

test('A and HK sessions, half day and unverified day',()=>{
 assert.equal(at('A','24T07:00').label,'盘前')
 assert.equal(at('A','24T09:30').live,true)
 assert.equal(at('A','24T11:30').label,'午休')
 assert.equal(at('HK','24T11:30').label,'盘中')
 assert.equal(at('HK','24T12:00').expected,'2026-12-24')
 assert.equal(at('HK','24T13:00').live,false)
 assert.equal(at('A','24T13:00').live,true)
 assert.equal(at('A','24T14:59').expected,'2026-12-23')
 assert.equal(at('A','24T15:00').expected,'2026-12-24')
 assert.deepEqual(at('HK','25T13:00'),{live:false,label:'休市',expected:'2026-12-24'})
 assert.equal(at('A','25T13:00').live,true)
 assert.equal(at('A','26T13:00').expected,'')
})
test('board classification is independent of study fields',()=>{
 const codes=['600001.SH','000001.SZ','515001.SH','159900.SZ','300001.SZ','688001.SH','00001.HK']
 assert.deepEqual(codes.map(board),['主板','主板','场内 ETF','场内 ETF','创业板','科创板','港股'])
})
test('distance is measured from the close, including a small remaining pullback',()=>{
 assert.equal(pullback(148.12,141.69),'4.3%')
 assert.equal(pullback(100,99.99),'不足 0.1%')
})
test('approved lists can grow and shrink, missing and duplicated symbols fail',()=>{
 assert(matching(['x','y'],['y','x']))
 assert(matching(['x'],['x']))
 assert(!matching(['x','y'],['y','y']))
 assert(!matching(['x','x'],['x','y']))
 assert(!matching(['x','y'],['x']))
 assert(!matching(['x','y'],['y','z']))
})
test('main board alternatives must follow the original industry rank',()=>{
 const row=(rank,permission='主板',industry='A')=>({rank,symbol:String(rank),permission,industry})
 const sample=[row(5),row(2,'科创板'),row(3,'主板','B'),row(1),row(4)]
 assert.deepEqual(alternatives(sample[1],sample).map(x=>x.rank),[4,5])
 assert.deepEqual(alternatives(row(6,'港股'),sample),[])
})

const sessions = {
  A: {'2026-12-11':900,'2026-12-12':0,'2026-12-13':0,'2026-12-14':900,'2026-12-15':900,'2026-12-16':900},
  HK: {'2026-12-11':960,'2026-12-12':0,'2026-12-13':0,'2026-12-14':960,'2026-12-15':960,'2026-12-16':960},
}
const china = time => new Date('2026-12-'+time+':00+08:00')
const today='2026-12-15', previous='2026-12-14'
const track=(m,time,latest=previous)=>trackingPhase(m,sessions,latest,china('15T'+time))
test('screening survives the A and HK closes independently, without moving the official close',()=>{
  for (const [time,a,hk] of [['14:59',false,false],['15:00',true,false],['15:59',true,false],['16:00',true,true],['16:29',true,true]]) {
    for(const [m,pending] of [['A',a],['HK',hk]]) {
      const v=track(m,time)
      assert.equal(v.displayDay,previous)
      assert.equal(v.pending,pending)
      assert.equal(v.expected,pending ? today : previous)
      assert.equal(v.due,false)
    }
  }
})
test('publication time never substitutes for an actual new snapshot',()=>{
  for(const m of ['A','HK']){
    assert.equal(track(m,'16:30').due,true)
    assert.equal(track(m,'16:46').displayDay,previous)
    assert.equal(track(m,'16:46',today).displayDay,today)
    assert.equal(track(m,'16:46',today).pending,false)
    assert.equal(track(m,'16:46',today).due,false)
    assert.equal(trackingPhase(m,sessions,previous,china('16T09:00')).displayDay,today)
  }
})
test('calendar gaps, over-age, unknown and future dates never activate the waiting view',()=>{
  for(const d of ['','2026-12-11','2026-12-13','2026-12-16']){
    const state=track('A','15:34',d)
    assert.equal(state.pending,false)
    assert.notEqual(state.displayDay,d)
  }
  assert.equal(track('HK','15:29',today).displayDay,previous)
  const now=china('15T16:29')
  for(const end of [undefined,-1,NaN,1440]){
    const broken={...sessions,A:{...sessions.A,[previous]:end}}
    assert.equal(trackingPhase('A',broken,previous,now).pending,false)
    assert.equal(trackingPhase('A',{...sessions,A:{[today]:end}},previous,now).displayDay,'')
  }
})
test('weekends, exchange-specific holidays and Hong Kong half days use the last known session',()=>{
  const prior='2026-12-11'
  assert.equal(trackingPhase('A',sessions,prior,china('14T15:00')).pending,true)
  assert.equal(trackingPhase('HK',sessions,prior,china('13T16:00')).pending,false)
  const hkHoliday={...sessions,HK:{...sessions.HK,[previous]:0}}
  assert.equal(trackingPhase('HK',hkHoliday,prior,china('15T16:00')).pending,true)
  assert.equal(trackingPhase('A',hkHoliday,prior,china('15T16:00')).pending,false)
  assert.equal(trackingPhase('HK',cal,'2026-12-23',china('24T11:59')).pending,false)
  assert.equal(trackingPhase('HK',cal,'2026-12-23',china('24T12:00')).pending,true)
})
