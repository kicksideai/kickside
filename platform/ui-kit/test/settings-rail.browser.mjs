// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Verifies SettingsRail scrolling behavior on phones (390 x 700) in Chromium:
// one container scrolls, every rail entry and pane bottom can be reached,
// arbitrary parents are untouched, and unrelated siblings keep their layout.
// Set SETTINGS_RAIL_SCREENSHOTS to a directory to save light and dark captures.
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { after, before, describe, test } from 'node:test'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')

const HERE = dirname(fileURLToPath(import.meta.url))
const PKG = resolve(HERE, '../package')
const TOKENS_CSS = readFileSync(resolve(PKG, 'kx-tokens.css'), 'utf8')
const SHELL_CSS = readFileSync(resolve(PKG, 'kx-shell.css'), 'utf8')
const RAIL_CSS = readFileSync(resolve(PKG, 'kx-settings-rail.css'), 'utf8')
const SCREENSHOTS = process.env.SETTINGS_RAIL_SCREENSHOTS || ''

const THEME_CSS = `
  :root {
    --p-content-background: #ffffff;
    --p-content-border-color: #e2e8f0;
    --p-content-border-radius: 6px;
    --p-text-color: #0f172a;
    --p-text-muted-color: #475569;
    --p-primary-color: #2563eb;
    --p-danger-500: #ef4444;
    --p-warn-500: #f59e0b;
    --p-success-500: #22c55e;
    --p-info-500: #0ea5e9;
    --p-help-500: #8b5cf6;
    --p-focus-ring-width: 2px;
    --p-focus-ring-style: solid;
    --p-focus-ring-color: #2563eb;
  }
  :root.w-theme-dark {
    --p-content-background: #0f172a;
    --p-content-border-color: #334155;
    --p-text-color: #f8fafc;
    --p-text-muted-color: #94a3b8;
    --p-primary-color: #60a5fa;
  }
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; font-family: Inter, system-ui, sans-serif; background: var(--p-content-background); color: var(--p-text-color); }
  .app-frame { height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
  .demo-shell { flex: 1; min-height: 0; display: flex; flex-direction: column; }
  .demo-pane { flex: 1; min-width: 0; overflow-y: auto; overflow-x: hidden; padding: 16px; }
  .demo-card { border: 1px solid var(--p-content-border-color); border-radius: 10px; padding: 14px; margin-bottom: 12px; }
  .demo-card h2 { margin: 0 0 6px; font-size: 14px; }
  .demo-card p { margin: 0; font-size: 12.5px; color: var(--p-text-muted-color); }
  .arbitrary-parent { display: flex; height: 500px; overflow: hidden; }
  .unrelated-sibling { height: 120px; overflow-y: auto; border-top: 1px solid var(--p-content-border-color); padding: 8px; flex: none; }
`

function railMarkup(count, framed) {
  const groups = [
    { heading: 'General', start: 1, end: 8 },
    { heading: 'Runtime', start: 9, end: 18 },
    { heading: 'Access', start: 19, end: count },
  ]
  const sections = groups.map(group => {
    const items = []
    for (let i = group.start; i <= group.end; i++) {
      const current = i === 1 ? ' aria-current="true"' : ''
      items.push(`<button type="button" class="kx-settings-rail-item"${current}><span class="kx-settings-rail-label">Section ${i}</span></button>`)
    }
    return `<div class="kx-settings-rail-section"><div class="kx-settings-rail-group">${group.heading}</div>${items.join('')}</div>`
  }).join('')
  const nav = `<nav class="kx-settings-rail${framed ? ' kx-settings-rail-framed' : ''}" aria-label="Settings sections">${sections}</nav>`
  if (framed) {
    return `<aside class="kx-rail kx-settings-list-rail"><div class="kx-railhead"><span class="kx-railhead-title">Settings</span></div><div class="kx-rail-body">${nav}</div></aside>`
  }
  return `<div class="kx-settings-rail-standalone">${nav}</div>`
}

function cardsMarkup(count) {
  const cards = []
  for (let i = 1; i <= count; i++) {
    cards.push(`<article class="demo-card" data-card="${i}"><h2>Setting group ${i}</h2><p>Configuration values and status details for section ${i}.</p></article>`)
  }
  return cards.join('')
}

function buildHtml(body, scheme = 'light') {
  const cls = scheme === 'dark' ? 'w-theme-dark' : 'w-theme-light'
  return `<!doctype html><html class="${cls}"><head><meta charset="utf-8"><style>${THEME_CSS}\n${TOKENS_CSS}\n${SHELL_CSS}\n${RAIL_CSS}</style></head><body>${body}</body></html>`
}

function scrollableSelectors(page) {
  return page.evaluate(() => {
    const found = []
    for (const element of document.querySelectorAll('.app-frame *')) {
      const style = getComputedStyle(element)
      const scrollsY = style.overflowY === 'auto' || style.overflowY === 'scroll'
      if (scrollsY && element.scrollHeight > element.clientHeight + 1) {
        found.push(element.className || element.tagName.toLowerCase())
      }
    }
    return found
  })
}

let browser

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })
  if (SCREENSHOTS) mkdirSync(SCREENSHOTS, { recursive: true })
})
after(() => browser.close())

describe('SettingsRail single scroll on phone (390x700)', () => {
  test('standalone rail inside .kx-settings-shell scrolls once and reaches every entry and pane bottom', async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
    const page = await context.newPage()
    const body = `<div class="app-frame"><div class="demo-shell kx-settings-shell">${railMarkup(26, false)}<section class="demo-pane kx-settings-pane">${cardsMarkup(10)}</section></div></div>`
    await page.setContent(buildHtml(body, 'light'))

    const scrollers = await scrollableSelectors(page)
    assert.equal(scrollers.length, 1, `expected 1 scroller, got ${JSON.stringify(scrollers)}`)
    assert.match(scrollers[0], /kx-settings-shell/)

    const entries = page.locator('.kx-settings-rail-item')
    const count = await entries.count()
    assert.equal(count, 26)
    for (let i = 0; i < count; i++) {
      await entries.nth(i).scrollIntoViewIfNeeded()
      const box = await entries.nth(i).boundingBox()
      assert.ok(box && box.y >= -1 && box.y + box.height <= 701, `entry ${i + 1} unreachable: ${JSON.stringify(box)}`)
    }

    const lastCard = page.locator('[data-card="10"]')
    await lastCard.scrollIntoViewIfNeeded()
    const cardBox = await lastCard.boundingBox()
    assert.ok(cardBox && cardBox.y >= -1 && cardBox.y + cardBox.height <= 701, `last card unreachable: ${JSON.stringify(cardBox)}`)

    await context.close()
  })

  test('framed rail inside .kx-shell.kx-settings-shell scrolls once and reaches every entry and pane bottom', async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
    const page = await context.newPage()
    const body = `<div class="app-frame"><main class="kx-shell kx-settings-shell">${railMarkup(26, true)}<div class="kx-main"><div class="kx-main-scroll">${cardsMarkup(10)}</div></div></main></div>`
    await page.setContent(buildHtml(body, 'light'))

    const scrollers = await scrollableSelectors(page)
    assert.equal(scrollers.length, 1, `expected 1 scroller, got ${JSON.stringify(scrollers)}`)
    assert.match(scrollers[0], /kx-settings-shell/)

    const entries = page.locator('.kx-settings-rail-item')
    const count = await entries.count()
    assert.equal(count, 26)
    for (let i = 0; i < count; i++) {
      await entries.nth(i).scrollIntoViewIfNeeded()
      const box = await entries.nth(i).boundingBox()
      assert.ok(box && box.y >= -1 && box.y + box.height <= 701, `entry ${i + 1} unreachable: ${JSON.stringify(box)}`)
    }

    const lastCard = page.locator('[data-card="10"]')
    await lastCard.scrollIntoViewIfNeeded()
    const cardBox = await lastCard.boundingBox()
    assert.ok(cardBox && cardBox.y >= -1 && cardBox.y + cardBox.height <= 701, `last card unreachable: ${JSON.stringify(cardBox)}`)

    await context.close()
  })

  test('does not hijack an arbitrary parent without .kx-settings-shell', async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
    const page = await context.newPage()
    const body = `<div class="arbitrary-parent">${railMarkup(10, false)}<div class="demo-pane">${cardsMarkup(4)}</div></div>`
    await page.setContent(buildHtml(body, 'light'))

    const computed = await page.locator('.arbitrary-parent').evaluate(el => {
      const style = getComputedStyle(el)
      return { display: style.display, overflowY: style.overflowY }
    })
    assert.equal(computed.display, 'flex')
    assert.equal(computed.overflowY, 'hidden')
    await context.close()
  })

  test('leaves unrelated siblings inside .kx-settings-shell untouched', async () => {
    const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
    const page = await context.newPage()
    const body = `<div class="app-frame"><div class="demo-shell kx-settings-shell">${railMarkup(12, false)}<section class="demo-pane kx-settings-pane">${cardsMarkup(4)}</section><aside class="unrelated-sibling">${cardsMarkup(3)}</aside></div></div>`
    await page.setContent(buildHtml(body, 'light'))

    const sibling = await page.locator('.unrelated-sibling').evaluate(el => {
      const style = getComputedStyle(el)
      return { height: style.height, overflowY: style.overflowY }
    })
    assert.equal(sibling.height, '120px')
    assert.equal(sibling.overflowY, 'auto')
    await context.close()
  })

  for (const framed of [false, true]) {
    test(`renders a 4-item Application section in a 2x2 grid with zero alone-on-row at 390px (${framed ? 'framed' : 'standalone'})`, async () => {
      const context = await browser.newContext({ viewport: { width: 390, height: 700 } })
      const page = await context.newPage()
      const labels = ['About', 'Core retention', 'Background jobs', 'Automations']
      const items = labels.map((label, index) => {
        const current = index === 0 ? ' aria-current="true"' : ''
        return `<button type="button" class="kx-settings-rail-item"${current}><span class="kx-settings-rail-label">${label}</span></button>`
      }).join('')
      const section = `<div class="kx-settings-rail-section" data-section="application"><div class="kx-settings-rail-group">Application</div>${items}</div>`
      const nav = `<nav class="kx-settings-rail${framed ? ' kx-settings-rail-framed' : ''}" aria-label="Settings sections">${section}</nav>`
      const rail = framed
        ? `<aside class="kx-rail kx-settings-list-rail"><div class="kx-railhead"><span class="kx-railhead-title">Settings</span></div><div class="kx-rail-body">${nav}</div></aside>`
        : `<div class="kx-settings-rail-standalone">${nav}</div>`
      const body = framed
        ? `<div class="app-frame"><main class="kx-shell kx-settings-shell">${rail}<div class="kx-main"><div class="kx-main-scroll">${cardsMarkup(4)}</div></div></main></div>`
        : `<div class="app-frame"><div class="demo-shell kx-settings-shell">${rail}<section class="demo-pane kx-settings-pane">${cardsMarkup(4)}</section></div></div>`
      await page.setContent(buildHtml(body, 'light'))

      const layout = await page.evaluate(() => {
        const sec = document.querySelector('[data-section="application"]')
        const group = sec.querySelector('.kx-settings-rail-group')
        const buttons = [...sec.querySelectorAll('.kx-settings-rail-item')]
        const secStyle = getComputedStyle(sec)
        const secBox = sec.getBoundingClientRect()
        const groupBox = group.getBoundingClientRect()
        const boxes = buttons.map(button => {
          const rect = button.getBoundingClientRect()
          return {
            label: button.textContent.trim(),
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
          }
        })
        return {
          display: secStyle.display,
          overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          secWidth: secBox.width,
          groupWidth: groupBox.width,
          groupBottom: groupBox.bottom,
          boxes,
        }
      })

      assert.equal(layout.display, 'grid')
      assert.equal(layout.overflowX, false)
      assert.equal(layout.boxes.length, 4)
      assert.ok(layout.secWidth > 300, `section should span the rail width, got ${layout.secWidth}`)

      // Group heading sits above the 2x2 item rows.
      for (const box of layout.boxes) {
        assert.ok(box.y >= layout.groupBottom - 1, `${box.label} overlaps heading`)
        assert.ok(box.height >= 40, `${box.label} shorter than 40px touch target: ${box.height}`)
      }

      // Group items by row (y within 2px) and prove a clean 2x2 grid with zero alone-on-row.
      const rows = []
      for (const box of layout.boxes) {
        const existing = rows.find(row => Math.abs(row.y - box.y) <= 2)
        if (existing) existing.items.push(box)
        else rows.push({ y: box.y, items: [box] })
      }
      assert.equal(rows.length, 2, `expected 2 rows for 4 items, got ${JSON.stringify(rows)}`)
      for (const row of rows) {
        assert.equal(row.items.length, 2, `found alone-on-row item: ${JSON.stringify(row)}`)
        assert.ok(Math.abs(row.items[0].width - row.items[1].width) <= 1, `unequal column widths: ${JSON.stringify(row)}`)
      }

      await context.close()
    })
  }

  if (SCREENSHOTS) {
    for (const scheme of ['light', 'dark']) {
      test(`captures standalone and framed 390x700 ${scheme} screenshots`, async () => {
        const context = await browser.newContext({ viewport: { width: 390, height: 700 }, colorScheme: scheme })
        const page = await context.newPage()

        const standaloneBody = `<div class="app-frame"><div class="demo-shell kx-settings-shell">${railMarkup(26, false)}<section class="demo-pane kx-settings-pane">${cardsMarkup(10)}</section></div></div>`
        await page.setContent(buildHtml(standaloneBody, scheme))
        await page.screenshot({ path: resolve(SCREENSHOTS, `standalone-${scheme}-top.png`) })
        await page.locator('[data-card="10"]').scrollIntoViewIfNeeded()
        await page.screenshot({ path: resolve(SCREENSHOTS, `standalone-${scheme}-bottom.png`) })

        const framedBody = `<div class="app-frame"><main class="kx-shell kx-settings-shell">${railMarkup(26, true)}<div class="kx-main"><div class="kx-main-scroll">${cardsMarkup(10)}</div></div></main></div>`
        await page.setContent(buildHtml(framedBody, scheme))
        await page.screenshot({ path: resolve(SCREENSHOTS, `framed-${scheme}-top.png`) })
        await page.locator('[data-card="10"]').scrollIntoViewIfNeeded()
        await page.screenshot({ path: resolve(SCREENSHOTS, `framed-${scheme}-bottom.png`) })

        await context.close()
      })
    }
  }
})
