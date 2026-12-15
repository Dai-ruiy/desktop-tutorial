import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readPublicResearch, comparePublicFirms, filterResearch } from '../src/public-research.ts'
import { board } from '../src/session.ts'

const edition = JSON.parse(readFileSync(new URL('../monitor/public-research.json', import.meta.url)))
const read = data => readPublicResearch(data, edition.stamp)
function changed(row) {
  const copy = structuredClone(edition)
  Object.assign(copy.stocks[0], row)
  return copy
}

test('the public edition has exactly eight complete independent rankings with no private metadata', () => {
  const data = read(edition)
  assert.ok(data)
  assert.deepEqual(Object.keys(data).sort(), ['date', 'schema', 'stamp', 'stocks'])
  assert.equal(data.stocks.length, 80)
  assert.equal(new Set(data.stocks.map(f => f.symbol)).size, 80)
  const groups = Object.groupBy(data.stocks, f => f.industry)
  assert.equal(Object.keys(groups).length, 8)
  for (const group of Object.values(groups)) {
    assert.deepEqual(group.map(f => f.ind), [1,2,3,4,5,6,7,8,9,10])
    for (const f of group) {
      assert.deepEqual(Object.keys(f).sort(),
        ['ind','industry','name','pb','pe','role','style','symbol','thesis','url'])
      assert.ok(['主板','港股','科创板','创业板'].includes(board(f.symbol)))
    }
  }
})

test('unknown fields in any row block the entire edition, including other rankings and watch flags', () => {
  for (const field of ['raw','rank','pen','star','score','permission','verified','tracked','plan',
    'funds','events','timeline','watch','entry','alt','sourceCount','status','newsURL']) {
    assert.equal(read(changed({ [field]: false })), null)
    assert.equal(read({ ...edition, [field]: [] }), null)
  }
  for (const thesis of ['账户持仓记录待核对。','作者星球原分待核对。','/Users/test/private', ['test']]) {
    assert.equal(read(changed({ thesis })), null)
  }
})

test('bad links, duplicate symbols, rank gaps and mixed or future snapshots fail closed', () => {
  const host = 'static.cninfo.com.cn'
  for (const url of ['javascript:alert(1)', 'https://localhost/', 'https://127.0.0.1/',
    'https://' + host + '.example/abc', 'https://user@' + host + '/file',
    'https://' + host + '/file?token=a', 'https://' + host + '/file#key=a']) {
    assert.equal(read(changed({ url })), null)
  }
  for (const data of [null, {}, { ...edition, schema: 2 }, { ...edition, stocks: edition.stocks.slice(1) },
    { ...edition, date: '2026-02-30' }, { ...edition, date: '2099-01-01' },
    changed({ symbol: edition.stocks[1].symbol }), changed({ industry: edition.stocks[10].industry }),
    changed({ ind: 2 }), changed({ pe: 'NaN' }), changed({ pb: null }), changed({ role: '' })]) {
    assert.equal(read(data), null)
  }
  assert.equal(readPublicResearch(edition, '2020-01-01'), null)
})

test('sector, board, name, symbol, role and verification filters keep the original rank', () => {
  const items = edition.stocks.map(f => ({ ...f, permission: board(f.symbol) }))
  const group = items.slice(0,10)
  const main = filterResearch(items, { sector: group[0].industry, perm: '主板' })
  assert.ok(main.length > 0 && main.length < group.length)
  assert.deepEqual(main.map(f => f.ind), main.map(f => group.indexOf(f) + 1))
  for (const q of [main[0].symbol.toLowerCase(), main[0].name, main[0].role]) {
    assert.ok(filterResearch(items, { q: ' ' + q + ' ' }).includes(main[0]))
  }
  const pending = filterResearch(items, { pending: '1' })
  assert.ok(pending.length && pending.every(f => f.style === '兑现待验证'))
  assert.deepEqual(filterResearch(items, { pending: '1', style: '稳健型' }), [])
})

test('valuation sorting preserves independent ranks and places negative PE last', () => {
  const sample = [{ind:3,pe:'-5.00',pb:'1.00'}, {ind:1,pe:'15.00',pb:'2.00'}, {ind:2,pe:'8.00',pb:'3.00'}]
  const order = key => [...sample].sort((a,b) => comparePublicFirms(a,b,key)).map(f => f.ind)
  assert.deepEqual(order('rank'), [1,2,3])
  assert.deepEqual(order('pe'), [2,1,3])
  assert.deepEqual(order('pb'), [3,1,2])
})
