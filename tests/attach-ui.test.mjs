import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

test('regenerated reports use the deployed UI version and preserve their payload', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'attach-report-'))
  t.after(() => rmSync(cwd, {recursive: true, force: true}))
  mkdirSync(join(cwd, 'h'))
  const script = fileURLToPath(new URL('../scripts/attach-ui.mjs', import.meta.url))
  const deployed = readFileSync(new URL('../monitor/index.html', import.meta.url), 'utf8')
  const version = deployed.match(/assets-ui\/ui\.js\?v=([\w-]+)/)[1]
  const body = '</head><body><script>const sample="assets-ui/ui.js?v=unmodified"</script></body>'
  const inline = '<script>const old="assets-ui/ui.js?v=keep"</script>'
  const targets = ['index.html', 'h/index.html', 'mobile-holdings.html']
  for (const name of targets) {
    const oldHead = name === 'h/index.html'
      ? '<link rel="stylesheet" href="../assets-ui/ui.css?v=old"><script type="module" src="../assets-ui/ui.js?v=old"></script>'
      : ''
    writeFileSync(join(cwd,name), '<head>'+inline+oldHead+body)
  }
  const attach = () => execFileSync(process.execPath, [script], {cwd})
  const reports = () => targets.map(name=>readFileSync(join(cwd,name), 'utf8'))
  attach()
  const first = reports()
  for (const [i,html] of first.entries()) {
    assert.ok(html.endsWith(body))
    const prefix = i===1?'../':'./'
    assert.ok(html.startsWith('<head>'+inline))
    const head = html.split('</head>')[0].replace(inline,'')
    for (const ext of ['js','css']) {
      assert.ok(head.includes(prefix+'assets-ui/ui.'+ext+'?v='+version+'"'))
      assert.equal(head.split('assets-ui/ui.'+ext).length, 2)
    }
  }
  attach()
  assert.deepEqual(reports(), first)
})
