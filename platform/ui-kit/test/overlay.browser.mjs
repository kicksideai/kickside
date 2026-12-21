// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Verifies the keyboard and focus behaviour of KxOverlay in Chromium, in the
// document and in a shadow root: Escape and Tab reach the overlay after a click
// on plain text, the topmost overlay answers, focus returns to the opener.
import assert from 'node:assert/strict'
import { dirname, resolve } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const { build } = await import('vite')
const { default: vue } = await import('@vitejs/plugin-vue')

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), '../package')
const ENTRY = resolve(PKG, 'overlay-fixture.js')
const FIXTURE = `
import { createApp, h, reactive } from 'vue'
import KxOverlay from ${JSON.stringify(resolve(PKG, 'KxOverlay.vue'))}
import tokens from ${JSON.stringify(resolve(PKG, 'kx-tokens.css') + '?inline')}
import overlay from ${JSON.stringify(resolve(PKG, 'kx-overlay.css') + '?inline')}

window.mountFixture = ({ kind, dismissible = true, innerDismissible = true, shadow, empty = false }) => {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = shadow ? host.attachShadow({ mode: 'open' }) : host
  const style = document.createElement('style')
  style.textContent = tokens + overlay + ':focus-visible { outline: 3px solid red; }'
  const mount = document.createElement('div')
  root.append(style, mount)
  const state = window.state = reactive({ outer: false, inner: false })
  createApp({ render: () => h('main', [
    h('button', { id: 'opener', onClick: () => { state.outer = true } }, 'Open'),
    h(KxOverlay, { open: state.outer, kind, dismissible, onClose: () => { state.outer = false } }, () =>
      h('section', { class: kind === 'drawer' ? 'kx-drawer' : 'kx-modal' }, empty ? [h('p', { id: 'text' }, 'Only text')] : [
        h('button', { id: 'first', 'data-overlay-initial': '' }, 'First'),
        h('p', { id: 'text' }, 'Plain text to click'),
        h('button', { id: 'nested', onClick: () => { state.inner = true } }, 'Nested'),
        h('button', { id: 'last' }, 'Last'),
        h(KxOverlay, { open: state.inner, kind: 'dialog', dismissible: innerDismissible, onClose: () => { state.inner = false } }, () =>
          h('section', { class: 'kx-modal' }, [
            h('button', { id: 'inner-first', 'data-overlay-initial': '' }, 'Inner first'),
            h('p', { id: 'inner-text' }, 'Nested text to click'),
            h('button', { id: 'inner-middle' }, 'Inner middle'),
            h('button', { id: 'inner-last' }, 'Inner last'),
          ])),
      ])),
  ]) }).mount(mount)
}`

let browser
let script

before(async () => {
  const output = await build({
    configFile: false, logLevel: 'silent',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [vue(), {
      name: 'overlay-fixture',
      enforce: 'pre',
      resolveId: id => id === ENTRY ? id : undefined,
      load: id => id === ENTRY ? FIXTURE : undefined,
    }],
    build: { write: false, minify: false, lib: { entry: ENTRY, formats: ['iife'], name: 'fixture', fileName: 'fixture' } },
  })
  script = output[0].output[0].code
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })
})
after(() => browser?.close())

async function opened(options) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 700 } })
  await page.setContent('<!doctype html><body></body>')
  await page.addScriptTag({ content: script })
  await page.evaluate(value => window.mountFixture(value), options)
  await page.click('#opener')
  await page.waitForSelector('#text')
  await page.waitForTimeout(400)
  return page
}
const state = page => page.evaluate(() => ({ ...window.state }))
const focused = page => page.evaluate(() => {
  let active = document.activeElement
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
  return active?.id || active?.className || active?.tagName
})

for (const shadow of [false, true]) {
  for (const kind of ['dialog', 'drawer']) {
    describe(`${kind} in ${shadow ? 'a shadow root' : 'the document'}`, () => {
      test('takes the first focus and gives it back to the opener', async () => {
        const page = await opened({ kind, shadow })
        assert.equal(await focused(page), 'first')
        await page.keyboard.press('Escape')
        assert.deepEqual(await state(page), { outer: false, inner: false })
        await page.waitForTimeout(400)
        assert.equal(await focused(page), 'opener')
        await page.close()
      })

      test('closes on Escape after a click on plain text', async () => {
        const page = await opened({ kind, shadow })
        await page.click('#text')
        await page.keyboard.press('Escape')
        assert.equal((await state(page)).outer, false)
        await page.waitForTimeout(400)
        assert.equal(await focused(page), 'opener')
        await page.close()
      })

      test('keeps Tab inside after a click on plain text', async () => {
        const page = await opened({ kind, shadow })
        await page.click('#text')
        const seen = []
        for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); seen.push(await focused(page)) }
        assert.deepEqual(seen, ['first', 'nested', 'last', 'first'])
        await page.click('#text')
        await page.keyboard.press('Shift+Tab')
        assert.equal(await focused(page), 'last')
        await page.close()
      })

      test('stays open on Escape when it is not dismissible', async () => {
        const page = await opened({ kind, shadow, dismissible: false })
        await page.click('#text')
        await page.keyboard.press('Escape')
        assert.equal((await state(page)).outer, true)
        await page.close()
      })

      test('stays open on Escape under a nested overlay that is not dismissible', async () => {
        const page = await opened({ kind, shadow, innerDismissible: false })
        await page.click('#nested')
        await page.waitForSelector('#inner-text')
        await page.keyboard.press('Escape')
        assert.deepEqual(await state(page), { outer: true, inner: true })
        await page.close()
      })

      test('answers keys in the topmost overlay only', async () => {
        const page = await opened({ kind, shadow })
        await page.click('#nested')
        await page.waitForSelector('#inner-text')
        await page.waitForTimeout(400)
        assert.equal(await focused(page), 'inner-first')
        await page.keyboard.press('Tab')
        assert.equal(await focused(page), 'inner-middle')
        await page.click('#inner-text')
        await page.keyboard.press('Escape')
        assert.deepEqual(await state(page), { outer: true, inner: false })
        await page.waitForTimeout(400)
        assert.equal(await focused(page), 'nested')
        await page.keyboard.press('Escape')
        assert.equal((await state(page)).outer, false)
        await page.close()
      })

      test('closes on Escape when it holds text only', async () => {
        const page = await opened({ kind, shadow, empty: true })
        await page.keyboard.press('Escape')
        assert.equal((await state(page)).outer, false)
        await page.close()
      })

      test('lets text be selected and draws no focus ring around the mask', async () => {
        const page = await opened({ kind, shadow, empty: true })
        const mask = page.locator(kind === 'drawer' ? '.kx-drawer-mask' : '.kx-modal-mask')
        assert.equal(await mask.evaluate(el => getComputedStyle(el).outlineStyle), 'none')
        await page.dblclick('#text', { position: { x: 5, y: 8 } })
        assert.equal((await page.evaluate(() => getSelection().toString())).trim(), 'Only')
        assert.equal((await state(page)).outer, true)
        await page.close()
      })
    })
  }
}
