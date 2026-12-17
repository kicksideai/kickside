// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The app menu in a real browser: one Chat entry, and collapsing and expanding
// the menu without moving icons or re-mounting the page. Runs against a real
// local instance built from this checkout (`make build MOD=app-main`, then for
// example platform/mcp/test/browser/instance.sh start): KICKSIDE_E2E_BASE
// (default http://localhost:18971), the administrator KICKSIDE_E2E_EMAIL and
// KICKSIDE_E2E_PASSWORD, and CHROME_EXECUTABLE for the browser.
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-core'

const BASE = process.env.KICKSIDE_E2E_BASE || 'http://localhost:18971'
const EMAIL = process.env.KICKSIDE_E2E_EMAIL || 'admin@e2e.test'
const PASSWORD = process.env.KICKSIDE_E2E_PASSWORD || 'Passw0rd-e2e-1'
const TOKEN_KEY = '@wippy_token_info'
const RAIL_EXPANDED = 224
const RAIL_COLLAPSED = 64

let browser
let token

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })
  const res = await fetch(`${BASE}/api/public/user/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  })
  token = (await res.json()).token
  assert.ok(token, 'administrator sign-in failed')
})
after(() => browser.close())

async function session({ width = 1440, height = 900, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, ...options })
  await context.addInitScript(([key, value]) => {
    if (!sessionStorage.getItem('__seeded')) {
      localStorage.setItem(key, JSON.stringify({ token: value }))
      sessionStorage.setItem('__seeded', '1')
    }
  }, [TOKEN_KEY, token])
  const page = await context.newPage()
  return { context, page }
}

// The shell runs in a frame of the host page.
async function shellFrame(page) {
  const deadline = Date.now() + 60_000
  while (Date.now() < deadline) {
    for (const frame of page.frames()) {
      if (await frame.locator("aside[aria-label='App sidebar'], header[aria-label='App navigation']").count().catch(() => 0)) return frame
    }
    await page.waitForTimeout(200)
  }
  throw new Error('the app shell did not load')
}

async function open(page, path) {
  await page.goto(BASE + path)
  const frame = await shellFrame(page)
  await frame.locator('aside .rail-row').first().waitFor({ state: 'attached' })
  return frame
}

const toggleOf = (frame) => frame.locator('aside .rail-toggle')
const railWidth = (frame) => frame.evaluate(() => document.querySelector('aside[aria-label="App sidebar"]').getBoundingClientRect().width)
const iconColumn = (frame) => frame.evaluate(() => [...document.querySelectorAll('aside .rail-nav .rail-icon, aside .rail-avatar, aside .rail-mark, aside .rail-toggle .rail-icon')]
  .map(element => Math.round(element.getBoundingClientRect().x * 100) / 100))

async function settle(frame, collapsed) {
  await frame.waitForFunction(([expected]) => document.querySelector('aside[aria-label="App sidebar"]').getBoundingClientRect().width === expected,
    [collapsed ? RAIL_COLLAPSED : RAIL_EXPANDED])
}

async function resetPreference(frame) {
  await frame.evaluate(() => Object.keys(localStorage).filter(key => key.startsWith('kickside.sidebar')).forEach(key => localStorage.removeItem(key)))
}

describe('Chat entry', () => {
  test('is one entry at the top, with no separate New chat or Sessions row', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/agents')
    const rows = await frame.locator('aside .rail-nav .rail-row').allTextContents()
    assert.equal(rows[0].trim(), 'Chat')
    assert.ok(!rows.some(label => /^\s*(New chat|Sessions)\s*$/.test(label)), `rows: ${rows}`)
    await context.close()
  })

  test('the "+" starts a conversation from another page, and so does Ctrl+Shift+O', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/agents')
    await frame.locator('aside .rail-nav button[aria-label="New chat"]').click()
    await page.waitForURL(url => url.pathname === '/sessions')
    await frame.locator('aside .rail-nav .rail-row', { hasText: 'Agents' }).click()
    await page.waitForURL(url => url.pathname === '/agents')
    await page.keyboard.press('Control+Shift+O')
    await page.waitForURL(url => url.pathname === '/sessions')
    await context.close()
  })

  test('Chat returns to the conversation that was open', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/sessions/e2e-conversation')
    await frame.locator('aside .rail-nav .rail-row', { hasText: 'Agents' }).click()
    await page.waitForURL(url => url.pathname === '/agents')
    await frame.locator('aside .rail-nav .rail-row', { hasText: 'Chat' }).click()
    await page.waitForURL(url => url.pathname === '/sessions/e2e-conversation')
    await context.close()
  })

  test('has the "+" in the tooltip of the collapsed menu, shown at once and reachable by keyboard', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/agents')
    await resetPreference(frame)
    await toggleOf(frame).click()
    await settle(frame, true)
    const plus = frame.locator('aside .rail-nav button[aria-label="New chat"]')
    await frame.locator('aside .rail-nav .rail-row').first().hover()
    await plus.waitFor({ state: 'visible' })
    const shown = await plus.evaluate(element => getComputedStyle(element.closest('.rail-peek')).opacity)
    assert.equal(shown, '1')
    await frame.locator('aside .rail-nav .rail-row').nth(1).hover()
    await page.mouse.move(700, 400)
    await frame.locator('aside .rail-nav .rail-row').first().focus()
    await page.keyboard.press('Tab')
    assert.equal(await frame.evaluate(() => document.activeElement?.getAttribute('aria-label')), 'New chat')
    await context.close()
  })
})

describe('Chats list', () => {
  const centre = async (locator) => { const box = await locator.boundingBox(); return box.y + box.height / 2 }

  test('is titled Chats and starts a chat with the same small "+" as the menu, each centred in its row', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/sessions')
    assert.equal((await frame.locator('.kx-side-title').textContent()).trim(), 'Chats')
    assert.equal(await frame.locator('.kx-side-head').getByText('New chat', { exact: true }).count(), 0, 'no labelled New chat button')
    const listPlus = frame.locator('.kx-side-head .kx-side-new')
    assert.match(await listPlus.getAttribute('title'), /^New chat \((Ctrl\+|\u2318)Shift\+O\)$/)
    const menuPlus = frame.locator('aside .rail-nav button[aria-label="New chat"]')
    const [listBox, menuBox] = [await listPlus.boundingBox(), await menuPlus.boundingBox()]
    assert.ok(Math.abs(listBox.width - menuBox.width) <= 0.5 && Math.abs(listBox.height - menuBox.height) <= 0.5, 'both are one size')
    assert.ok(Math.abs(await centre(listPlus) - await centre(frame.locator('.kx-side-head'))) <= 0.5, 'centred in the list header')
    assert.ok(Math.abs(await centre(menuPlus) - await centre(frame.locator('aside .rail-nav .rail-row').first())) <= 0.5, 'centred in the Chat row')
    await listPlus.click()
    await page.waitForURL(url => url.pathname === '/sessions')
    await context.close()
  })
})

describe('collapsing and expanding the menu', () => {
  test('icons, the logo, the avatar and the toggle keep their position, and focus stays on the toggle', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/agents')
    await resetPreference(frame)
    await page.reload()
    const again = await shellFrame(page)
    await settle(again, false)
    const before = await iconColumn(again)
    const toggleBefore = await toggleOf(again).boundingBox()
    assert.equal(await toggleOf(again).getAttribute('aria-expanded'), 'true')
    await toggleOf(again).click()
    await settle(again, true)
    const collapsed = await iconColumn(again)
    const toggleAfter = await toggleOf(again).boundingBox()
    assert.equal(collapsed.length, before.length)
    collapsed.forEach((x, index) => assert.ok(Math.abs(x - before[index]) <= 0.5, `item ${index} moved from ${before[index]} to ${x}`))
    assert.ok(Math.abs(toggleBefore.x - toggleAfter.x) <= 0.5 && Math.abs(toggleBefore.y - toggleAfter.y) <= 0.5)
    assert.equal(await toggleOf(again).getAttribute('aria-expanded'), 'false')
    assert.equal(await again.evaluate(() => document.activeElement?.classList.contains('rail-toggle')), true)
    await toggleOf(again).click()
    await settle(again, false)
    assert.deepEqual(await iconColumn(again), before)
    await context.close()
  })

  test('the width changes in under 200 ms and the content follows the edge of the menu', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/sessions')
    await resetPreference(frame)
    const sample = () => frame.evaluate(() => new Promise((resolve) => {
      const aside = document.querySelector('aside[aria-label="App sidebar"]')
      const content = document.querySelector('.sessions-panel') || document.querySelector('.managed-surface')
      const frames = []
      const start = performance.now()
      document.querySelector('aside .rail-toggle').click()
      const tick = () => {
        frames.push({ t: performance.now() - start, nav: aside.getBoundingClientRect().width, x: content.getBoundingClientRect().x })
        if (performance.now() - start < 700) requestAnimationFrame(tick)
        else resolve(frames)
      }
      requestAnimationFrame(tick)
    }))
    for (const [from, to] of [[RAIL_EXPANDED, RAIL_COLLAPSED], [RAIL_COLLAPSED, RAIL_EXPANDED]]) {
      const frames = await sample()
      assert.equal(frames.at(-1).nav, to)
      const moving = frames.filter(f => f.nav !== from && f.nav !== to)
      const first = frames.find(f => f.nav !== from)
      const last = frames.find(f => f.nav === to)
      assert.ok(moving.length >= 2, 'the width changes in steps')
      assert.ok(last.t - first.t < 200, `the change took ${Math.round(last.t - first.t)} ms`)
      for (const f of frames) assert.ok(Math.abs(f.x - f.nav) <= 1.5, `content edge ${f.x} away from the menu edge ${f.nav}`)
    }
    await context.close()
  })

  test('the width changes at once with reduced motion', async () => {
    const { context, page } = await session({ reducedMotion: 'reduce' })
    const frame = await open(page, '/sessions')
    await resetPreference(frame)
    const widths = await frame.evaluate(() => new Promise((resolve) => {
      const aside = document.querySelector('aside[aria-label="App sidebar"]')
      const seen = new Set()
      document.querySelector('aside .rail-toggle').click()
      const start = performance.now()
      const tick = () => {
        seen.add(aside.getBoundingClientRect().width)
        if (performance.now() - start < 500) requestAnimationFrame(tick)
        else resolve([...seen])
      }
      requestAnimationFrame(tick)
    }))
    assert.deepEqual(widths.filter(width => width !== RAIL_COLLAPSED && width !== RAIL_EXPANDED), [])
    await context.close()
  })

  test('the page keeps its elements, typed text and scroll position', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/sessions')
    await resetPreference(frame)
    await frame.locator('.kx-chat-start-picker:not([disabled])').waitFor()
    const composer = frame.locator('textarea:visible').first()
    await composer.fill('typed but not sent')
    await frame.evaluate(() => {
      const scroller = [...document.querySelectorAll('.sessions-panel *')].find(el => el.scrollHeight > el.clientHeight + 40 && getComputedStyle(el).overflowY !== 'visible')
      window.__scroller = scroller || null
      if (scroller) scroller.scrollTop = 80
      window.__marks = [document.querySelector('.chat-panel'), document.querySelector('.sessions-panel'), document.querySelector('wippy-chat')]
    })
    const composerNode = await composer.elementHandle()
    const scrollBefore = await frame.evaluate(() => window.__scroller?.scrollTop ?? null)
    await toggleOf(frame).click()
    await settle(frame, true)
    await toggleOf(frame).click()
    await settle(frame, false)
    assert.deepEqual(await frame.evaluate(() => window.__marks.map(element => !!element && element.isConnected && document.contains(element))), [true, true, true])
    assert.equal(await composerNode.evaluate(element => element.isConnected), true)
    assert.equal(await composer.inputValue(), 'typed but not sent')
    assert.equal(await frame.evaluate(() => window.__scroller?.scrollTop ?? null), scrollBefore)
    await context.close()
  })

  test('a page that was scrolled stays where it is', async () => {
    const { context, page } = await session({ height: 600 })
    const frame = await open(page, '/system')
    await resetPreference(frame)
    const handle = await frame.waitForFunction(() => {
      const walk = (root) => {
        for (const element of root.querySelectorAll('*')) {
          if (element.scrollHeight > element.clientHeight + 400 && ['auto', 'scroll'].includes(getComputedStyle(element).overflowY)) return element
          if (element.shadowRoot) { const found = walk(element.shadowRoot); if (found) return found }
        }
        return null
      }
      return walk(document)
    })
    const scroller = handle.asElement()
    await scroller.evaluate(element => { element.scrollTop = 300 })
    assert.equal(await scroller.evaluate(element => element.scrollTop), 300)
    await toggleOf(frame).click()
    await settle(frame, true)
    assert.equal(await scroller.evaluate(element => element.isConnected && element.scrollTop), 300)
    await toggleOf(frame).click()
    await settle(frame, false)
    assert.equal(await scroller.evaluate(element => element.isConnected && element.scrollTop), 300)
    await context.close()
  })

  test('the first paint after a reload is already in the saved state', async () => {
    for (const collapsed of [true, false]) {
      const { context, page } = await session()
      await context.addInitScript(() => {
        if (window.parent === window) return
        window.__railWidths = []
        const tick = () => {
          const aside = document.querySelector('aside[aria-label="App sidebar"]')
          if (aside) window.__railWidths.push(aside.getBoundingClientRect().width)
          if (window.__railWidths.length < 300) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
      const frame = await open(page, '/agents')
      await resetPreference(frame)
      await page.reload()
      let shell = await shellFrame(page)
      await settle(shell, false)
      if (collapsed) { await toggleOf(shell).click(); await settle(shell, true) }
      await page.reload()
      shell = await shellFrame(page)
      await page.waitForTimeout(600)
      const widths = await shell.evaluate(() => window.__railWidths)
      assert.ok(widths.length > 0)
      assert.deepEqual([...new Set(widths)], [collapsed ? RAIL_COLLAPSED : RAIL_EXPANDED])
      await context.close()
    }
  })

  test('Ctrl+B toggles the menu', async () => {
    const { context, page } = await session()
    const frame = await open(page, '/agents')
    await resetPreference(frame)
    await page.reload()
    const shell = await shellFrame(page)
    await settle(shell, false)
    await shell.locator('main, body').first().click({ position: { x: 5, y: 5 } }).catch(() => {})
    await page.keyboard.press('Control+B')
    await settle(shell, true)
    await page.keyboard.press('Control+B')
    await settle(shell, false)
    await context.close()
  })

  test('has no toggle in the drawer of a narrow screen, and the drawer shows its labels', async () => {
    const { context, page } = await session({ width: 390, height: 844 })
    const frame = await open(page, '/agents')
    await frame.getByRole('button', { name: 'Open navigation' }).click()
    await frame.locator('aside .rail-label').first().waitFor({ state: 'visible' })
    assert.equal(await toggleOf(frame).count(), 0)
    const opacity = await frame.locator('aside .rail-label').first().evaluate(element => getComputedStyle(element).opacity)
    assert.equal(opacity, '1')
    await context.close()
  })
})

describe('layout of the menu', () => {
  for (const scheme of ['light', 'dark']) {
    test(`rows have one height, one line and aligned icons in the ${scheme} theme`, async () => {
      const { context, page } = await session({ colorScheme: scheme })
      const frame = await open(page, '/agents')
      const rows = await frame.evaluate(() => [...document.querySelectorAll('aside .rail-nav .rail-row')].map((row) => {
        const box = row.getBoundingClientRect()
        const label = row.querySelector('.rail-label')
        const icon = row.querySelector('.rail-icon').getBoundingClientRect()
        return { height: box.height, left: box.left, iconX: icon.x, lineHeight: parseFloat(getComputedStyle(label).lineHeight) || 0, labelHeight: label.getBoundingClientRect().height, wraps: getComputedStyle(label).whiteSpace !== 'nowrap' }
      }))
      assert.ok(rows.length > 3)
      assert.equal(new Set(rows.map(row => row.height)).size, 1)
      assert.equal(new Set(rows.map(row => row.iconX)).size, 1)
      assert.equal(new Set(rows.map(row => row.left)).size, 1)
      assert.ok(rows.every(row => !row.wraps && row.labelHeight <= row.height))
      await context.close()
    })
  }
})
