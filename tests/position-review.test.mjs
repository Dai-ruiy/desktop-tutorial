import test from 'node:test'
import assert from 'node:assert/strict'
import {matchesPosition,reviewState} from '../src/position-review.ts'

const sample = {
  forPlan:'2025-03-06',sourceId:'e'.repeat(64),sourceAt:'2025-03-07T10:00:00+08:00',
  asOf:'2025-03-07T11:00:00+08:00',until:'2025-03-07T15:00:00+08:00',
  shares:500,available:300,cost:12.2,label:'label',summary:'summary',reduce:'a',cover:'b',t:'c',cancel:'d'
}
const plan={paused:true,validOn:sample.forPlan}
const row={plan,positionReview:sample,tradeDate:sample.forPlan,note:''}
const now=Date.parse(sample.asOf)

test('A note only describes the matching paused plan and does not change its status',()=>{
  const frozen=Object.freeze({...row,plan:Object.freeze({...plan})})
  assert.equal(reviewState(frozen,now).historical,false)
  assert.equal(frozen.plan.paused,true)
  for(const p of [undefined,{...plan,paused:false},{...plan,validOn:'2025-03-04'}])
    assert.equal(reviewState({...row,plan:p},now),null)
  assert.equal(reviewState({...row,positionReview:undefined},now),null)
  for(const patch of [{asOf:'x'},{sourceAt:sample.until},{until:sample.asOf},{t:''},{until:'2025-03-10T15:00:00+08:00'}])
    assert.equal(reviewState({...row,positionReview:{...sample,...patch}},now),null)
})
test('No future or rolled-forward intraday review',()=>{
  assert.equal(reviewState(row,now-1),null)
  assert.equal(reviewState(row,Date.parse(sample.until)).historical,true)
  assert.equal(reviewState(row,now+86400000).historical,true)
  assert.equal(reviewState({...row,tradeDate:'2025-03-07'},now).historical,true)
  assert.equal(reviewState({...row,note:'pending'},now).historical,true)
})
test('Require date, time, quantity, available and cost in the ordinary account',()=>{
  const position={symbol:'T',shares:500,available:300,cost:12.2}
  const b={sourceId:sample.sourceId,date:'2025-03-07',time:'10:00',rows:[position]}
  assert.equal(matchesPosition(sample,b,'T'),true)
  assert.equal(matchesPosition(sample,{...b,sourceId:'f'.repeat(64)},'T'),false)
  assert.equal(matchesPosition({...sample,sourceId:undefined},{...b,sourceId:undefined},'T'),false)
  for(const alt of [null,{...b,time:'12:15'},{...b,date:'2025-03-06'},{...b,rows:[]}])
    assert.equal(matchesPosition(sample,alt,'T'),false)
  for(const patch of [{symbol:'U'},{shares:400},{available:100},{cost:12.3}])
    assert.equal(matchesPosition(sample,{...b,rows:[{...position,...patch}]},'T'),false)
})
