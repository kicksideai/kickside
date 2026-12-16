// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The real consent page, in a real browser, against a local instance.
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { BASE, SHOTS, TOKEN_KEY, authorizePath, launch, newContext, pkce, registerClient, signIn, violations, watchPage } from './support.mjs'

const CALLBACK = 'https://client.example:8443/callback'
const LOOPBACK = 'http://127.0.0.1:9/cb'
const NATIVE = 'cursor://anysphere.cursor-mcp/oauth/callback'
const HOSTILE = '<img src=x id=pwned onerror=alert(1)> ‮gnp.exe ' + 'A'.repeat(100)

const LONG_HOST = `${'a'.repeat(60)}.${'b'.repeat(60)}.${'c'.repeat(60)}.accounts-google-com.evil.example`
const IDN_HOST = 'xn--bcher-kva.example'

let browser, token, client, hostile, challenge, longHost, idn

before(async () => {
  browser = await launch()
  token = await signIn()
  client = await registerClient('Example Client', [CALLBACK, LOOPBACK, NATIVE])
  hostile = await registerClient(HOSTILE, [CALLBACK])
  longHost = await registerClient('Long Host', [`https://${LONG_HOST}/cb`])
  idn = await registerClient('Idn', [`https://${IDN_HOST}/cb`])
  challenge = pkce().challenge
})
after(() => browser.close())

const approval = (c = client, uri = CALLBACK) => authorizePath(c, uri, challenge)

async function open(tokenValue, options = {}) {
  const context = await newContext(browser, tokenValue, options.context)
  const page = await context.newPage()
  const log = watchPage(page)
  const navigations = []
  await context.route(/^(?!http:\/\/localhost).*/, (route) => {
    navigations.push(route.request().url())
    return route.abort()
  })
  return { context, page, log, navigations }
}

const signInTarget = (page) => {
  const url = new URL(page.url())
  return { path: url.pathname, next: url.searchParams.get('next') }
}

describe('session missing or rejected', () => {
  test('without a stored token the browser goes to sign-in and keeps the approval address', async () => {
    const { context, page } = await open(null)
    await page.goto(BASE + approval(), { waitUntil: 'commit' })
    await page.waitForURL(/\/login\?/)
    assert.deepEqual(signInTarget(page), { path: '/login', next: approval() })
    await context.close()
  })

  test('an expired token (401 from context) goes to sign-in with the approval address', async () => {
    const { context, page } = await open('expired-token')
    await page.goto(BASE + approval(), { waitUntil: 'commit' })
    await page.waitForURL(/\/login\?/)
    assert.deepEqual(signInTarget(page), { path: '/login', next: approval() })
    await context.close()
  })

  test('a token revoked during consent goes to sign-in with the approval address', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/v1/mcp/oauth/consent', (r) => r.fulfill({
      status: 401, contentType: 'application/json', body: '{"success":false,"error":"authentication required"}',
    }))
    await page.goto(BASE + approval())
    await page.locator('#approve').click()
    await page.waitForURL(/\/login\?/)
    assert.deepEqual(signInTarget(page), { path: '/login', next: approval() })
    await context.close()
  })

  test('a fresh token that is still refused shows a message and does not redirect again', async () => {
    const { context, page } = await open('expired-token')
    await page.goto(BASE + approval(), { waitUntil: 'commit' })
    await page.waitForURL(/\/login\?/)
    await page.evaluate(([key]) => localStorage.setItem(key, JSON.stringify({ token: 'fresh-but-refused' })), [TOKEN_KEY])
    await page.goto(BASE + approval())
    await page.locator('#error').waitFor()
    assert.match(page.url(), /oauth\/authorize/)
    assert.ok(await page.locator('#sign-in-again').isVisible())
    assert.equal(await page.locator('#sign-in-again').getAttribute('href'), '/login?next=' + encodeURIComponent(approval()))
    assert.equal(await page.locator('#approve').isVisible(), false)
    await page.waitForTimeout(500)
    assert.match(page.url(), /oauth\/authorize/)
    await page.screenshot({ path: SHOTS + 'consent-refused-after-sign-in.png' })
    await context.close()
  })
})

describe('other failures', () => {
  test('a server error keeps the page and shows its message with a way to retry', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/v1/mcp/oauth/context*', (r) => r.fulfill({
      status: 500, contentType: 'application/json', body: '{"success":false,"error":"storage unavailable"}',
    }))
    await page.goto(BASE + approval())
    await page.locator('#error').waitFor()
    assert.match(await page.locator('#error-text').textContent(), /storage unavailable/)
    assert.ok(await page.locator('#retry').isVisible())
    assert.match(page.url(), /oauth\/authorize/)
    await page.screenshot({ path: SHOTS + 'consent-error.png' })
    await context.close()
  })

  test('a failed consent shows its message and allows another attempt', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/v1/mcp/oauth/consent', (r) => r.fulfill({
      status: 400, contentType: 'application/json', body: '{"success":false,"error":"redirect_uri is not registered"}',
    }))
    await page.goto(BASE + approval())
    await page.locator('#approve').click()
    await page.locator('#error').waitFor()
    assert.match(await page.locator('#error-text').textContent(), /redirect_uri is not registered/)
    assert.equal(await page.locator('#approve').isEnabled(), true)
    await context.close()
  })
})

describe('approval', () => {
  test('Allow posts one consent and follows the returned address; a double click and a reload mint nothing more', async () => {
    const { context, page, log, navigations } = await open(token)
    const consents = []
    await context.route('**/api/v1/mcp/oauth/consent', async (route) => {
      consents.push(route.request().postDataJSON())
      await route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify({ success: true, redirect_to: CALLBACK + '?code=abc&state=st%20ate%261%3D2' }),
      })
    })
    await page.goto(BASE + approval())
    await page.locator('#approve').dblclick()
    await page.waitForFunction(() => location.hostname !== 'localhost')
    assert.equal(consents.length, 1)
    assert.equal(consents[0].params.redirect_uri, CALLBACK)
    assert.ok(navigations.includes(CALLBACK + '?code=abc&state=st%20ate%261%3D2'))
    await page.goto(BASE + approval())
    await page.reload()
    await page.locator('#answered').waitFor()
    assert.equal(consents.length, 1)
    assert.deepEqual(await violations(page), [])
    await context.close()
  })

  test('Deny goes to the address the server validated, with error and state', async () => {
    const { context, page, navigations } = await open(token)
    await context.route('**/api/v1/mcp/oauth/context*', async (route) => {
      const real = await (await route.fetch()).json()
      await route.fulfill({
        status: 200, contentType: 'application/json',
        body: JSON.stringify({ ...real, redirect_uri: 'https://validated.example/cb?x=1' }),
      })
    })
    await page.goto(BASE + approval())
    await page.locator('#deny').click()
    await page.waitForFunction(() => location.hostname !== 'localhost')
    const target = new URL(navigations.at(-1))
    assert.equal(target.origin + target.pathname, 'https://validated.example/cb')
    assert.equal(target.searchParams.get('error'), 'access_denied')
    assert.equal(target.searchParams.get('state'), 'st ate&1=2')
    assert.equal(target.searchParams.get('x'), '1')
    await context.close()
  })

  test('a returned address that differs from the validated one is refused', async () => {
    const { context, page, navigations } = await open(token)
    await context.route('**/api/v1/mcp/oauth/consent', (r) => r.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify({ success: true, redirect_to: 'https://evil.example/?code=x' }),
    }))
    await page.goto(BASE + approval())
    await page.locator('#approve').click()
    await page.locator('#error').waitFor()
    assert.equal(navigations.length, 0)
    await context.close()
  })

  test('the account line names the signed-in account and links to sign-in that returns here', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval())
    await page.locator('#account').waitFor()
    assert.match(await page.locator('#account').textContent(), /Default Administrator|admin@e2e\.test/)
    assert.equal(await page.locator('#use-another').getAttribute('href'), '/login?next=' + encodeURIComponent(approval()))
    await context.close()
  })

  test('the preset description follows the selected preset', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval())
    await page.locator('#preset option').nth(1).waitFor({ state: 'attached' })
    const before = await page.locator('#preset-description').textContent()
    await page.selectOption('#preset', { index: 1 })
    assert.notEqual(await page.locator('#preset-description').textContent(), before)
    await context.close()
  })
})

describe('what the page says about the requester and the destination', () => {
  test('a hostile client name renders as bounded text only', async () => {
    const { context, page, log } = await open(token)
    await page.goto(BASE + approval(hostile))
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#pwned').count(), 0)
    assert.equal(await page.locator('img[src="x"]').count(), 0)
    const title = await page.locator('#title').textContent()
    assert.ok(title.includes('<img src=x'), 'markup is shown as text')
    assert.ok(title.length < 100, 'name is limited')
    assert.equal(/[‪-‮⁦-⁩]/.test(title), false, 'bidi overrides are removed')
    assert.equal(await page.locator('#title bdi').count(), 1)
    assert.match(await page.locator('#subtitle').textContent(), /not verified/)
    assert.deepEqual(await violations(page), [])
    await context.close()
  })

  test('a loopback destination is marked as an app on this computer', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval(client, LOOPBACK))
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#destination').textContent(), '127.0.0.1:9')
    assert.match(await page.locator('#destination-kind').textContent(), /an app on this computer/)
    assert.equal(await page.locator('#destination-warning').isVisible(), false)
    await context.close()
  })

  test('an https destination shows its full host and port and no warning', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval())
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#destination').textContent(), 'client.example:8443')
    assert.equal(await page.locator('#destination-warning').isVisible(), false)
    await context.close()
  })

  test('a destination that is neither https nor loopback carries a warning', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval(client, NATIVE))
    await page.locator('#approve').waitFor()
    assert.match(await page.locator('#destination').textContent(), /anysphere\.cursor-mcp/)
    assert.match(await page.locator('#destination-warning').textContent(), /not a secure web address/)
    await context.close()
  })
})

describe('destination host', () => {
  test('a 200-character host is shown in full and its registrable end is visible at 360 px', async () => {
    const { context, page } = await open(token, { context: { viewport: { width: 360, height: 900 } } })
    await page.goto(BASE + approval(longHost, `https://${LONG_HOST}/cb`))
    await page.locator('#approve').waitFor()
    assert.ok(LONG_HOST.length >= 200)
    assert.equal(await page.locator('#destination').textContent(), LONG_HOST)
    assert.equal(await page.locator('#destination b').textContent(), 'evil.example')
    const box = await page.locator('#destination b').boundingBox()
    assert.ok(box.x >= 0 && box.x + box.width <= 360, 'registrable part is inside the viewport')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), false)
    await page.screenshot({ path: SHOTS + 'consent-long-host-narrow.png', fullPage: true })
    await context.close()
  })

  test('an IDN host appears in punycode', async () => {
    const { context, page } = await open(token)
    await page.goto(BASE + approval(idn, `https://${IDN_HOST}/cb`))
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#destination').textContent(), IDN_HOST)
    await context.close()
  })
})

describe('product name from branding', () => {
  const branding = (delay) => async (route) => {
    await new Promise((r) => setTimeout(r, delay))
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, title: 'Acme', logo_url: '' }) })
  }

  test('branding that arrives before the request renders names the product in the sentence', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/public/branding', branding(0))
    await context.route('**/api/v1/mcp/oauth/context*', async (route) => {
      await new Promise((r) => setTimeout(r, 800))
      await route.continue()
    })
    await page.goto(BASE + approval())
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#title').textContent(), 'Allow Example Client to use Acme?')
    assert.match(await page.locator('#meaning').textContent(), /your Acme tools/)
    await context.close()
  })

  test('branding that arrives after the request renders keeps the request and names the product', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/public/branding', branding(1500))
    await page.goto(BASE + approval())
    await page.locator('#approve').waitFor()
    assert.equal(await page.locator('#title').textContent(), 'Allow Example Client to use KickSide?')
    await page.waitForFunction(() => document.title.includes('Acme'))
    assert.equal(await page.locator('#title').textContent(), 'Allow Example Client to use Acme?')
    assert.match(await page.locator('#meaning').textContent(), /your Acme tools/)
    await context.close()
  })

  test('branding that arrives during an error leaves the error in place', async () => {
    const { context, page } = await open(token)
    await context.route('**/api/public/branding', branding(1200))
    await context.route('**/api/v1/mcp/oauth/context*', (r) => r.fulfill({
      status: 500, contentType: 'application/json', body: '{"success":false,"error":"storage unavailable"}',
    }))
    await page.goto(BASE + approval())
    await page.locator('#error').waitFor()
    await page.waitForFunction(() => document.title.includes('Acme'))
    assert.ok(await page.locator('#error').isVisible())
    assert.match(await page.locator('#error-text').textContent(), /storage unavailable/)
    assert.equal(await page.locator('#request').isVisible(), false)
    await context.close()
  })
})

describe('a request that was already answered', () => {
  for (const choice of ['approve', 'deny']) {
    test(`${choice}: coming back to the page offers no live Allow`, async () => {
      const { context, page } = await open(token)
      await context.route('**/api/v1/mcp/oauth/consent', (r) => r.fulfill({
        status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, redirect_to: CALLBACK + '?code=abc' }),
      }))
      await context.route(/^https:\/\/client\.example:8443\//, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'client' }))
      await page.goto(BASE + approval())
      await page.locator('#' + choice).click()
      await page.waitForFunction(() => location.hostname === 'client.example')
      await page.goBack()
      await page.locator('#answered').waitFor()
      assert.match(await page.locator('#answered').textContent(), /already answered/)
      assert.equal(await page.locator('#approve').isVisible(), false)
      await page.screenshot({ path: SHOTS + 'consent-already-answered.png' })
      await context.close()
    })
  }
})

describe('page policy and layout', () => {
  test('the policy has no unsafe-inline, the page logs no violations and the redirect works', async () => {
    const { context, page, log } = await open(token)
    const response = await page.goto(BASE + approval())
    const headers = response.headers()
    const csp = headers['content-security-policy']
    assert.ok(!csp.includes('unsafe-inline'))
    assert.ok(csp.includes("default-src 'none'") && csp.includes("frame-ancestors 'none'"))
    assert.equal(headers['referrer-policy'], 'no-referrer')
    assert.equal(headers['x-frame-options'], 'DENY')
    assert.equal(headers['x-content-type-options'], 'nosniff')
    assert.equal(headers['cache-control'], 'no-store')
    await page.locator('#approve').waitFor()
    assert.deepEqual(await violations(page), [])
    assert.deepEqual(log.console.filter((m) => /Content Security Policy|Refused to/i.test(m)), [])
    await context.close()
  })

  test('light, dark and 360 px screenshots', async () => {
    for (const [name, scheme, width] of [['light', 'light', 1000], ['dark', 'dark', 1000], ['narrow', 'light', 360]]) {
      const { context, page } = await open(token, { context: { colorScheme: scheme, viewport: { width, height: 800 } } })
      await page.goto(BASE + approval())
      await page.locator('#approve').waitFor()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
      assert.equal(overflow, false, `no horizontal scroll at ${width}px`)
      await page.screenshot({ path: `${SHOTS}consent-${name}.png`, fullPage: true })
      await context.close()
    }
  })
})
