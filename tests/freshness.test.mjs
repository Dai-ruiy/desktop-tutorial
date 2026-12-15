import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { confirmationDay, dateRange, industryDates, industryGap, lastClose, quoteStatus } from '../src/freshness.ts'

const weekend = { '2026-12-11': 900, '2026-12-12': 0, '2026-12-13': 0 }
const sessions = {
  A: { ...weekend, '2026-12-14': 900, '2026-12-15': 900 },
  HK: { ...weekend, '2026-12-14': 960, '2026-12-15': 960 },
  US: { ...weekend, '2026-12-14': 960, '2026-12-15': 960 },
}

test('A and Hong Kong close independently and skip confirmed closed dates', () => {
  const at = (market, t) => lastClose(sessions, market, new Date(t))
  assert.equal(at('A','2026-12-14T06:59Z'), '2026-12-11')
  assert.equal(at('A','2026-12-14T07:00Z'), '2026-12-14')
  assert.equal(at('HK','2026-12-14T07:00Z'), '2026-12-11')
  assert.equal(at('HK','2026-12-14T08:00Z'), '2026-12-14')
  assert.equal(at('US','2026-12-15T04:59Z'), '2026-12-14')
})

test('US uses New York time, including DST, rollovers, holidays and early closes', () => {
  const calendar = { US: {
    '2026-03-06': 960, '2026-03-07': 0, '2026-03-08': 0, '2026-03-09': 960,
    '2026-11-25': 960, '2026-11-26': 0, '2026-11-27': 780,
  } }
  const at = t => lastClose(calendar, 'US', new Date(t))
  assert.equal(at('2026-03-09T04:05Z'), '2026-03-06')
  assert.equal(at('2026-03-09T19:59Z'), '2026-03-06')
  assert.equal(at('2026-03-09T20:00Z'), '2026-03-09')
  assert.equal(at('2026-11-27T17:59Z'), '2026-11-25')
  assert.equal(at('2026-11-27T18:00Z'), '2026-11-27')
})

test('calendar gaps and malformed closes never count as a holiday or a valid day', () => {
  const now = new Date('2026-12-14T06:59Z')
  assert.equal(lastClose(null,'A',now), '')
  assert.equal(lastClose({A:{'2026-12-11':900,'2026-12-14':900}},'A',now), '')
  for (const bad of [-1, null, '900', 1440, true]) {
    assert.equal(lastClose({A:{...sessions.A,'2026-12-14':bad}},'A',now), '')
  }
})

test('all dates must be confirmed, valid and equal to the latest expected close', () => {
  const expected = '2026-12-14'
  assert.equal(quoteStatus([expected, expected], expected).alert, undefined)
  assert.equal(quoteStatus([expected, '2026-12-11'], expected).alert, true)
  assert.equal(quoteStatus([expected], '', false).alert, true)
  assert.equal(quoteStatus([expected], expected, true).alert, true)
  assert.equal(quoteStatus(['2026-12-15'], expected).alert, true)
  assert.match(quoteStatus(['2026-12-11'], expected).note, /滞后/)
  assert.equal(dateRange(['2026-02-29']), '')
  assert.equal(dateRange([expected, null]), '')
  assert.equal(dateRange([]), '')
  assert.equal(dateRange([expected, '2026-12-11']), '2026-12-11 至 2026-12-14')
})

test('confirmation dates remain distinct from exchange-local trading days', () => {
  assert.equal(confirmationDay('2026-12-14'), '2026-12-14')
  assert.equal(confirmationDay('2026-12-14T21:00:00Z'), '2026-12-15')
  assert.equal(confirmationDay('2026-12-14 14:26'), '2026-12-14')
  assert.equal(confirmationDay('2026-02-30'), '')
  assert.equal(confirmationDay(undefined), '')
})

test('detect a trading day missing across every series, without guessing unknown holidays', () => {
  assert.equal(industryGap(sessions, 'A', ['2026-12-11', '2026-12-15']), true)
  assert.equal(industryGap(sessions, 'A', ['2026-12-11', '2026-12-12', '2026-12-14']), true)
  assert.equal(industryGap(sessions, 'A', ['2026-12-10', '2026-12-11', '2026-12-14']), false)
})

function fixture(name) {
  return JSON.parse(readFileSync(new URL('../' + name + 'industry-data.json', import.meta.url), 'utf8'))
}

test('A-share sector dates require aligned complete series and a benchmark', () => {
  const data = fixture('')
  assert.equal(industryDates(data, 'A').at(-1), data.asOf)
  const first = data.series[0]
  first.current += 1
  assert.equal(industryDates(data, 'A'), '')
  first.current = first.daily.at(-1)[1]
  first.daily.splice(5,1)
  assert.equal(industryDates(data, 'A'), '')
  assert.equal(industryDates({...data, series: data.series.slice(1)}, 'A'), '')
})

test('US sector dates require all tracked ETFs on the same ordered trading days', () => {
  const data = fixture('us/')
  assert.equal(industryDates(data, 'US').at(-1), data.date)
  assert.equal(industryDates({...data, date:'2026-02-29'}, 'US'), '')
  const line = data.series.XLK
  const close = line[5][1]
  line[5][1] = 0
  assert.equal(industryDates(data, 'US'), '')
  line[5][1] = close
  line[5][0] = line[4][0]
  assert.equal(industryDates(data, 'US'), '')
  delete data.series.XLK
  assert.equal(industryDates(data, 'US'), '')
})
