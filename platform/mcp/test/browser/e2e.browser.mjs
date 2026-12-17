// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The whole connection: an MCP client registers, the browser holds an expired
// session, the approval link leads through sign-in back to the approval page,
// Allow returns a code, and the code exchanges for a token that lists tools.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { BASE, EMAIL, PASSWORD, SHOTS, authorizePath, launch, newContext, pkce, registerClient } from './support.mjs'

const CALLBACK = 'http://127.0.0.1:9/cb'
let browser
before(async () => { browser = await launch() })
after(() => browser.close())

test('expired session -> sign-in -> approval -> code -> token -> tools', async () => {
  const client = await registerClient('End To End Client', [CALLBACK])
  const { verifier, challenge } = pkce()
  const link = authorizePath(client, CALLBACK, challenge, { resource: `${BASE}/api/public/mcp` })

  const context = await newContext(browser, 'expired-session-token')
  const redirects = []
  await context.route(/^http:\/\/127\.0\.0\.1:9\//, (route) => {
    redirects.push(route.request().url())
    return route.fulfill({ status: 200, contentType: 'text/plain', body: 'client callback' })
  })
  const page = await context.newPage()

  await page.goto(BASE + link)
  await page.waitForURL(/\/login\?/)
  await page.locator('#email').waitFor()
  await page.screenshot({ path: SHOTS + 'signin-from-expired-session.png' })

  await page.fill('#email', EMAIL)
  await page.fill('#password', PASSWORD)
  await page.click('#submit-btn')
  await page.waitForURL((u) => u.pathname.endsWith('/oauth/authorize'))
  assert.equal(new URL(page.url()).pathname + new URL(page.url()).search, link)

  await page.locator('#approve').click()
  await page.waitForURL(/^http:\/\/127\.0\.0\.1:9\//)
  const returned = new URL(redirects.at(-1))
  assert.equal(returned.searchParams.get('state'), 'st ate&1=2')
  const code = returned.searchParams.get('code')
  assert.ok(code)

  const exchange = await fetch(`${BASE}/api/public/mcp/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code', code, code_verifier: verifier,
      client_id: client.client_id, redirect_uri: CALLBACK, resource: `${BASE}/api/public/mcp`,
    }),
  })
  const token = await exchange.json()
  assert.equal(exchange.status, 200, JSON.stringify(token))
  assert.ok(token.access_token)

  const headers = { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }
  const rpc = async (id, method, params = {}) => {
    const res = await fetch(`${BASE}/api/public/mcp`, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', id, method, params }) })
    const text = await res.text()
    return JSON.parse(text.startsWith('event:') ? text.split('\n').find((l) => l.startsWith('data:')).slice(5) : text)
  }
  await rpc(1, 'initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'e2e', version: '1' } })
  const tools = await rpc(2, 'tools/list')
  assert.ok(Array.isArray(tools.result.tools), JSON.stringify(tools))
  await context.close()
})
