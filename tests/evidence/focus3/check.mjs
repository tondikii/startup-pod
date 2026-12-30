// Validate archived results without rerunning the browser.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
for (const name of ['preview','before','after']) {
  const result = JSON.parse(readFileSync(new URL(name+'.json', import.meta.url)))
  assert.equal(result.name, name)
  assert.equal(result.cases.length, 4)
  assert(result.elapsedMs > 0)
  for (const screen of ['Inbox','Archive']) {
    for (const width of [320,960]) {
      const row = result.cases.find(item => item.screen === screen && item.width === width)
      assert(row, name+' missing '+screen+' '+width)
      const expected = name !== 'before' || width !== 320
      assert.equal(row.ok, expected)
      assert.equal(row.right <= width, expected)
    }
  }
  console.log(name, result.elapsedMs, 'ms', result.cases.filter(row => row.ok).length, 'of 4 within bounds')
}
