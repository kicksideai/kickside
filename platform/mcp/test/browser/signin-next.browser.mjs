// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The sign-in page continues at "next" after every sign-in path, and only
// ever at a same-origin path.
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { BASE, EMAIL, PASSWORD, TOKEN_KEY, launch, newContext } from './support.mjs'

const OAUTH_QUERY = 'response_type=code&client_id=c-1&redirect_uri=http%3A%2F%2F127.0.0.1%3A9%2Fcb&code_challenge=Ab-_Ab-_Ab-_Ab-_Ab-_Ab-_Ab-_Ab-_Ab-_Ab-_Ab-&code_challenge_method=S256&state=st%20ate%261%3D2&resource=https%3A%2F%2Fx.example%2Fmcp'
const NEXT = `/probe/landing?${OAUTH_QUERY}`

let browser
before(async () => { browser = await launch() })
after(() => browser.close())

async function open() {
  const context = await newContext(browser)
  const external = []
  await context.route((url) => url.origin !== BASE, (route) => {
    // The page's Host stylesheets are the only external request it makes.
    if (new URL(route.request().url()).hostname !== 'web-host.wippy.ai') external.push(route.request().url())
    return route.abort()
  })
  await context.route(BASE + '/probe/**', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'landing' }))
  await context.route(BASE + '/', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'root' }))
  const page = await context.newPage()
  return { context, page, external }
}

const loginUrl = (next) => `${BASE}/login${next === undefined ? '' : '?next=' + encodeURIComponent(next)}`
const landed = (page) => page.waitForURL((u) => !u.pathname.startsWith('/login'))
const here = (page) => { const u = new URL(page.url()); return u.pathname + u.search }
const json = (body, status = 200) => ({ status, contentType: 'application/json', body: JSON.stringify(body) })

async function passwordSignIn(page, password = PASSWORD) {
  await page.fill('#email', EMAIL)
  await page.fill('#password', password)
  await page.click('#submit-btn')
}

describe('password sign-in', () => {
  test('continues at next with the OAuth query intact', async () => {
    const { context, page } = await open()
    await page.goto(loginUrl(NEXT))
    await passwordSignIn(page)
    await landed(page)
    assert.equal(here(page), NEXT)
    await context.close()
  })

  test('keeps next across a failed attempt', async () => {
    const { context, page } = await open()
    await page.goto(loginUrl(NEXT))
    await passwordSignIn(page, 'wrong-password')
    await page.locator('#error').waitFor()
    await passwordSignIn(page)
    await landed(page)
    assert.equal(here(page), NEXT)
    await context.close()
  })

  test('continues at "/" without next', async () => {
    const { context, page } = await open()
    await page.goto(loginUrl())
    await passwordSignIn(page)
    await landed(page)
    assert.equal(here(page), '/')
    await context.close()
  })

  const hostile = [
    '//evil.example', 'https://evil.example/x', 'http://evil.example', '/\\evil.example', '\\\\evil.example',
    'javascript:alert(1)', 'data:text/html,x', '/\t/evil.example', '/\n/evil.example', '%2F%2Fevil.example',
    'https:%2F%2Fevil.example', '//evil.example/%2e%2e', '/\\/evil.example', ' //evil.example', 'evil.example',
  ]
  for (const next of hostile) {
    test(`next=${JSON.stringify(next)} ends at "/"`, async () => {
      const { context, page, external } = await open()
      await page.goto(loginUrl(next))
      await passwordSignIn(page)
      await landed(page)
      assert.equal(page.url(), BASE + '/')
      assert.deepEqual(external, [])
      await context.close()
    })
  }
})

describe('other sign-in paths', () => {
  test('SSO round trip returns to next and leaves nothing behind', async () => {
    const { context, page } = await open()
    await context.route('**/api/public/sso/providers', (r) => r.fulfill(json({
      success: true, providers: [{ label: 'Provider', start: '/api/public/sso/provider/start' }],
    })))
    await context.route('**/api/public/sso/provider/start*', (r) => r.fulfill({
      status: 302, headers: { Location: '/login#sso_token=sso-session-token' },
    }))
    await page.goto(loginUrl(NEXT))
    await page.getByText('Continue with Provider').click()
    await landed(page)
    assert.equal(here(page), NEXT)
    assert.equal(await page.evaluate(() => sessionStorage.getItem('signin_next')), null)
    assert.deepEqual(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), TOKEN_KEY), { token: 'sso-session-token' })
    await context.close()
  })

  test('SSO return without next ends at "/"', async () => {
    const { context, page } = await open()
    await page.goto(loginUrl())
    await page.evaluate(() => sessionStorage.setItem('signin_next', '//evil.example'))
    await page.goto(`${BASE}/probe/elsewhere`)
    await page.goto(`${BASE}/login#sso_token=t`)
    await landed(page)
    assert.equal(page.url(), BASE + '/')
    await context.close()
  })

  test('SSO error return restores next so a password attempt still continues there', async () => {
    const { context, page } = await open()
    await page.goto(loginUrl(NEXT))
    await page.evaluate((n) => sessionStorage.setItem('signin_next', n), NEXT)
    await page.goto(`${BASE}/probe/elsewhere`)
    await page.goto(`${BASE}/login#sso_error=denied`)
    await page.locator('#error').waitFor()
    assert.equal(new URL(page.url()).searchParams.get('next'), NEXT)
    await passwordSignIn(page)
    await landed(page)
    assert.equal(here(page), NEXT)
    await context.close()
  })

  test('handoff continues at next', async () => {
    const { context, page } = await open()
    await context.route('**/api/public/user/handoff', (r) => r.fulfill(json({ success: true, token: 'handoff-session' })))
    await page.goto(`${BASE}/login/handoff?next=${encodeURIComponent(NEXT)}#token=one-time`)
    await landed(page)
    assert.equal(here(page), NEXT)
    await context.close()
  })

  test('handoff with a hostile next ends at "/"', async () => {
    const { context, page, external } = await open()
    await context.route('**/api/public/user/handoff', (r) => r.fulfill(json({ success: true, token: 'handoff-session' })))
    await page.goto(`${BASE}/login/handoff?next=${encodeURIComponent('//evil.example')}#token=one-time`)
    await landed(page)
    assert.equal(page.url(), BASE + '/')
    assert.deepEqual(external, [])
    await context.close()
  })

  test('first password continues at next', async () => {
    const { context, page } = await open()
    await context.route('**/api/public/user/handoff', (r) => r.fulfill(json({
      success: true, token: 'handoff-session', password_setup_required: true, user: { email: EMAIL },
    })))
    await context.route('**/api/v1/user/me', (r) => r.fulfill(json({ success: true })))
    await context.route('**/api/public/user/token', (r) => r.fulfill(json({ success: true, token: 'new-session' })))
    await page.goto(`${BASE}/login/handoff?next=${encodeURIComponent(NEXT)}#token=one-time`)
    await page.fill('#new-password', 'a-long-new-password')
    await page.fill('#confirm-password', 'a-long-new-password')
    await page.click('#password-btn')
    await landed(page)
    assert.equal(here(page), NEXT)
    await context.close()
  })

  test('first password with a hostile next ends at "/"', async () => {
    const { context, page, external } = await open()
    await context.route('**/api/public/user/handoff', (r) => r.fulfill(json({
      success: true, token: 'handoff-session', password_setup_required: true, user: { email: EMAIL },
    })))
    await context.route('**/api/v1/user/me', (r) => r.fulfill(json({ success: true })))
    await context.route('**/api/public/user/token', (r) => r.fulfill(json({ success: true, token: 'new-session' })))
    await page.goto(`${BASE}/login/handoff?next=${encodeURIComponent('/\\evil.example')}#token=one-time`)
    await page.fill('#new-password', 'a-long-new-password')
    await page.fill('#confirm-password', 'a-long-new-password')
    await page.click('#password-btn')
    await landed(page)
    assert.equal(page.url(), BASE + '/')
    assert.deepEqual(external, [])
    await context.close()
  })
})
