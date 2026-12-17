import test from 'node:test'
import assert from 'node:assert/strict'
import { displayResearch, metric, nextRun, matchesTracking, rankChange } from '../src/rank-update.ts'

const dates = { previousDate: '2026-12-12', rankDate: '2026-12-19' }

test('综合名次变化只用同一公司在两期榜单里的名次', () => {
  assert.deepEqual(rankChange({ rank: 2, previousRank: 5 }, dates),
    { previous: 5, delta: 3, label: '升 3 名' })
  assert.equal(rankChange({ rank: 5, previousRank: 2 }, dates).label, '降 3 名')
  assert.equal(rankChange({ rank: 7, previousRank: 7 }, dates).label, '持平')
})

test('缺少上期或日期、名次不可靠时不显示升降', () => {
  const f = { rank: 3, previousRank: 4 }
  assert.equal(rankChange(f), null)
  for (const previousDate of [null, '', '2026-11-31', dates.rankDate, '2026-12-20'])
    assert.equal(rankChange(f, { ...dates, previousDate }), null)
  for (const bad of [null, undefined, 0, 11, 1.5, '3']) {
    assert.equal(rankChange({ ...f, previousRank: bad }, dates), null)
    assert.equal(rankChange({ ...f, rank: bad }, dates), null)
  }
})

test('按北京时间判定何时待更新，跨年显示完整日期', () => {
  const due = Date.parse('2026-12-17T08:30:00Z')
  assert.equal(nextRun('2026-12-17', '16:30', due - 1).due, false)
  assert.deepEqual(nextRun('2026-12-17', '16:30', due),
    { stamp: '2026-12-17T16:30:00+08:00', due: true, label: '12/17 16:30' })
  assert.equal(nextRun('2027-01-02', '10:00', due).label, '2027/01/02 10:00')
  assert.equal(nextRun('2027-01-02', '10:00', Date.parse('2026-12-31T16:00:00Z')).label, '01/02 10:00')
  assert.deepEqual(nextRun('2026-12-32', '10:00', due), { label: '时间待核', due: false })
})

test('滚动估值允许零和负数，缺失与异常值不填零', () => {
  for (const v of [null, undefined, '', '  ', '—', 'NaN', Infinity]) assert.equal(metric(v), '—')
  assert.equal(metric(0), '0.00')
  assert.equal(metric('-12.76'), '-12.76')
})

test('周榜重排不使原跟踪名单失效，仍需逐只校验原名次、行业及版本', () => {
  const f = { symbol: 'TEST', industry: '样本', rank: 7, trackingRank: 2 }
  const hub = { version: 'one', stocks: [f], rankUpdate: dates }
  const rows = [{ symbol: 'TEST', industry: '样本', study: { rank: 2, alternative: '原候补' } }, { symbol: 'OTHER' }]
  assert.equal(matchesTracking(hub, rows, 'one'), true)
  assert.equal(matchesTracking(hub, rows, 'two'), false)
  for (const bad of [{ trackingRank: 7 }, { trackingRank: undefined }, { symbol: 'NEW' }, { industry: '其他' }])
    assert.equal(matchesTracking({ ...hub, stocks: [{ ...f, ...bad }] }, rows, 'one'), false)
  assert.equal(matchesTracking({ ...hub, rankUpdate: undefined }, rows, 'one'), false)
  assert.equal(matchesTracking({ version: 'one', stocks: [{ ...f, rank: 2 }] }, rows, 'one'), true)
  assert.deepEqual(rows[0].study, { rank: 2, alternative: '原候补' })
})

test('同日二次复核按存档修订号显示升降', () => {
  const f = { rank: 2, previousRank: 3 }
  const same = {...dates,previousDate:dates.rankDate}
  assert.equal(rankChange(f,{...same,revision:1}),null)
  assert.equal(rankChange(f,{...same,revision:2}).label,'升 1 名')
})

test('候补随已解锁的行业榜变更，跳过仅做压力测试的公司且不覆盖跟踪表', () => {
  const rows = [
    {symbol:'00100.HK',study:{rank:1,eligible:false,entryHigh:10,alternative:'旧候补（600001.SH）'}},
    {symbol:'600001.SH',study:{rank:2,eligible:false,entryHigh:null}},
  ]
  const hub = {rankUpdate:dates,stocks:[
    {symbol:'00100.HK',industry:'甲',rank:2,permission:'港股',alt:'新候补（600002.SH）'},
    {symbol:'600001.SH',industry:'甲',rank:3,permission:'主板'},
    {symbol:'600002.SH',industry:'甲',rank:4,permission:'主板',name:'新候补'},
  ]}
  assert.equal(displayResearch(rows)[0].study.alternative,'')
  assert.equal(displayResearch(rows,hub)[0].study.alternative,'新候补（600002.SH）')
  hub.stocks[1].alt='新候补（600002.SH）'
  assert.equal(displayResearch(rows,hub)[1].study.alternative,'新候补（600002.SH）')
  hub.stocks[0].alt='旧候补（600001.SH）'
  assert.equal(displayResearch(rows,hub)[0].study.alternative,'新候补（600002.SH）')
  hub.stocks[0].alt=''
  const shown=displayResearch(rows,hub)[0].study
  assert.equal(shown.alternative,'新候补（600002.SH）')
  assert.equal(shown.researchRank,2)
  assert.equal(shown.rank,1)
  assert.equal(rows[0].study.alternative,'旧候补（600001.SH）')
})
