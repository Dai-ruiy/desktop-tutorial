import {test} from 'node:test'
import assert from 'node:assert/strict'
import {board, phase, pullback, matching, alternatives} from '../src/session.ts'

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
