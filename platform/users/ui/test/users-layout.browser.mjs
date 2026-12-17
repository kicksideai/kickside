// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const ADMIN = 'host:administrators'
const scopes = [
  { id: ADMIN, label: 'Administrator' },
  { id: 'host:members', label: 'Member' },
  ...['Billing', 'Support', 'Catalog editors with a very long role name', 'Reviewers', 'Auditors'].map((label, index) => ({ id: `host:r${index}`, label })),
]
const created_at = '2026-12-06T10:00:00Z'
const account = (id, full_name, email, groups, extra = {}) => ({
  user_id: id, full_name, email, status: 'active', security_groups: groups, created_at, ...extra,
})
const people = [
  account('a', 'Riley Chen', 'riley@example.test', ['host:members']),
  account('b', 'Sam Admin', 'sam@example.test', [ADMIN]),
  account('c', 'Kim Many Roles', 'kim@example.test', ['host:members', 'host:r0', 'host:r1', 'host:r2', 'host:r3', ADMIN]),
  account('d', 'Alexandria Catherine Montgomery-Wellington-Featherstonehaugh the Third', 'alexandria.catherine.montgomery.wellington.featherstonehaugh@a-very-long-company-domain.example.test', ['host:members']),
  account('e', 'Inactive Person', 'inactive@example.test', ['host:members'], { status: 'inactive' }),
  account('f', 'No Roles', 'none@example.test', []),
]
const bots = [
  account('g', 'Release bot', 'g@bots.invalid', ['host:r0'], { bot_account: true }),
  account('h', 'Admin bot', 'h@bots.invalid', [ADMIN, 'host:members', 'host:r1'], { bot_account: true }),
  account('i', 'Retired bot', 'i@bots.invalid', ['host:members'], { bot_account: true, status: 'inactive' }),
]
const [facadeCss, themeCss] = await Promise.all([
  readFile(new URL('../../../../app/static/custom-css.facade.generated.css', import.meta.url), 'utf8'),
  readFile(new URL('../node_modules/@wippy-fe/theme/theme-config.css', import.meta.url), 'utf8'),
])
const shots = process.env.USERS_LAYOUT_SHOTS

let server
let browser
let base

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    resolve: { dedupe: ['@iconify/vue', 'vue'] },
    optimizeDeps: {
      entries: ['test/users-layout.html'],
      include: ['vue', '@iconify/vue', '@wippy-fe/proxy', '@wippy-fe/webcomponent-vue', '@wippy-fe/theme/primevue-plugin',
        'primevue/config', 'primevue/datatable', 'primevue/column', 'primevue/tag', 'primevue/button', 'primevue/dialog'],
    },
    server: { host: '127.0.0.1' },
  })
  await server.listen()
  base = server.resolvedUrls.local[0]
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
  if (shots) await mkdir(shots, { recursive: true })
})

after(async () => {
  await browser?.close()
  await server?.close()
})

async function open(page, { manager, dark, tab }) {
  await page.route('**/api/v1/users/assignable-scopes', route => route.fulfill({
    json: { success: true, scopes, administrator_role: ADMIN, can_manage_administrators: !manager },
  }))
  await page.route('**/api/v1/users/bots', route => route.fulfill({ json: { success: true, users: bots } }))
  await page.route('**/api/v1/users', route => route.fulfill({ json: { success: true, users: people } }))
  await page.route('**/assets/tailwind.css', async route => {
    const response = await page.request.get(new URL('test/users-host.css?direct', base).href)
    await route.fulfill({ response })
  })
  await page.route('**/assets/theme-config.css', route => route.fulfill({ body: themeCss, contentType: 'text/css' }))
  await page.route('**/test/theme.css*', route => route.fulfill({ body: themeCss, contentType: 'text/css' }))
  await page.route('**/test/facade.css*', route => route.fulfill({ body: facadeCss, contentType: 'text/css' }))
  await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light' })
  await page.goto(new URL('test/users-layout.html', base).href)
  await page.waitForFunction(() => document.querySelector('kickside-users')?.shadowRoot
    ?.querySelectorAll('style[role="@wippy-fe/host-css"]').length >= 1)
  const root = page.locator('kickside-users')
  if (tab === 'bots') await root.getByRole('tab', { name: 'Bots' }).click()
  await root.locator('.ku-list tbody tr').first().waitFor()
  await page.evaluate(() => document.fonts.ready)
}

// Measures every row and column in the shadow root. Rectangles are viewport-relative.
function measure() {
  const host = document.querySelector('kickside-users').shadowRoot
  const rect = element => element.getBoundingClientRect()
  const table = host.querySelector('.ku-list')
  const card = rect(table)
  const headers = Array.from(host.querySelectorAll('.ku-list thead th'))
  const rows = Array.from(host.querySelectorAll('.ku-list tbody tr'))
  const lines = element => {
    const range = document.createRange()
    range.selectNodeContents(element)
    return new Set(Array.from(range.getClientRects(), box => Math.round(box.top))).size
  }
  const columns = headers.map((header, index) => {
    const head = rect(header.querySelector('.p-datatable-column-header-content') ?? header)
    return {
      headerLeft: head.left,
      headerPad: parseFloat(getComputedStyle(header).paddingLeft),
      cellLeft: rows.map(row => {
        const cell = row.children[index]
        const content = cell.firstElementChild
        return { cell: rect(cell).left, content: content ? rect(content).left : null }
      }),
    }
  })
  const rowData = rows.map(row => {
    const box = rect(row)
    const cells = Array.from(row.children, cell => {
      const content = cell.firstElementChild
      const inner = content ? rect(content) : rect(cell)
      return {
        centre: (inner.top + inner.bottom) / 2,
        wraps: cell.scrollHeight > cell.clientHeight + 1,
        chips: Array.from(cell.querySelectorAll('.p-tag'), chip => ({ top: rect(chip).top, height: rect(chip).height, font: getComputedStyle(chip).fontSize })),
        chipLines: new Set(Array.from(cell.querySelectorAll('.p-tag'), chip => Math.round(rect(chip).top))).size,
        textLines: Array.from(cell.querySelectorAll('.ku-name, .ku-email, .ku-date'), item => lines(item)),
        right: content ? rect(content).right : null,
        border: getComputedStyle(cell).borderBottomWidth,
      }
    })
    return { height: box.height, centre: (box.top + box.bottom) / 2, cells }
  })
  const head = rect(host.querySelector('.ku-list thead tr'))
  return {
    card: { left: card.left, right: card.right, scrollWidth: table.scrollWidth, clientWidth: table.clientWidth },
    head: { height: head.height },
    columns, rows: rowData,
    pad: parseFloat(getComputedStyle(host.querySelector('.ku-list')).getPropertyValue('--kx-card-pad')),
    paddings: headers.concat(rows.flatMap(row => Array.from(row.children))).map(cell => {
      const style = getComputedStyle(cell)
      return [parseFloat(style.paddingLeft), parseFloat(style.paddingRight)]
    }),
    actionsHeaderRight: rect(headers.at(-1).querySelector('.p-datatable-column-header-content')).right,
  }
}

for (const manager of [true, false]) {
  for (const tab of ['users', 'bots']) {
    for (const [dark, width] of [[false, 360], [false, 768], [false, 1600], [true, 1600], [true, 360]]) {
      const label = `${manager ? 'manager' : 'administrator'} ${tab} ${dark ? 'dark' : 'light'} ${width}px`
      test(`The ${tab} list keeps equal rows on one line for a ${label}`, async () => {
        const page = await browser.newPage({ viewport: { width, height: 900 } })
        try {
          await open(page, { manager, dark, tab })
          if (shots) await page.screenshot({ path: `${shots}/${label.replaceAll(' ', '-')}.png` })
          const m = await page.evaluate(measure)
          const heights = m.rows.map(row => row.height)
          assert(Math.max(...heights) - Math.min(...heights) <= 0.5, `rows have equal height: ${heights}`)
          assert(m.head.height < heights[0], 'the header row is lower than a body row')
          for (const row of m.rows) {
            for (const cell of row.cells) {
              assert(Math.abs(cell.centre - row.centre) <= 0.5 || cell.chips.length === 0 && cell.textLines.length === 0,
                `cell content is centred in its row: ${cell.centre} vs ${row.centre}`)
              assert.equal(cell.wraps, false, 'no cell wraps')
              assert.equal(cell.chipLines <= 1, true, 'chips share one line')
              assert(cell.textLines.every(count => count <= 1), 'text stays on one line')
            }
          }
          const chipHeights = new Set(m.rows.flatMap(row => row.cells.flatMap(cell => cell.chips.map(chip => `${chip.height}/${chip.font}`))))
          assert.equal(chipHeights.size, 1, `one chip height and font: ${[...chipHeights]}`)
          const flat = m.paddings.flat()
          assert(flat.every(value => Math.abs(value - m.pad) <= 0.5), `every cell has the card padding: ${flat}`)
          for (const [index, column] of m.columns.entries()) {
            assert(Math.abs(column.headerLeft - (column.cellLeft[0].cell + column.headerPad)) <= 0.5,
              `column ${index} header starts at the cell padding`)
            if (index === 0) assert(Math.abs(column.headerLeft - (m.card.left + 1 + m.pad)) <= 0.5, `the first column sits on the card padding: ${column.headerLeft} vs ${m.card.left} + ${m.pad}`)
            const lefts = column.cellLeft.map(entry => entry.content).filter(value => value !== null)
            assert(Math.max(...lefts) - Math.min(...lefts) <= 0.5, `column ${index} content shares one left edge: ${lefts}`)
            if (index > 0 && index < m.columns.length - 1) {
              assert(Math.abs(lefts[0] - column.headerLeft) <= 0.5, `column ${index} content starts at the header text`)
            }
          }
          const rights = m.rows.map(row => row.cells.at(-1).right)
          assert(Math.max(...rights) - Math.min(...rights) <= 0.5, `buttons and locks end on one edge: ${rights}`)
          assert(Math.abs(m.actionsHeaderRight - rights[0]) <= 0.5, 'the Actions header is right-aligned over the buttons')
          assert.equal(m.rows.at(-1).cells[0].border, '0px', 'no double line under the last row')
          if (width >= 1600) assert(m.card.scrollWidth <= m.card.clientWidth + 1, 'no horizontal scroll at 1600 px')
          if (shots) await page.screenshot({ path: `${shots}/${label.replaceAll(' ', '-')}.png` })
        } finally {
          await page.close()
        }
      })
    }
  }
}

test('The row of a person with six roles shows two chips and a +N chip', async () => {
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  try {
    await open(page, { manager: false, dark: false, tab: 'users' })
    const row = page.locator('kickside-users').locator('.ku-list tbody tr', { hasText: 'Kim Many Roles' })
    const chips = row.locator('td').nth(2).locator('.p-tag')
    assert.deepEqual(await chips.allTextContents(), ['Administrator', 'Member', '+4'])
    assert.equal(await chips.last().getAttribute('title'), 'Billing, Support, Catalog editors with a very long role name, Reviewers')
    if (shots) await row.screenshot({ path: `${shots}/six-roles-row.png` })
  } finally {
    await page.close()
  }
})
