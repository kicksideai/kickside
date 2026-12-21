// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The styles every viewer injects, in a real browser: text reads in the typeface of the page around the viewer, and
// code keeps its own.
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

test('a viewer reads in the typeface of the page that shows it', async () => {
  const page = await browser.newPage()
  const fonts = await page.evaluate(css => {
    document.body.innerHTML = '<main style="font-family: Georgia, serif"><div id="viewer"></div></main>'
    const root = document.querySelector('#viewer').attachShadow({ mode: 'open' })
    root.innerHTML = '<style>' + css + '</style><div class="md"><h2>Scope</h2><p>Confirm the scope.</p><ul><li>One</li></ul><pre><code>run()</code></pre></div>'
    const font = element => getComputedStyle(element).fontFamily
    return { page: font(document.querySelector('main')), text: ['h2', 'p', 'li'].map(tag => font(root.querySelector(tag))), code: font(root.querySelector('pre code')) }
  }, styles)
  assert.deepEqual(fonts.text, [fonts.page, fonts.page, fonts.page])
  assert.match(fonts.code, /monospace/)
})
