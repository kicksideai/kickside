// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Verifies the keyboard and focus behaviour of KxContextMenu in Chromium, in
// the document and in a shadow root: focus arrives after placement, Arrow/Home/
// End/Tab skip disabled items, ArrowUp from the panel reaches the last item,
// Escape closes after padding/disabled clicks or with all items disabled, and
// picking an item preserves programmatic focus transfer while restoring opener
// for no-op actions, Escape, and outside clicks.
import assert from 'node:assert/strict'
import { dirname, resolve } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const { build } = await import('vite')
const { default: vue } = await import('@vitejs/plugin-vue')

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), '../package')
const ENTRY = resolve(PKG, 'context-menu-fixture.js')
const FIXTURE = `
import { createApp, h, reactive } from 'vue'
import KxContextMenu from ${JSON.stringify(resolve(PKG, 'KxContextMenu.vue'))}
import KxOverlay from ${JSON.stringify(resolve(PKG, 'KxOverlay.vue'))}
import tokens from ${JSON.stringify(resolve(PKG, 'kx-tokens.css') + '?inline')}
import controls from ${JSON.stringify(resolve(PKG, 'kx-controls.css') + '?inline')}
import overlay from ${JSON.stringify(resolve(PKG, 'kx-overlay.css') + '?inline')}

window.mountFixture = ({ shadow, mode = 'standard' }) => {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const root = shadow ? host.attachShadow({ mode: 'open' }) : host
  const style = document.createElement('style')
  style.textContent = tokens + controls + overlay + ':focus-visible { outline: 3px solid red; } main { padding: 40px; display: flex; gap: 12px; } .kx-ctx { padding: 12px; }'
  const mount = document.createElement('div')
  root.append(style, mount)
  const state = window.state = reactive({ open: false, dialogOpen: mode === 'nested', picked: [] })
  const itemsFor = () => {
    if (mode === 'all-disabled') {
      return [
        { label: 'Locked A', action: () => { state.picked.push('locked-a') }, disabled: true },
        { label: 'Locked B', action: () => { state.picked.push('locked-b') }, disabled: true },
      ]
    }
    if (mode === 'one') {
      return [{ label: 'Only', action: () => { state.picked.push('only') } }]
    }
    if (mode === 'two') {
      return [
        { label: 'First', action: () => { state.picked.push('first') } },
        { label: 'Second', action: () => { state.picked.push('second') } },
      ]
    }
    return [
      { label: 'Refresh', action: () => { state.picked.push('refresh') } },
      { label: 'Locked', action: () => { state.picked.push('locked') }, disabled: true },
      {
        label: 'Rename',
        action: () => {
          state.picked.push('rename')
          root.querySelector('#rename-input')?.focus()
        },
      },
      { label: 'Delete', action: () => { state.picked.push('delete') }, danger: true },
    ]
  }
  const menuBody = () => [
    h('button', { id: 'opener', 'data-overlay-initial': '', onClick: () => { state.open = true } }, 'Open'),
    h('input', { id: 'rename-input', type: 'text', 'aria-label': 'Rename target' }),
    state.open
      ? h(KxContextMenu, { x: 120, y: 120, items: itemsFor(), onClose: () => { state.open = false } })
      : null,
  ]
  createApp({ render: () => mode === 'nested'
    ? h(KxOverlay, { open: state.dialogOpen, kind: 'dialog', onClose: () => { state.dialogOpen = false } }, () =>
      h('section', { class: 'kx-modal' }, menuBody()))
    : h('main', menuBody()),
  }).mount(mount)
  window.fixtureRoot = root
}`

let browser
let script

before(async () => {
  const output = await build({
    configFile: false, logLevel: 'silent',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [vue(), {
      name: 'context-menu-fixture',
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
  await page.waitForSelector('[role="menu"]')
  await page.waitForFunction(() => {
    const root = window.fixtureRoot
    const menu = root.querySelector('[role="menu"]')
    return menu && getComputedStyle(menu).visibility === 'visible'
  })
  // Allow the post-placement nextTick focus to settle.
  await page.waitForTimeout(50)
  return page
}

const state = page => page.evaluate(() => ({ open: window.state.open, dialogOpen: window.state.dialogOpen, picked: [...window.state.picked] }))
const focused = page => page.evaluate(() => {
  let active = document.activeElement
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
  return {
    id: active?.id || '',
    role: active?.getAttribute?.('role') || '',
    text: active?.textContent?.trim() || '',
    tag: active?.tagName || '',
  }
})

for (const shadow of [false, true]) {
  describe(`context menu in ${shadow ? 'a shadow root' : 'the document'}`, () => {
    test('takes first focus, moves with keys skipping disabled items, and returns focus on Escape', async () => {
      const page = await opened({ shadow })
      assert.equal((await focused(page)).text, 'Refresh')
      await page.keyboard.press('ArrowDown')
      assert.equal((await focused(page)).text, 'Rename')
      await page.keyboard.press('End')
      assert.equal((await focused(page)).text, 'Delete')
      await page.keyboard.press('ArrowDown')
      assert.equal((await focused(page)).text, 'Refresh')
      await page.keyboard.press('ArrowUp')
      assert.equal((await focused(page)).text, 'Delete')
      await page.keyboard.press('Home')
      assert.equal((await focused(page)).text, 'Refresh')
      await page.keyboard.press('Tab')
      assert.equal((await focused(page)).text, 'Rename')
      await page.keyboard.press('Shift+Tab')
      assert.equal((await focused(page)).text, 'Refresh')
      await page.keyboard.press('Escape')
      assert.equal((await state(page)).open, false)
      assert.equal((await focused(page)).id, 'opener')
      await page.close()
    })

    test('preserves focus moved by item.action() and restores opener on no-op actions', async () => {
      const page = await opened({ shadow })
      await page.getByRole('menuitem', { name: 'Rename' }).click()
      assert.deepEqual(await state(page), { open: false, dialogOpen: false, picked: ['rename'] })
      assert.equal((await focused(page)).id, 'rename-input')

      await page.click('#opener')
      await page.waitForSelector('[role="menu"]')
      await page.waitForTimeout(50)
      await page.getByRole('menuitem', { name: 'Refresh' }).click()
      assert.deepEqual(await state(page), { open: false, dialogOpen: false, picked: ['rename', 'refresh'] })
      assert.equal((await focused(page)).id, 'opener')
      await page.close()
    })

    test('closes on Escape after clicking padding, after clicking a disabled item, and when all items are disabled', async () => {
      const page = await opened({ shadow })
      const panel = page.locator('[role="menu"]')
      await panel.click({ position: { x: 2, y: 2 } })
      assert.equal((await panel.evaluate(el => getComputedStyle(el).outlineStyle)), 'none')
      await page.keyboard.press('Escape')
      assert.equal((await state(page)).open, false)
      assert.equal((await focused(page)).id, 'opener')

      await page.click('#opener')
      await page.waitForSelector('[role="menu"]')
      await page.waitForTimeout(50)
      const disabledBox = await page.getByRole('menuitem', { name: 'Locked' }).boundingBox()
      assert.ok(disabledBox)
      await page.mouse.click(disabledBox.x + disabledBox.width / 2, disabledBox.y + disabledBox.height / 2)
      assert.equal((await state(page)).open, true)
      await page.keyboard.press('Escape')
      assert.equal((await state(page)).open, false)
      assert.equal((await focused(page)).id, 'opener')
      await page.close()

      const emptyPage = await opened({ shadow, mode: 'all-disabled' })
      assert.equal((await focused(emptyPage)).role, 'menu')
      assert.equal(await emptyPage.locator('[role="menu"]').evaluate(el => getComputedStyle(el).outlineStyle), 'none')
      await emptyPage.keyboard.press('Escape')
      assert.equal((await state(emptyPage)).open, false)
      assert.equal((await focused(emptyPage)).id, 'opener')
      await emptyPage.close()
    })

    test('moves to the last enabled item on ArrowUp from panel in 1-item and 2-item menus', async () => {
      for (const [mode, expectedLast, expectedFirst] of [['one', 'Only', 'Only'], ['two', 'Second', 'First']]) {
        const page = await opened({ shadow, mode })
        await page.locator('[role="menu"]').click({ position: { x: 2, y: 2 } })
        assert.equal((await focused(page)).role, 'menu')
        await page.keyboard.press('ArrowUp')
        assert.equal((await focused(page)).text, expectedLast)
        await page.locator('[role="menu"]').click({ position: { x: 2, y: 2 } })
        await page.keyboard.press('ArrowDown')
        assert.equal((await focused(page)).text, expectedFirst)
        await page.close()
      }
    })

    test('closes on outside click and returns focus to opener', async () => {
      const page = await opened({ shadow })
      await page.mouse.click(5, 5)
      assert.equal((await state(page)).open, false)
      assert.equal((await focused(page)).id, 'opener')
      await page.close()
    })

    test('closes only the context menu on Escape when nested inside a KxOverlay dialog', async () => {
      const page = await opened({ shadow, mode: 'nested' })
      await page.keyboard.press('Escape')
      assert.deepEqual(await state(page), { open: false, dialogOpen: true, picked: [] })
      assert.equal((await focused(page)).id, 'opener')
      await page.keyboard.press('Escape')
      assert.equal((await state(page)).dialogOpen, false)
      await page.close()
    })
  })
}
