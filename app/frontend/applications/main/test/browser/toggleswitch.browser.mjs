// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// PrimeVue ToggleSwitch hit-testing under the facade custom CSS in a real
// browser: clicking the knob without a wrapping label toggles both off-to-on
// and on-to-off in light DOM and in a shadow root, while an overlapping menu
// painted later in DOM order keeps the click.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-core'

const facadeCss = await readFile(
  new URL('../../../../../static/custom-css.facade.generated.css', import.meta.url),
  'utf8',
)

// Mirrors PrimeVue 4 ToggleSwitch styles and inlineStyles (root position: relative).
const primeToggleCss = `
  :root, :host {
    --p-toggleswitch-width: 2.5rem;
    --p-toggleswitch-height: 1.5rem;
    --p-toggleswitch-border-radius: 30px;
    --p-toggleswitch-gap: 0.25rem;
    --p-toggleswitch-border-width: 1px;
    --p-toggleswitch-handle-size: 1rem;
    --p-toggleswitch-handle-border-radius: 9999px;
  }
  .p-toggleswitch {
    display: inline-block;
    position: relative;
    width: var(--p-toggleswitch-width);
    height: var(--p-toggleswitch-height);
  }
  .p-toggleswitch-input {
    cursor: pointer;
    appearance: none;
    position: absolute;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: 1;
    outline: 0 none;
    border-radius: var(--p-toggleswitch-border-radius);
  }
  .p-toggleswitch-slider {
    cursor: pointer;
    width: 100%;
    height: 100%;
    border-width: var(--p-toggleswitch-border-width);
    border-style: solid;
    border-color: #cbd5e1;
    background: #cbd5e1;
    border-radius: var(--p-toggleswitch-border-radius);
  }
  .p-toggleswitch-handle {
    position: absolute;
    top: 50%;
    width: var(--p-toggleswitch-handle-size);
    height: var(--p-toggleswitch-handle-size);
    inset-inline-start: var(--p-toggleswitch-gap);
    margin-block-start: calc(-1 * (var(--p-toggleswitch-handle-size) / 2));
    border-radius: var(--p-toggleswitch-handle-border-radius);
    background: #ffffff;
  }
  .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
    background: #005fb2;
    border-color: #005fb2;
  }
  .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
    inset-inline-start: calc(var(--p-toggleswitch-width) - (var(--p-toggleswitch-handle-size) + var(--p-toggleswitch-gap)));
  }
  .stage {
    position: relative;
    padding: 24px;
    width: 240px;
    height: 120px;
  }
  .open-menu {
    position: absolute;
    top: 16px;
    left: 16px;
    width: 160px;
    height: 60px;
    background: #f8fafc;
    border: 1px solid #94a3b8;
    z-index: auto;
  }
`

const switchMarkup = `
  <div class="stage">
    <div class="p-toggleswitch p-component" data-p-checked="false">
      <input type="checkbox" role="switch" class="p-toggleswitch-input" aria-checked="false">
      <div class="p-toggleswitch-slider">
        <div class="p-toggleswitch-handle"></div>
      </div>
    </div>
  </div>
`

let browser

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE || undefined })
})

after(async () => {
  await browser?.close()
})

async function setupFixture(page, { shadow, withMenu }) {
  await page.setContent('<!doctype html><html><body></body></html>')
  await page.evaluate(({ shadow, withMenu, primeToggleCss, facadeCss, switchMarkup }) => {
    const mount = (root) => {
      const wrap = document.createElement('div')
      wrap.innerHTML = switchMarkup
      const stage = wrap.querySelector('.stage')
      const sw = stage.querySelector('.p-toggleswitch')
      const input = stage.querySelector('.p-toggleswitch-input')
      input.addEventListener('change', () => {
        sw.classList.toggle('p-toggleswitch-checked', input.checked)
        sw.setAttribute('data-p-checked', String(input.checked))
        input.setAttribute('aria-checked', String(input.checked))
      })
      window.__menuClicks = 0
      if (withMenu) {
        const menu = document.createElement('button')
        menu.type = 'button'
        menu.className = 'open-menu'
        menu.textContent = 'Menu item'
        menu.addEventListener('click', () => { window.__menuClicks += 1 })
        stage.appendChild(menu)
      }
      root.appendChild(stage)
    }

    if (shadow) {
      const host = document.createElement('div')
      host.id = 'shadow-host'
      document.body.appendChild(host)
      const sr = host.attachShadow({ mode: 'open' })
      const primeSheet = new CSSStyleSheet()
      primeSheet.replaceSync(primeToggleCss)
      const facadeSheet = new CSSStyleSheet()
      facadeSheet.replaceSync(facadeCss)
      sr.adoptedStyleSheets = [primeSheet, facadeSheet]
      mount(sr)
    } else {
      const primeStyle = document.createElement('style')
      primeStyle.textContent = primeToggleCss
      const facadeStyle = document.createElement('style')
      facadeStyle.textContent = facadeCss
      document.head.append(primeStyle, facadeStyle)
      mount(document.body)
    }
  }, { shadow, withMenu, primeToggleCss, facadeCss, switchMarkup })
}

async function knobCenter(page, shadow) {
  return page.evaluate((useShadow) => {
    const root = useShadow ? document.querySelector('#shadow-host').shadowRoot : document
    const rect = root.querySelector('.p-toggleswitch-handle').getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
  }, shadow)
}

async function isChecked(page, shadow) {
  return page.evaluate((useShadow) => {
    const root = useShadow ? document.querySelector('#shadow-host').shadowRoot : document
    return root.querySelector('.p-toggleswitch-input').checked
  }, shadow)
}

for (const shadow of [false, true]) {
  const scope = shadow ? 'shadow root' : 'light DOM'

  describe(`ToggleSwitch under facade CSS (${scope})`, () => {
    test('a click on the knob toggles off to on and on to off without a label', async () => {
      const context = await browser.newContext()
      const page = await context.newPage()
      await setupFixture(page, { shadow, withMenu: false })

      assert.equal(await isChecked(page, shadow), false)
      const offKnob = await knobCenter(page, shadow)
      await page.mouse.click(offKnob.x, offKnob.y)
      assert.equal(await isChecked(page, shadow), true, 'click on the knob turns the switch on')

      const onKnob = await knobCenter(page, shadow)
      assert.ok(onKnob.x > offKnob.x, 'knob moved to the on position')
      await page.mouse.click(onKnob.x, onKnob.y)
      assert.equal(await isChecked(page, shadow), false, 'click on the knob turns the switch off')

      await context.close()
    })

    test('an open menu overlapping the switch receives the click', async () => {
      const context = await browser.newContext()
      const page = await context.newPage()
      await setupFixture(page, { shadow, withMenu: true })

      const target = await knobCenter(page, shadow)
      await page.mouse.click(target.x, target.y)
      assert.equal(await page.evaluate(() => window.__menuClicks), 1, 'menu receives the click')
      assert.equal(await isChecked(page, shadow), false, 'switch stays unchanged')

      await context.close()
    })
  })
}
