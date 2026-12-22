// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The slide viewer on real .pptx bytes, in a real browser: the converter reads its XML with the browser's own parser.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { startViewers } from './viewer-page.mjs'

let viewers
before(async () => { viewers = await startViewers() })
after(async () => { await viewers?.close() })

const open = page => page.evaluate(async () => {
  const { buildDeck } = await import('/src/pptx/deck.fixture.ts')
  const { mountViewer } = await import('/test/viewer-page.ts')
  const stage = await mountViewer(URL.createObjectURL(new Blob([buildDeck()])))
  return {
    names: [...new Set([...stage.querySelectorAll('*')].map(element => element.localName))].sort(),
    text: stage.textContent,
    bars: [...stage.querySelectorAll('rect')].map(bar => bar.getBoundingClientRect().height > 0),
  }
})

test('a deck shows its text, list, table, chart, arrow and picture', async () => {
  const page = await viewers.page()
  const slide = await open(page)
  for (const text of ['Quarterly plan', 'First step', 'Second step', 'Region', 'North', '42', 'Sales', 'Q1', 'Q2']) assert.ok(slide.text.includes(text), text)
  assert.deepEqual(slide.names, ['col', 'colgroup', 'defs', 'div', 'img', 'li', 'line', 'marker', 'ol', 'polygon', 'polyline', 'rect', 'svg', 'table', 'tbody', 'td', 'text', 'tr', 'ul'])
  assert.deepEqual(slide.bars, [true, true, true])
})

test('a deck keeps every element, attribute and style the converter writes', async () => {
  const page = await viewers.page()
  const [shown, converted] = await page.evaluate(async () => {
    const { buildDeck } = await import('/src/pptx/deck.fixture.ts')
    const { mountViewer, convert, describe } = await import('/test/viewer-page.ts')
    const deck = buildDeck()
    const stage = await mountViewer(URL.createObjectURL(new Blob([deck])))
    return [describe(stage), describe((await convert(deck))[0])]
  })
  assert.ok(converted.length > 40, `${converted.length} elements`)
  assert.deepEqual(shown, converted)
})
