import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readOutlook, reviewStatus } from '../src/outlook.ts'

const today = '2026-12-14'
const base = {
  date: today, summary: '初步判断', impact: '复核条件',
  rankingDate: '2026-12-09', source: 'https://example.org/weekly',
}
const card = { title: '观点', detail: '核查依据', label: '假设' }

test('legacy summary keeps original source and historic ranking date without assuming an expiry', () => {
  assert.deepEqual(readOutlook(base, today), { ...base, sourceLabel:'', validThrough: '', sections: [] })
  assert.equal(reviewStatus('', today), '复核日待定')
})

test('no future-dated or invalid overview is shown as current', () => {
  for (const bad of [null, [], {}, { ...base, date: '2026-02-30' },
    { ...base, date: '2026-12-15' }, { ...base, summary: ['invalid'] }]) {
    assert.equal(readOutlook(bad, today), null)
  }
})

test('independent expiry for the overview and each source, inclusive on the review day', () => {
  const outlook = readOutlook({ ...base, validThrough: '2026-12-18',
    checks: [{ ...card, validThrough: '2026-12-13' }],
    authors: [{ ...card, validThrough: today, date: '2026-12-13' }],
    changes: [card], industries: [card], scenarios: [card] }, today)
  assert.deepEqual(outlook.sections.map(x => x.key), ['authors','scenarios','industries','changes','checks'])
  assert.equal(reviewStatus(outlook.validThrough, today), '2026-12-18 复核')
  assert.equal(reviewStatus(outlook.sections[0].items[0].validThrough, today), '今日复核')
  assert.equal(reviewStatus(outlook.sections[4].items[0].validThrough, today), '2026-12-13 已到期 · 待复核')
})

test('ignore invalid rows and unsafe links, keep source-free summaries and allow HTTPS evidence', () => {
  const outlook = readOutlook({ ...base, source: 'javascript:alert(1)', changes: {},
    checks: [null, { title: '缺正文' }], scenarios: [],
    authors: [null, { ...card, title: '' }, { ...card, date: 'bad' },
      ...['file:///private/data', 'http://example.org/', 'https://token@example.org/', base.source]
        .map(source => ({ ...card, source }))] }, today)
  assert.equal(outlook.source, '')
  assert.equal(outlook.sections.length, 1)
  assert.equal(outlook.sections[0].items[0].date, '')
  assert.deepEqual(outlook.sections[0].items.map(x => x.source), ['', '', '', base.source])
})
test('reject expired-date typos, future source dates, preserve provenance', () => {
  assert.equal(readOutlook({...base,validThrough:'2027-02-30'},today),null)
  const x=readOutlook({...base,sourceLabel:'背景',authors:[card,{...card, date:'2026-12-15'},{...card,validThrough:'bad'}]},today)
  assert.equal(x.sections[0].items.length,1)
  assert.equal(x.sourceLabel,'背景')
})
