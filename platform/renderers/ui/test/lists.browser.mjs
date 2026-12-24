// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Markdown prose keeps visible list markers and nested marker styles after
// Tailwind preflight resets ul/ol to list-style: none inside the shadow root.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

let browser, server, styles

before(async () => {
  server = await createServer({ root: fileURLToPath(new URL('..', import.meta.url)), logLevel: 'error', server: { middlewareMode: true }, appType: 'custom' })
  styles = (await server.ssrLoadModule('/src/styles.css?inline')).default
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
})

after(async () => {
  await browser?.close()
  await server?.close()
})

test('markdown lists keep disc/circle/square bullets and decimal/alpha/roman numbers inside the shadow root', async () => {
  const page = await browser.newPage()
  const markers = await page.evaluate(css => {
    document.body.innerHTML = '<div id="viewer"></div>'
    const root = document.querySelector('#viewer').attachShadow({ mode: 'open' })
    root.innerHTML = `
      <style>${css}</style>
      <div class="md">
        <ul id="u1"><li>Top
          <ul id="u2"><li>Nested
            <ul id="u3"><li>Deep</li></ul>
          </li></ul>
        </li></ul>
        <ol id="o1"><li>First
          <ol id="o2"><li>Second
            <ol id="o3"><li>Third</li></ol>
          </li></ol>
        </li></ol>
      </div>
    `
    const kind = id => getComputedStyle(root.querySelector(id)).listStyleType
    return {
      u1: kind('#u1'),
      u2: kind('#u2'),
      u3: kind('#u3'),
      o1: kind('#o1'),
      o2: kind('#o2'),
      o3: kind('#o3'),
    }
  }, styles)
  assert.deepEqual(markers, {
    u1: 'disc',
    u2: 'circle',
    u3: 'square',
    o1: 'decimal',
    o2: 'lower-alpha',
    o3: 'lower-roman',
  })
})
