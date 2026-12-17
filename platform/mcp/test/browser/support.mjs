// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Shared helpers of the browser tests. They run against a real local instance:
// KICKSIDE_E2E_BASE (default http://localhost:18971), the administrator
// KICKSIDE_E2E_EMAIL / KICKSIDE_E2E_PASSWORD, and CHROME_EXECUTABLE for the browser.
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

export const BASE = process.env.KICKSIDE_E2E_BASE || 'http://localhost:18971'
export const EMAIL = process.env.KICKSIDE_E2E_EMAIL || 'admin@e2e.test'
export const PASSWORD = process.env.KICKSIDE_E2E_PASSWORD || 'Passw0rd-e2e-1'
export const TOKEN_KEY = '@wippy_token_info'
export const SHOTS = process.env.SHOTS_DIR || fileURLToPath(new URL('./shots/', import.meta.url))
mkdirSync(SHOTS, { recursive: true })

export const launch = () => chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })

export async function signIn(request = fetch) {
  const res = await request(`${BASE}/api/public/user/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  })
  const body = await res.json()
  if (!body.success) throw new Error('administrator sign-in failed')
  return body.token
}

export async function registerClient(name, redirectUris) {
  const res = await fetch(`${BASE}/api/public/mcp/oauth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_name: name, redirect_uris: redirectUris }),
  })
  if (res.status !== 201) throw new Error(`registration failed: ${res.status}`)
  return res.json()
}

export function pkce() {
  const verifier = randomBytes(32).toString('base64url')
  const challenge = createHash('sha256').update(verifier).digest('base64url')
  return { verifier, challenge }
}

export function authorizePath(client, redirectUri, challenge, extra = {}) {
  const query = new URLSearchParams({
    response_type: 'code',
    client_id: client.client_id,
    redirect_uri: redirectUri,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    state: 'st ate&1=2',
    ...extra,
  })
  return `/api/public/mcp/oauth/authorize?${query}`
}

export async function newContext(browser, token, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 760 }, ...options })
  if (token !== undefined) {
    await context.addInitScript(([key, value]) => {
      if (value === null) localStorage.removeItem(key)
      else if (!sessionStorage.getItem('__seeded:' + key)) {
        localStorage.setItem(key, JSON.stringify({ token: value }))
        sessionStorage.setItem('__seeded:' + key, '1')
      }
    }, [TOKEN_KEY, token])
  }
  return context
}

export const violations = (page) => page.evaluate(() => window.__violations || [])

export function watchPage(page) {
  page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      (window.__violations = window.__violations || []).push(e.violatedDirective + ' ' + e.blockedURI)
    })
  })
  const log = { console: [], violations: [], posts: [] }
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) log.console.push(m.text()) })
  page.on('pageerror', (e) => log.console.push(String(e)))
  page.on('request', (r) => { if (r.method() === 'POST') log.posts.push(r.url()) })
  return log
}
