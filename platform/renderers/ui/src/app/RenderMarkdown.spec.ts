// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { mount, flushPromises, type VueWrapper } from '@vue/test-utils'
import { TestPreviewWorker } from '../preview/testWorker'
import { ROWS_PER_PAGE } from '../preview/protocol'
import RenderMarkdown from './RenderMarkdown.vue'

const mermaid = vi.hoisted(() => ({
  initialize: vi.fn(),
  render: vi.fn(),
}))
vi.mock('mermaid', () => ({ default: mermaid }))

const source = ref('')
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))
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
beforeEach(() => {
  vi.stubGlobal('Worker', TestPreviewWorker)
  mermaid.initialize.mockReset()
  mermaid.render.mockReset()
  mermaid.render.mockImplementation(async (_id: string, diagram: string) => ({
    svg: `<svg data-source="${diagram.split('\n')[0]}"></svg>`,
  }))
})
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

it('renders a Mermaid fence with strict security and automatic start disabled', async () => {
  const page = await render('# Plan\n\n```mermaid\ngantt\n  title Plan\n```')
  expect(mermaid.initialize).toHaveBeenCalledWith(expect.objectContaining({
    startOnLoad: false, securityLevel: 'strict',
  }))
  expect(mermaid.render).toHaveBeenCalledWith(expect.any(String), 'gantt\n  title Plan\n')
  expect(page.get('.md-mermaid svg').attributes('data-source')).toBe('gantt')
})

it('uses the host text and surface colors for diagrams', async () => {
  const styles = document.createElement('style')
  styles.textContent = '.md-mermaid { color: rgb(30, 41, 59); --p-content-background: #f8fafc; --p-content-border-color: #cbd5e1; }'
  document.head.appendChild(styles)
  try {
    await render('```mermaid\ngraph TD; A-->B\n```')
    expect(mermaid.initialize).toHaveBeenCalledWith(expect.objectContaining({
      theme: 'base', themeVariables: expect.objectContaining({
        primaryColor: '#f8fafc', primaryTextColor: 'rgb(30, 41, 59)', lineColor: 'rgb(30, 41, 59)',
      }),
    }))
  } finally {
    styles.remove()
  }
})

it('keeps the diagram source and shows the reason when rendering fails', async () => {
  mermaid.render.mockRejectedValueOnce(new Error('Parse error on line 1'))
  const page = await render('```mermaid\nnot a diagram\n```')
  expect(page.find('.md-mermaid svg').exists()).toBe(false)
  expect(page.get('.md-mermaid').text()).toContain('not a diagram')
  expect(page.get('.md-mermaid-error').text()).toContain('Parse error on line 1')
})
