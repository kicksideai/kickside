// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { mount, flushPromises, type VueWrapper } from '@vue/test-utils'
import { TestPreviewWorker } from '../preview/testWorker'
import { ROWS_PER_PAGE } from '../preview/protocol'
import RenderMarkdown from './RenderMarkdown.vue'

const source = ref('')
const theme = vi.hoisted(() => ({ handlers: new Set<(mode: string) => void>() }))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn() },
  on: (_topic: string, handler: (mode: string) => void) => { theme.handlers.add(handler); return () => { theme.handlers.delete(handler) } },
}))
// Draws a node with the colours it was initialized with, as Mermaid writes them into its SVG.
const drawn = vi.hoisted(() => ({ surface: '', ink: '', variables: {} as Record<string, string> }))
vi.mock('mermaid', () => ({ default: {
  initialize: ({ themeVariables }: { themeVariables: Record<string, string> }) => { drawn.surface = themeVariables.primaryColor; drawn.ink = themeVariables.lineColor; drawn.variables = themeVariables },
  render: async (id: string, source: string) => {
    if (source.includes('broken')) throw new Error('Parse error')
    return { svg: `<svg id="${id}" data-surface="${drawn.surface}" data-ink="${drawn.ink}"><title>${source.trim()}</title></svg>` }
  },
} }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => ref({ source: source.value }) }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))

function table(name: string, columns: number, rows: number): string {
  const header = Array.from({ length: columns }, (_, c) => `${name} h${c + 1}`)
  const body = Array.from({ length: rows }, (_, r) =>
    `| ${Array.from({ length: columns }, (_, c) => `${name} r${r + 1}c${c + 1}`).join(' | ')} |`)
  return [`| ${header.join(' | ')} |`, `|${' --- |'.repeat(columns)}`, ...body].join('\n')
}

async function render(markdown: string): Promise<VueWrapper> {
  source.value = markdown
  view = mount(RenderMarkdown, { attachTo: document.body })
  await settle()
  return view
}

async function settle() {
  for (let i = 0; i < 5; i++) await flushPromises()
}

function rowsOf(element: Element): string[] {
  return [...element.querySelectorAll('tbody tr')].map(row => row.querySelector('td')?.textContent ?? '')
}

let view: VueWrapper | undefined
beforeEach(() => { vi.stubGlobal('Worker', TestPreviewWorker) })
afterEach(() => { view?.unmount(); view = undefined; vi.unstubAllGlobals() })

it('renders small tables in place between their paragraphs without a pager', async () => {
  const shapes: Array<[string, number, number]> = [['A', 2, 7], ['B', 3, 9], ['C', 3, 6], ['D', 2, 2]]
  const markdown = shapes.map(([name, columns, rows]) => `Before ${name}.\n\n${table(name, columns, rows)}\n`).join('\n') + '\nThe end.'
  const page = await render(markdown)

  expect(page.findAll('.preview-pager')).toHaveLength(0)
  expect(page.findAll('nav')).toHaveLength(0)
  const flow = [...page.element.querySelectorAll('.md p, .md table')]
    .map(node => node.tagName === 'P' ? node.textContent : `table:${node.querySelector('th')?.textContent}`)
  expect(flow).toEqual([
    'Before A.', 'table:A h1', 'Before B.', 'table:B h1', 'Before C.', 'table:C h1', 'Before D.', 'table:D h1', 'The end.',
  ])
  const tables = page.findAll('.md table')
  shapes.forEach(([name, columns, rows], i) => {
    expect(tables[i].findAll('thead th')).toHaveLength(columns)
    expect(rowsOf(tables[i].element)).toEqual(Array.from({ length: rows }, (_, r) => `${name} r${r + 1}c1`))
    expect(tables[i].find(`tbody tr:last-child td:last-child`).text()).toBe(`${name} r${rows}c${columns}`)
  })
})

it('places the pager of a table larger than one page with that table only', async () => {
  const page = await render(`Intro.\n\n${table('S', 2, 3)}\n\n## Inventory\n\n${table('L', 2, ROWS_PER_PAGE + 5)}\n\nOutro.`)

  const pagers = page.findAll('.preview-pager')
  expect(pagers).toHaveLength(1)
  const pager = pagers[0].element
  expect(pager.getAttribute('aria-label')).toBe('Table 2 pages')
  expect(pager.textContent).toContain(`Rows 1–${ROWS_PER_PAGE} of ${ROWS_PER_PAGE + 5}`)
  const tables = [...page.element.querySelectorAll('.md table')]
  expect(tables.map(node => node.getAttribute('aria-label'))).toEqual(['Table 1', 'Table 2'])
  const order = (a: Node, b: Node) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
  const heading = page.get('.md h2').element
  expect(order(tables[0], heading)).toBeTruthy()
  expect(order(heading, pager)).toBeTruthy()
  expect(order(pager, tables[1])).toBeTruthy()
  expect(pager.parentElement).toBe(tables[1].closest('.md-table'))
})

it('pages one table without touching the others and keeps the pager control in place', async () => {
  const total = ROWS_PER_PAGE * 2 + 5
  const page = await render(`${table('X', 2, total)}\n\nBetween.\n\n${table('Y', 2, total)}`)

  const next = page.get('button[aria-label="Table 1 next rows"]')
  ;(next.element as HTMLButtonElement).focus()
  await next.trigger('click')
  await settle()

  const [first, second] = [...page.element.querySelectorAll('.md table')]
  expect(rowsOf(first)).toEqual(Array.from({ length: ROWS_PER_PAGE }, (_, r) => `X r${ROWS_PER_PAGE + r + 1}c1`))
  expect(rowsOf(second)[0]).toBe('Y r1c1')
  expect(rowsOf(second)).toHaveLength(ROWS_PER_PAGE)
  expect(next.element.isConnected).toBe(true)
  expect(document.activeElement).toBe(next.element)
  expect(page.get('input[aria-label="Table 1 row page"]').element).toHaveProperty('value', '2')
  expect(page.get('input[aria-label="Table 2 row page"]').element).toHaveProperty('value', '1')
})

describe('a diagram on a page whose scheme changes', () => {
  const fence = (source: string) => `Before.\n\n\`\`\`mermaid\n${source}\n\`\`\`\n`
  const media = { listeners: new Set<() => void>() }

  const sheet = document.createElement('style')

  function paint(surface: string, ink: string) {
    sheet.textContent = `.md-mermaid { --p-content-background: ${surface}; color: ${ink}; }`
  }
  const colours = (page: VueWrapper) => {
    const svg = page.get('.md-mermaid svg')
    return [svg.attributes('data-surface'), svg.attributes('data-ink')]
  }

  beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
      addEventListener: (_: string, listener: () => void) => { media.listeners.add(listener) },
      removeEventListener: (_: string, listener: () => void) => { media.listeners.delete(listener) },
    }))
    document.head.append(sheet)
    paint('#ffffff', 'rgb(29, 33, 41)')
  })
  afterEach(() => { sheet.remove(); media.listeners.clear(); theme.handlers.clear() })

  it.each([
    ['the system scheme', () => { for (const listener of media.listeners) listener() }],
    ['the theme mode of the app', () => { for (const handler of theme.handlers) handler('dark') }],
  ])('is drawn again in the new colours when %s changes, in both directions', async (_name, change) => {
    const page = await render(fence('graph LR; A --- B'))
    expect(colours(page)).toEqual(['#ffffff', 'rgb(29, 33, 41)'])

    paint('#0c0e12', 'rgb(201, 209, 217)')
    change()
    await settle()
    expect(colours(page)).toEqual(['#0c0e12', 'rgb(201, 209, 217)'])
    expect(page.get('.md-mermaid title').text()).toBe('graph LR; A --- B')

    paint('#ffffff', 'rgb(29, 33, 41)')
    change()
    await settle()
    expect(colours(page)).toEqual(['#ffffff', 'rgb(29, 33, 41)'])
    expect(page.findAll('.md-mermaid svg')).toHaveLength(1)
  })

  const channels = (color: string) => color.startsWith('#')
    ? [1, 3, 5].map(at => Number.parseInt(color.slice(at, at + 2), 16))
    : (color.match(/\d+/g) ?? []).slice(0, 3).map(Number)
  function luminance(color: string) {
    const [r, g, b] = channels(color).map(value => value / 255).map(unit => unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  function contrast(a: string, b: string) {
    const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
    return (high + 0.05) / (low + 0.05)
  }

  describe.each([['light', '#ffffff', 'rgb(64, 64, 64)'], ['dark', '#0c0e12', 'rgb(201, 209, 217)']])('in %s', (_scheme, surface, ink) => {
    it('outlines boxes, groups and notes at 3:1', async () => {
      paint(surface, ink)
      await render(fence('graph LR; A --- B'))
      for (const name of ['primaryBorderColor', 'secondaryBorderColor', 'tertiaryBorderColor', 'noteBorderColor']) {
        expect(contrast(drawn.variables[name], surface), name).toBeGreaterThanOrEqual(3)
      }
    })

    it('gives the slices of a pie eight solid colours that stand out from the page and carry their label', async () => {
      paint(surface, ink)
      await render(fence('pie; "A" : 1'))
      const slices = Array.from({ length: 12 }, (_, at) => drawn.variables[`pie${at + 1}`])
      expect(new Set(slices.slice(0, 8)).size).toBe(8)
      expect(slices.slice(8)).toEqual(slices.slice(0, 4))
      expect(drawn.variables.pieOpacity).toBe('1')
      for (const slice of slices) {
        expect(contrast(slice, surface), `${slice} on the page`).toBeGreaterThanOrEqual(3)
        expect(contrast(slice, drawn.variables.pieSectionTextColor), `the label on ${slice}`).toBeGreaterThanOrEqual(4.5)
      }
    })
  })

  it('that cannot be drawn keeps its source and one note', async () => {
    const page = await render(fence('broken'))
    for (const listener of media.listeners) listener()
    await settle()
    expect(page.get('.md-mermaid').text()).toContain('broken')
    expect(page.findAll('.md-mermaid-error')).toHaveLength(1)
  })

  it('stops listening when it leaves the page', async () => {
    const page = await render(fence('graph LR; A --- B'))
    expect([media.listeners.size, theme.handlers.size]).toEqual([1, 1])
    page.unmount()
    expect([media.listeners.size, theme.handlers.size]).toEqual([0, 0])
  })
})
