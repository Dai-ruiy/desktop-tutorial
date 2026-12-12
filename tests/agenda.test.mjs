import { test } from 'node:test'
import assert from 'node:assert/strict'
import { appointments } from '../src/agenda.ts'
const universe = new Set(['TEST'])
const item = {
  symbol: 'TEST',
  title: '预约披露',
  kind: '财报',
  source: 'https://example.org/disclosure',
  start: '2027-02-10',
  note: '已核对',
}
test('calendar excludes old or impossible dates, unrelated tickers, duplicate and unsourced rows', () => {
  const sample = [
    item,
    item,
    ...[
      { symbol: 'OTHER' },
      { symbol: '' },
      { start: '2027-02-30' },
      { start: '2026-12-10' },
      { end: '2027-01-15' },
      { source: '' },
      { source: 'file:///invalid' },
      { title: ' ' },
    ].map((x) => ({ ...item, ...x })),
  ]
  assert.deepEqual(
    appointments(sample, '2026-12-12', universe).filter((x) => x.kind === '财报'),
    [item],
  )
})
test('show meetings through their end date, mark the special October session separately', () => {
  const october = appointments([], '2027-10-27', universe)
  assert.deepEqual(
    october.map((x) => x.end),
    ['2027-10-27', '2027-11-17'],
  )
  assert.match(october[0].title, /策略/)
  assert.equal(appointments([], '2027-11-18', universe).length, 0)
})
