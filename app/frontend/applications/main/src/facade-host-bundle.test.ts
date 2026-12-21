// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// The host-only CSS bundle. The chat drawer is the Web Host's own
// chat, drawn in the host document, so what web components get from the
// children bundle never reaches it. app/facade-src/host/ carries what the
// drawer needs, and the existing bundler delivers it through the
// `host_custom_css` facade parameter. Every file is scoped to the one thing it
// styles, and the scope is the file's declared kind:
//
//   mount     under :where(.wippy-host-app [data-wippy-panel-mount="chat"])
//   overlay   the session selector's list, which PrimeVue opens in <body>
//   menus     the agent, model and composer menus, which PrimeVue opens in <body>
//   floating  the chat tab, whose floating frame is teleported to <body>

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../')
const SCOPE = ':where(.wippy-host-app [data-wippy-panel-mount="chat"])'
const OVERLAY = '.p-select-overlay[data-wippy-attention="exclude"]'
const MENUS = '.p-menu-overlay:is(.agent-menu, .model-menu, [data-wippy-attention="exclude"])'
const CHIP_MENUS = '.p-menu-overlay:is(.agent-menu, .model-menu)'
const FLOATING = ['[data-wippy-floating]', '.wippy-layout-floating--bare']
const DRAWER = '.wippy-layout-drawer'

const FILES = {
  '20-chat-focus-ring.css': 'mount',
  '30-chat-density.css': 'mount',
  '35-chat-selector-overlay.css': 'overlay',
  '36-chat-menus.css': 'menus',
  '40-chat-tab.css': 'floating',
  '50-narrow-drawers.css': 'drawer',
} as const

const read = (...parts: string[]) => readFileSync(join(appRoot, ...parts), 'utf8').replace(/\r\n/g, '\n')
const escaped = (value: string) => value.replace(/[()[\]".]/g, '\\$&')

interface Rule { selectors: string[], declarations: string, media?: string }

const normalised = (declarations: string) => declarations.trim().replace(/\s+/g, ' ')
const flatRules = (css: string) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selectors, declarations]): Rule => ({
  selectors: selectors.split(/,(?![^(]*\))/).map(selector => selector.trim().replace(/\s+/g, ' ')),
  declarations: normalised(declarations),
}))

/** Rules of a stylesheet of flat rules and `@media` blocks of flat rules, in source order, comments removed. */
function rulesOf(css: string): Rule[] {
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const token = /@media ([^{]+)\{((?:[^{}]*\{[^{}]*\})*)\s*\}|[^{}@]+\{[^{}]*\}/g
  expect(bare.replace(token, '').trim(), 'only flat rules and @media blocks are expected in the host sheets').toBe('')
  return [...bare.matchAll(token)].flatMap(([block, media, inner]) =>
    media === undefined ? flatRules(block) : flatRules(inner).map(rule => ({ ...rule, media: media.trim() })))
}

function inScope(kind: typeof FILES[keyof typeof FILES], selector: string): boolean {
  if (kind === 'mount') return new RegExp(`^${escaped(SCOPE)} \\S`).test(selector)
  if (kind === 'overlay') return selector.startsWith(OVERLAY)
  if (kind === 'menus') return [MENUS, CHIP_MENUS].some(root => selector.startsWith(root))
  if (kind === 'drawer') return selector === DRAWER
  return FLOATING.some(root => selector.startsWith(root))
}

describe('the host source folder', () => {
  const dir = join(appRoot, 'facade-src', 'host')
  const files = readdirSync(dir).filter(name => name.endsWith('.css'))

  it('holds the focus baseline, the drawer density, the selector list, the menus, the tab and the narrow drawer clamp', () => {
    expect(files).toEqual(Object.keys(FILES))
  })

  it('scopes every selector of every rule to what its file styles', () => {
    for (const file of files) {
      const rules = rulesOf(read('facade-src', 'host', file))

      expect(rules.length, file).toBeGreaterThan(0)
      for (const rule of rules)
        for (const selector of rule.selectors) expect(inScope(FILES[file as keyof typeof FILES], selector), `${file}: ${selector}`).toBe(true)
    }
  })

  it('keeps the mount scope inside :where(), so it adds no specificity', () => {
    for (const file of files.filter(name => FILES[name as keyof typeof FILES] === 'mount')) {
      const css = read('facade-src', 'host', file).replace(/\/\*[\s\S]*?\*\//g, '')

      expect(css).toContain(SCOPE)
      // No selector spelled with the scope outside :where().
      expect(css.replace(new RegExp(escaped(SCOPE), 'g'), '')).not.toMatch(/wippy-host-app|data-wippy-panel-mount/)
    }
  })

  it('has the focus baseline exactly as the children baseline, scoped: same selectors, same declarations', () => {
    const children = rulesOf(read('facade-src', 'children', '20-focus-ring.css'))
    const host = rulesOf(read('facade-src', 'host', '20-chat-focus-ring.css'))
    const stripped = host.map(rule => ({
      selectors: rule.selectors.map(selector => selector.slice(SCOPE.length + 1)),
      declarations: rule.declarations,
    }))

    expect(stripped).toEqual(children)
  })

  it('reads the focus-ring tokens and carries no literal colour or length', () => {
    const css = read('facade-src', 'host', '20-chat-focus-ring.css').replace(/\/\*[\s\S]*?\*\//g, '')

    expect(css).toContain('var(--p-focus-ring-color)')
    expect(css).toContain('var(--p-focus-ring-shadow)')
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\(|\b\d*\.?\d+(px|rem|em)\b/i)
  })
})

describe('the drawer density', () => {
  const css = read('facade-src', 'host', '30-chat-density.css')
  const rules = rulesOf(css)
  const declarationsOf = (selectorPart: string) => rules
    .filter(rule => rule.selectors.some(selector => selector.endsWith(selectorPart)))
    .map(rule => rule.declarations)

  it('zooms the chat body to a 13px root, 13 / 16', () => {
    expect(rules[0].declarations).toBe('zoom: 0.8125;')
  })

  it('divides the px sizes of the chat by the zoom: side padding, upload list height, attached file width', () => {
    expect(declarationsOf('.chat-container')[0]).toContain('--wippy-host-chat-padding-x: calc(10px / 0.8125);')
    expect(declarationsOf('.chat-input__upload-list')).toEqual(['max-height: calc(200px / 0.8125);'])
    expect(declarationsOf('.message-input__files .w-file')).toEqual(['max-width: calc(230px / 0.8125);'])
  })

  it('draws the focus ring in the zoomed body at the token width, read from the container', () => {
    expect(declarationsOf('.chat-container')).toContain(
      '--wippy-host-chat-padding-x: calc(10px / 0.8125); '
      + '--kickside-chat-focus-ring-width: calc(var(--p-focus-ring-width) / 0.8125); '
      + '--kickside-chat-focus-ring-offset: calc(var(--p-focus-ring-offset) / 0.8125);',
    )
    expect(declarationsOf('.chat-container > :not(.session-selector, .chat-container__header-actions)')).toEqual([
      'zoom: 0.8125;',
      '--p-focus-ring-width: var(--kickside-chat-focus-ring-width); --p-focus-ring-offset: var(--kickside-chat-focus-ring-offset);',
    ])
  })

  it('leaves the container, the panel mount, the selector row and the close button out of the zoom', () => {
    const zoomRule = rules.find(rule => rule.declarations === 'zoom: 0.8125;')!

    expect(zoomRule.selectors).toHaveLength(1)
    expect(zoomRule.selectors[0]).toBe(`${SCOPE} .chat-container > :not(.session-selector, .chat-container__header-actions)`)
    expect(rules.filter(rule => rule.declarations.includes('zoom'))).toHaveLength(1)
  })

  it('sizes the selector row and the close button in plain pixels from the old sidebar', () => {
    expect(declarationsOf('.session-selector[part="session-selector"]')).toEqual(['padding: 10.5px 44.5px 10.5px 14.5px; font-size: 13px;'])
    expect(declarationsOf('.session-selector .p-select')).toContain('height: 34.5px; border-radius: 4.875px; font-size: 13px;')
    expect(declarationsOf('.layout-chat-wrapper__close.layout-chat-wrapper__close')).toContain('width: 30px; height: 30px; font-size: 18px; color: var(--p-text-muted-color);')
  })

  it('raises its own weight instead of using !important', () => {
    expect(css.replace(/\/\*[\s\S]*?\*\//g, '')).not.toContain('!important')
  })
})

describe('the selector list', () => {
  const css = read('facade-src', 'host', '35-chat-selector-overlay.css').replace(/\/\*[\s\S]*?\*\//g, '')

  it('is sized for the 13px root, with the one !important being the inline max-height', () => {
    expect(css.match(/!important/g)).toHaveLength(1)
    expect(css).toMatch(/\.p-select-list-container \{\s*max-height: 182px !important;/)
    expect(css).toMatch(/\.p-select-option \{\s*padding: 6\.5px 9\.75px;\s*\}/)
  })
})

describe('the chat menus', () => {
  const rules = rulesOf(read('facade-src', 'host', '36-chat-menus.css'))
  const declarationsOf = (selector: string) => rules.find(rule => rule.selectors.join() === selector)?.declarations

  it('zooms the content to the 13px root and leaves the positioned menu unzoomed', () => {
    expect(declarationsOf(`${MENUS} > *`)).toBe('zoom: 0.8125;')
    expect(rules.filter(rule => rule.declarations.includes('zoom'))).toHaveLength(1)
  })

  it('is 169px wide, 13rem at the 13px root, even when its chip is wider', () => {
    expect(declarationsOf(MENUS)).toBe('width: 169px; min-width: 169px !important;')
  })

  it('keeps the 400px list height and the search font through the zoom', () => {
    expect(declarationsOf(`${MENUS} .p-menu-list`)).toBe('max-height: calc(400px / 0.8125);')
    expect(declarationsOf(`${MENUS} .p-inputtext`)).toBe('font-size: 1rem;')
  })

  it('moves only the menus under a chip up by the chip\'s unzoomed excess height', () => {
    expect(declarationsOf(CHIP_MENUS)).toBe('margin-top: calc(-28px * (1 - 0.8125));')
  })
})

describe('the chat tab', () => {
  const rules = rulesOf(read('facade-src', 'host', '40-chat-tab.css'))
  const tab = '[data-wippy-floating] .wippy-panel-tab.wippy-panel-tab--right'

  it('stays inside the window on touch, narrow on pointer rest, and expands on hover or focus', () => {
    expect(rules.find(rule => rule.media === undefined && rule.selectors.join() === tab)?.declarations)
      .toBe('width: 24px; transform: translateX(24px); transition: width 0.12s ease, transform 0.12s ease;')
    expect(rules.find(rule => rule.media === '(hover: hover)' && rule.selectors.join() === tab)?.declarations)
      .toBe('width: 18px; transform: translateX(30px);')
    expect(rules.find(rule => rule.media === '(hover: hover)' && rule.selectors.join() === `${tab}:hover,${tab}:focus-within`)?.declarations)
      .toBe('width: 40px; transform: translateX(8px);')
  })

  it('sizes the touch base, the hover states and reduced motion explicitly', () => {
    const sized = rules.filter(rule => rule.declarations.includes('width') || rule.declarations.includes('translateX'))

    expect(sized).toHaveLength(4)
    expect(sized.filter(rule => rule.media === undefined)).toHaveLength(2)
    expect(sized.filter(rule => rule.media === '(hover: hover)')).toHaveLength(2)
  })

  it('takes the pointer only where the tab is, not over its whole frame', () => {
    const frame = '.wippy-layout-floating--bare:has(> .wippy-layout-floating__content > .wippy-panel-tab)'

    expect(rules.find(rule => rule.selectors.join() === frame)?.declarations).toBe('pointer-events: none;')
    expect(rules.find(rule => rule.selectors.join() === '.wippy-layout-floating--bare .wippy-panel-tab')?.declarations).toBe('pointer-events: auto;')
  })
})

describe('the bundler', () => {
  const script = read('scripts', 'build-facade-css.mjs')

  it('declares the host bundle with its facade parameter and its delivery', () => {
    expect(script).toMatch(/src: 'host',\s*out: 'host-custom-css\.facade\.generated\.css',\s*param: 'host_custom_css',/)
    expect(script).toContain('the SPA host document only, NOT iframes or shadow roots')
  })

  it('keeps the two bundles it already had', () => {
    expect(script).toMatch(/src: 'custom',\s*out: 'custom-css\.facade\.generated\.css',\s*param: 'custom_css',/)
    expect(script).toMatch(/src: 'children',\s*out: 'children-custom-css\.facade\.generated\.css',\s*param: 'children_custom_css',/)
  })

  it('reports no drift between the sources and the committed bundles', () => {
    const output = execFileSync(process.execPath, [join(appRoot, 'scripts', 'build-facade-css.mjs'), '--check'], {
      cwd: appRoot, encoding: 'utf8',
    })

    expect(output).toContain('facade CSS up to date')
  })
})

describe('the generated host bundle', () => {
  const generated = read('static', 'host-custom-css.facade.generated.css')

  it('says what it is, where it goes and what it is built from', () => {
    expect(generated).toContain('GENERATED')
    expect(generated).toContain('Facade parameter: host_custom_css')
    expect(generated).toContain('Delivered to: the SPA host document only, NOT iframes or shadow roots.')
    expect(generated).toContain(`Assembled from: ${Object.keys(FILES).join(', ')}`)
    for (const file of Object.keys(FILES)) expect(generated).toContain(`/* --- host/${file} --- */`)
  })

  it('has only scoped rules, as many as the sources', () => {
    const rules = rulesOf(generated)
    const expected = Object.keys(FILES).reduce((count, file) => count + rulesOf(read('facade-src', 'host', file)).length, 0)

    expect(rules.length).toBe(expected)
    for (const rule of rules)
      for (const selector of rule.selectors)
        expect([SCOPE, OVERLAY, MENUS, CHIP_MENUS, DRAWER, ...FLOATING].some(root => selector.includes(root)), selector).toBe(true)
  })

  it('does not leak into the bundles that reach iframes and shadow roots', () => {
    for (const name of ['custom-css.facade.generated.css', 'children-custom-css.facade.generated.css']) {
      const css = read('static', name).replace(/\/\*[\s\S]*?\*\//g, '')

      expect(css, name).not.toContain('data-wippy-panel-mount')
      expect(css, name).not.toContain('wippy-host-app')
      expect(css, name).not.toContain('data-wippy-floating')
      expect(css, name).not.toContain('data-wippy-attention')
      expect(css, name).not.toContain('agent-menu')
      expect(css, name).not.toContain('model-menu')
    }
  })
})

describe('theme tokens for the host chat surfaces', () => {
  const tokens = JSON.parse(read('static', 'css-variables.facade.json')) as Record<string, any>
  const dark = tokens['@dark'] as Record<string, string>

  it('colours the edge tab in both themes', () => {
    for (const name of ['--wippy-panel-tab-bg', '--wippy-panel-tab-border', '--wippy-panel-tab-color', '--wippy-panel-tab-color-hover']) {
      expect(typeof tokens[name], `light ${name}`).toBe('string')
      expect(typeof dark[name], `dark ${name}`).toBe('string')
      expect(dark[name]).not.toBe(tokens[name])
    }
  })

  it('gives the tab the old flap shadow, once for both themes', () => {
    expect(tokens['--wippy-panel-tab-shadow']).toBe('0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)')
    expect(dark).not.toHaveProperty('--wippy-panel-tab-shadow')
  })

  it('makes the drawer and modal follow the content tokens in the dark theme', () => {
    expect(dark['--wippy-layout-drawer-bg']).toBe('var(--p-content-background)')
    expect(dark['--wippy-layout-drawer-fg']).toBe('var(--p-text-color)')
    expect(dark['--wippy-layout-modal-bg']).toBe('var(--p-content-background)')
    expect(dark['--wippy-layout-modal-fg']).toBe('var(--p-text-color)')
  })

  it('leaves the light drawer to the host default, which already matches the sidebar', () => {
    expect(tokens).not.toHaveProperty('--wippy-layout-drawer-bg')
    expect(tokens).not.toHaveProperty('--wippy-layout-drawer-fg')
  })
})
