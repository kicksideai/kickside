// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Real Chromium geometry & interaction regression suite for KickSide Workflows UI.
// Mounts the REAL compiled Vue WebComponents (<kickside-workflow-builder>,
// <kickside-run-state>, <kickside-workflow-embed>, <kickside-component-workflows>,
// <kickside-workflow-setup>) with mocked HTTP API routes and real host facade +
// theme CSS in both Light and Dark themes, asserting:
//   1. Symmetric horizontal padding on real rendered dialogs, panels, cards & menus
//   2. Zero horizontal overflow on real rendered surfaces
//   3. Zero invalid/clipped bounding rects
//   4. Zero overlapping sibling interactive controls & consistent sibling heights/radii
//   5. Real interactive nodeMenu clamping and Escape-closes-menu-before-selection
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const [rawFacadeCss, themeCss] = await Promise.all([
  readFile(new URL('../../../../app/static/custom-css.facade.generated.css', import.meta.url), 'utf8'),
  readFile(new URL('../node_modules/@wippy-fe/theme/theme-config.css', import.meta.url), 'utf8'),
])
// Strip app-main font-face rules whose .woff2 assets are only emitted by `make build MOD=app-main`.
const facadeCss = rawFacadeCss.replace(/@font-face\s*\{[^}]*\}/g, '')

let server
let browser
let base

function resolveExecutablePath() {
  if (process.env.CHROMIUM_EXECUTABLE_PATH) return process.env.CHROMIUM_EXECUTABLE_PATH
  for (const candidate of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (existsSync(candidate)) return candidate
  }
  return undefined
}

const WF_ID = 'wf-geom-001'
const RUN_ID = 'run-geom-88444c66'

const MOCK_WORKFLOWS = [
  {
    id: WF_ID,
    title: 'Invoice Triage',
    status: 'published',
    labels: ['finance'],
    group_id: 'grp-1',
    group_name: 'Finance',
    group_color: 'blue',
    description: 'Routes incoming invoices for approval.',
    updated_at: '2026-12-01T10:00:00Z',
    node_count: 4,
    run_count: 24,
    head_seq: 5,
    published_version: 2,
    published_def_seq: 4,
    has_draft_changes: true,
    breadcrumb: 'Finance',
    parent_name: 'Finance',
    last_run: {
      run_id: RUN_ID,
      status: 'completed',
      started_at: '2026-12-01T09:58:00Z',
      finished_at: '2026-12-01T09:58:02Z',
    },
    preview: {
      n: 4,
      e: 3,
      nodes: [
        { id: 'start', k: 'trigger', l: 'Start', x: 50, y: 10 },
        { id: 'step-a', k: 'action', l: 'Screen Invoice', x: 50, y: 40 },
        { id: 'step-b', k: 'review', l: 'Approve Expense', x: 50, y: 70 },
        { id: 'finish', k: 'end', l: 'Finish', x: 50, y: 95 },
      ],
      edges: [[0, 1], [1, 2], [2, 3]],
    },
  },
]

const MOCK_STATE = {
  workflow_id: WF_ID,
  title: 'Invoice Triage',
  head_seq: 5,
  definition_edit_seq: 5,
  can_undo: true,
  can_redo: false,
  published_version: 2,
  nodes: [
    { id: 'start', kind: 'start', title: 'Start', pinned: true, config: {} },
    { id: 'step-a', kind: 'block', title: 'Screen Invoice', ref: 'test:block.screen', config: {} },
    { id: 'step-b', kind: 'block', title: 'Approve Expense', ref: 'test:block.review', config: {} },
    { id: 'finish', kind: 'finish', title: 'Finish', pinned: true, config: {} },
  ],
  edges: [
    { id: 'edge-1', source_id: 'start', target_id: 'step-a' },
    { id: 'edge-2', source_id: 'step-a', target_id: 'step-b' },
    { id: 'edge-3', source_id: 'step-b', target_id: 'finish' },
  ],
  notes: [],
  layout: {
    direction: 'TB',
    positions: {
      start: { x: 180, y: 40 },
      'step-a': { x: 180, y: 200 },
      'step-b': { x: 180, y: 380 },
      finish: { x: 180, y: 560 },
    },
  },
  labels: ['finance'],
}

const MOCK_BLOCKS = [
  {
    id: 'test:block.screen',
    label: 'Screen Invoice',
    category: 'Automation',
    description: 'Screens incoming invoice fields.',
    icon: 'tabler:bolt',
  },
  {
    id: 'test:block.review',
    label: 'Approve Expense',
    category: 'Human',
    description: 'Sends an approval task to Inbox.',
    icon: 'tabler:inbox',
    waits: true,
  },
]

const MOCK_RUNS = [
  {
    run_id: RUN_ID,
    flow_ref: { kind: 'flow', id: WF_ID, version: 2 },
    status: 'completed',
    started_at: '2026-12-01T09:58:00Z',
    finished_at: '2026-12-01T09:58:02Z',
    dataflow_id: 'df-geom-1',
  },
]

const MOCK_VERSIONS = [
  { version: 2, def_seq: 4, created_at: '2026-12-01T09:00:00Z', created_by: 'admin' },
  { version: 1, def_seq: 2, created_at: '2026-11-30T09:00:00Z', created_by: 'admin' },
]

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    logLevel: 'error',
    server: { host: '127.0.0.1' },
  })
  await server.listen()
  base = server.resolvedUrls.local[0]
  const executablePath = resolveExecutablePath()
  browser = await chromium.launch(executablePath ? { executablePath } : {})
})

after(async () => {
  await browser?.close()
  await server?.close()
})

async function installRoutes(page) {
  await page.route('**/test/theme.css*', (route) => route.fulfill({ body: themeCss, contentType: 'text/css' }))
  await page.route('**/test/facade.css*', (route) => route.fulfill({ body: facadeCss, contentType: 'text/css' }))
  await page.route('**/assets/theme-config.css*', (route) => route.fulfill({ body: themeCss, contentType: 'text/css' }))
  await page.route('**/assets/iframe.css*', (route) => route.fulfill({ body: facadeCss, contentType: 'text/css' }))
  await page.route('**/assets/data-content.css*', (route) => route.fulfill({ body: '', contentType: 'text/css' }))
  await page.route('**/favicon.ico', (route) => route.fulfill({ status: 204, body: '' }))
  await page.route('**/assets/tailwind.css*', async (route) => {
    const response = await page.request.get(new URL('test/workflows-host.css?direct', base).href)
    const primeCss = await response.text()
    await route.fulfill({ body: `${primeCss}\n${facadeCss}`, contentType: 'text/css' })
  })
  await page.route('**/api/v1/**', (route) => {
    const url = new URL(route.request().url())
    const path = url.pathname

    if (path === '/api/v1/user/me' || path === '/api/v1/users/me') {
      return route.fulfill({
        json: {
          success: true,
          id: 'user-geom-1',
          user_id: 'user-geom-1',
          user: { id: 'user-geom-1', user_id: 'user-geom-1', email: 'geom@example.test', full_name: 'Geometry Tester' },
        },
      })
    }

    if (path === '/api/v1/workflow-groups') {
      return route.fulfill({
        json: {
          success: true,
          groups: [{ id: 'grp-1', name: 'Finance', color: 'blue', sort_order: 1, workflow_count: 1 }],
          ungrouped_count: 0,
        },
      })
    }
    if (path === '/api/v1/workflows/blocks') {
      return route.fulfill({ json: { success: true, blocks: MOCK_BLOCKS } })
    }
    if (path === `/api/v1/workflows/${WF_ID}/state`) {
      return route.fulfill({ json: { success: true, state: MOCK_STATE } })
    }
    if (path === `/api/v1/workflows/${WF_ID}/versions`) {
      return route.fulfill({ json: { success: true, versions: MOCK_VERSIONS } })
    }
    if (path.startsWith(`/api/v1/workflows/${WF_ID}/versions/`)) {
      return route.fulfill({
        json: {
          success: true,
          version: { version: 2, def_seq: 4, created_at: '2026-12-01T09:00:00Z', interface: null, input_schema: null },
        },
      })
    }
    if (path === `/api/v1/workflows/${WF_ID}/runs`) {
      return route.fulfill({ json: { success: true, runs: MOCK_RUNS } })
    }
    if (path === `/api/v1/workflows/${WF_ID}/runs/${RUN_ID}`) {
      return route.fulfill({
        json: {
          success: true,
          run: MOCK_RUNS[0],
          nodes: [
            {
              engine_node_id: 'eng-a',
              def_node_id: 'step-a',
              type: 'block',
              status: 'completed',
              title: 'Screen Invoice',
              started_at: '2026-12-01T09:58:00.000Z',
              updated_at: '2026-12-01T09:58:00.142Z',
            },
          ],
          execution: { dataflow_id: 'df-geom-1' },
        },
      })
    }
    if (path.endsWith('/events')) {
      return route.fulfill({
        json: {
          success: true,
          timeline: {
            events: [
              { seq: 1, source: 'flow_run', type: 'flow.started', occurred_at: '2026-12-01T09:58:00Z' },
              { seq: 2, source: 'engine', type: 'node.updated', engine_node_id: 'eng-a', occurred_at: '2026-12-01T09:58:01Z', raw: { status: 'completed' } },
            ],
            count: 2,
            limit: 100,
            offset: 0,
            next_offset: null,
          },
        },
      })
    }
    if (path.includes('/nodes/') && path.endsWith('/data')) {
      return route.fulfill({
        json: {
          success: true,
          data: [
            { type: 'node.input', content: { invoiceId: 'INV-100' }, created_at: '2026-12-01T09:58:00Z' },
            { type: 'node.output', content: { approved: true }, created_at: '2026-12-01T09:58:01Z' },
          ],
        },
      })
    }
    if (path === '/api/v1/workflows' || path === '/api/v1/workflows/published') {
      return route.fulfill({ json: { success: true, workflows: MOCK_WORKFLOWS, next_offset: null } })
    }
    if (path.includes('/run-state') || (path.startsWith('/api/v1/workflow-runs/') && path.endsWith('/state'))) {
      return route.fulfill({
        json: {
          success: true,
          state: {
            dataflow_id: 'df-geom-1',
            run_id: RUN_ID,
            workflow_id: WF_ID,
            title: 'Expense Approval',
            status: 'waiting',
            started_at: '2026-12-01T09:58:00Z',
            counts: { total: 2, done: 1, failed: 0, running: 1 },
            steps: [
              { id: 'step-a', title: 'Screen Invoice', kind: 'block', status: 'completed', duration_ms: 142 },
              { id: 'step-b', title: 'Approve Expense', kind: 'block', status: 'waiting', answer_route: '/inbox/workflow-decision:df-1:sig-1' },
            ],
            answer_route: '/inbox/workflow-decision:df-1:sig-1',
          },
        },
      })
    }
    if (path.includes('/automations')) {
      return route.fulfill({ json: { success: true, automations: [], types: [], sources: [], sinks: [] } })
    }
    return route.fulfill({ json: { success: true } })
  })
}

function attachErrorGuards(page) {
  const errors = []
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`http ${res.status()}: ${res.url()}`)
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`)
  })
  return errors
}

async function mountRealElement(page, { entry, tag, props = {}, theme = 'light' }) {
  const errors = attachErrorGuards(page)
  await installRoutes(page)
  await page.emulateMedia({ colorScheme: theme })
  const url = new URL('test/workflows-geometry.html', base)
  url.searchParams.set('entry', entry)
  url.searchParams.set('tag', tag)
  url.searchParams.set('theme', theme)
  url.searchParams.set('props', JSON.stringify(props))
  await page.goto(url.href, { waitUntil: 'networkidle' })
  await page.waitForFunction((tagName) => {
    const el = document.querySelector(tagName)
    return Boolean(el?.shadowRoot && el.shadowRoot.children.length > 0)
  }, tag, { timeout: 15000 })
  return errors
}

function auditElementShadow({ tag: tagName, selectors }) {
  const host = document.querySelector(tagName)
  const root = host?.shadowRoot
  if (!root) return { missingRoot: true }

  const symmetryFailures = []
  const overflowFailures = []
  const rectFailures = []
  const overlapFailures = []
  const consistencyFailures = []

  const symEls = root.querySelectorAll(selectors.sym)
  for (const el of symEls) {
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') continue
    const r = el.getBoundingClientRect()
    if (r.width === 0 && r.height === 0) continue
    const pl = parseFloat(cs.paddingLeft)
    const pr = parseFloat(cs.paddingRight)
    if (Math.abs(pl - pr) > 1) {
      symmetryFailures.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} paddingLeft=${pl} paddingRight=${pr}`)
    }
    if (r.width <= 0 || r.height <= 0) {
      rectFailures.push(`invalid rect on ${el.tagName.toLowerCase()}.${[...el.classList].join('.')}: ${r.width}x${r.height}`)
    }
  }

  for (const el of root.querySelectorAll(selectors.overflow)) {
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') continue
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) {
      overflowFailures.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')}: scrollWidth=${el.scrollWidth} > clientWidth=${el.clientWidth}`)
    }
  }

  for (const groupSel of selectors.siblingGroups || []) {
    for (const group of root.querySelectorAll(groupSel)) {
      const items = [...group.querySelectorAll(':scope > button, :scope > [role="tab"], :scope > [role="menuitem"]')]
        .filter((item) => {
          const cs = getComputedStyle(item)
          const r = item.getBoundingClientRect()
          return cs.display !== 'none' && r.width > 0 && r.height > 0
        })
      const rects = items.map((item) => ({
        rect: item.getBoundingClientRect(),
        radius: getComputedStyle(item).borderRadius,
      }))
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const a = rects[i].rect
          const b = rects[j].rect
          if (a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5) {
            overlapFailures.push(`${groupSel}: sibling ${i} and ${j} overlap`)
          }
        }
      }
      if (rects.length > 1) {
        const heights = rects.map((x) => x.rect.height)
        if (Math.max(...heights) - Math.min(...heights) > 1.5) {
          consistencyFailures.push(`${groupSel}: sibling height mismatch ${heights.map((h) => h.toFixed(1)).join(', ')}`)
        }
        const radii = new Set(rects.map((x) => x.radius))
        if (radii.size > 1) {
          consistencyFailures.push(`${groupSel}: sibling borderRadius mismatch ${[...radii].join(' vs ')}`)
        }
      }
    }
  }

  return {
    missingRoot: false,
    auditedSymCount: symEls.length,
    symmetryFailures,
    overflowFailures,
    rectFailures,
    overlapFailures,
    consistencyFailures,
  }
}

function assertCleanAudit(result, label, minSym = 1) {
  assert.equal(result.missingRoot, false, `${label}: missing shadow root`)
  assert.ok(result.auditedSymCount >= minSym,
    `${label}: expected >= ${minSym} audited elements, got ${result.auditedSymCount}`)
  assert.deepEqual(result.symmetryFailures, [], `${label}: symmetry failures`)
  assert.deepEqual(result.overflowFailures, [], `${label}: overflow failures`)
  assert.deepEqual(result.rectFailures, [], `${label}: invalid rect failures`)
  assert.deepEqual(result.overlapFailures, [], `${label}: sibling overlap failures`)
  assert.deepEqual(result.consistencyFailures, [], `${label}: sibling consistency failures`)
}

for (const theme of ['light', 'dark']) {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 540, height: 900 }]) {
    test(`Real <kickside-workflow-builder> list view maintains crisp geometry (${theme}, ${viewport.width}px)`, async () => {
      const page = await browser.newPage({ viewport })
      try {
        const runtimeErrors = await mountRealElement(page, {
          entry: 'index',
          tag: 'kickside-workflow-builder',
          props: { route: '/' },
          theme,
        })
        const root = page.locator('kickside-workflow-builder')
        await root.locator('.wf-card, .wf-row').first().waitFor({ timeout: 15000 })

        const result = await page.evaluate(auditElementShadow, {
          tag: 'kickside-workflow-builder',
          selectors: {
            sym: '.wf-list-head, .wf-row, .wf-card-body, .wf-card-foot, .wf-active-filters',
            overflow: '.wf-list, .wf-row, .wf-card',
            siblingGroups: [],
          },
        })
        assertCleanAudit(result, `list view (${theme}, ${viewport.width}px)`)
        assert.deepEqual(runtimeErrors, [], `unexpected runtime/console errors on list view (${theme}, ${viewport.width}px)`)
      } finally {
        await page.close()
      }
    })
  }
}

for (const theme of ['light', 'dark']) {
  test(`Real <kickside-workflow-builder> canvas, inspector, nodeMenu/paneMenu clamping, Escape precedence, and dialogs (${theme})`, async () => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    try {
      const runtimeErrors = await mountRealElement(page, {
        entry: 'index',
        tag: 'kickside-workflow-builder',
        props: { route: `/${WF_ID}` },
        theme,
      })

      const root = page.locator('kickside-workflow-builder')
      await root.locator('.wfn').first().waitFor({ timeout: 15000 })

      // 1. Click a real WorkflowNode to open the real NodeConfigPanel inspector.
      const stepNode = root.locator('.wfn', { hasText: 'Screen Invoice' }).first()
      await stepNode.click()
      await root.locator('.wf-panel [role="tablist"]').waitFor({ timeout: 10000 })

      const canvasAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-top, .wf-top-folder, .wf-top-status, .wf-panel-hdr, .wf-ins-tabs, .wf-ins-tab, .wfn-main',
          overflow: '.wf-panel, .wf-top',
          siblingGroups: ['.wf-ins-tabs'],
        },
      })
      assertCleanAudit(canvasAudit, `canvas/toolbar/inspector (${theme})`)

      // 2. Right-click a real WorkflowNode -> real nodeMenu opens INSIDE viewport bounds
      //    and automatically focuses the first enabled menuitem so keyboard navigation works immediately.
      await stepNode.click({ button: 'right' })
      const menu = root.locator('.wf-ctx[role="menu"]')
      await menu.waitFor({ timeout: 5000 })
      const menuBox = await menu.boundingBox()
      assert.ok(menuBox && menuBox.width > 0 && menuBox.height > 0, 'nodeMenu must have a visible bounding box')
      assert.ok(menuBox.x >= 0 && menuBox.x + menuBox.width <= 1280, `nodeMenu clipped horizontally: ${JSON.stringify(menuBox)}`)
      assert.ok(menuBox.y >= 0 && menuBox.y + menuBox.height <= 900, `nodeMenu clipped vertically: ${JSON.stringify(menuBox)}`)

      const menuAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-ctx, .wf-ctx-item',
          overflow: '.wf-ctx',
          siblingGroups: ['.wf-ctx'],
        },
      })
      assertCleanAudit(menuAudit, `nodeMenu (${theme})`)

      // 3. Test real onMenuKeyDown directly on the focused [role="menu"]: ArrowDown -> ArrowUp -> Escape.
      const focusedBefore = await page.evaluate(() => {
        const sr = document.querySelector('kickside-workflow-builder')?.shadowRoot
        return sr?.activeElement?.textContent?.trim() || ''
      })
      assert.ok(focusedBefore.includes('Copy'), `expected Copy focused on nodeMenu open, got: ${focusedBefore}`)
      await page.keyboard.press('ArrowDown')
      const focusedAfterDown = await page.evaluate(() => {
        const sr = document.querySelector('kickside-workflow-builder')?.shadowRoot
        return sr?.activeElement?.textContent?.trim() || ''
      })
      assert.ok(focusedAfterDown.includes('Duplicate'), `expected ArrowDown to focus Duplicate, got: ${focusedAfterDown}`)
      await page.keyboard.press('ArrowUp')
      const focusedAfterUp = await page.evaluate(() => {
        const sr = document.querySelector('kickside-workflow-builder')?.shadowRoot
        return sr?.activeElement?.textContent?.trim() || ''
      })
      assert.ok(focusedAfterUp.includes('Copy'), `expected ArrowUp to focus Copy, got: ${focusedAfterUp}`)

      // Pressing Escape while focus is INSIDE [role="menu"] closes nodeMenu while preserving selection!
      await page.keyboard.press('Escape')
      await menu.waitFor({ state: 'detached', timeout: 5000 })
      assert.equal(await root.locator('.wf-panel [role="tablist"]').isVisible(), true, 'Escape closing nodeMenu must preserve selection')

      // 3b. Real viewport-edge clamping in Chromium: dispatch contextmenu near the bottom-right
      //     viewport corner (1272, 892) on the real mounted VueFlow node and verify nodeMenu
      //     actually clamps inward with >= 8px viewport padding on both axes.
      await page.evaluate(() => {
        const sr = document.querySelector('kickside-workflow-builder')?.shadowRoot
        const vfNode = sr?.querySelector('.vue-flow__node[data-id="step-a"]') || sr?.querySelector('.vue-flow__node')
        if (!vfNode) throw new Error('missing mounted .vue-flow__node for edge-clamp test')
        vfNode.dispatchEvent(new MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
          composed: true,
          button: 2,
          clientX: 1272,
          clientY: 892,
        }))
      })
      await menu.waitFor({ timeout: 5000 })
      const edgeMenuBox = await menu.boundingBox()
      assert.ok(edgeMenuBox && edgeMenuBox.width > 0 && edgeMenuBox.height > 0, 'edge-clamped nodeMenu must render')
      assert.ok(edgeMenuBox.x >= 8 && edgeMenuBox.x + edgeMenuBox.width <= 1280 - 8,
        `edge-clamped nodeMenu violated >=8px horizontal viewport pad: ${JSON.stringify(edgeMenuBox)}`)
      assert.ok(edgeMenuBox.y >= 8 && edgeMenuBox.y + edgeMenuBox.height <= 900 - 8,
        `edge-clamped nodeMenu violated >=8px vertical viewport pad: ${JSON.stringify(edgeMenuBox)}`)
      assert.ok(edgeMenuBox.x <= 1272 - 100 && edgeMenuBox.y <= 892 - 50,
        `expected nodeMenu to clamp inward from (1272, 892), got: ${JSON.stringify(edgeMenuBox)}`)
      await page.keyboard.press('Escape')
      await menu.waitFor({ state: 'detached', timeout: 5000 })

      // 3c. Real paneMenu: right-click empty canvas pane (.vue-flow__pane) and audit geometry + Escape close.
      await page.evaluate(() => {
        const sr = document.querySelector('kickside-workflow-builder')?.shadowRoot
        const pane = sr?.querySelector('.vue-flow__pane')
        if (!pane) throw new Error('missing mounted .vue-flow__pane for paneMenu test')
        pane.dispatchEvent(new MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
          composed: true,
          button: 2,
          clientX: 1270,
          clientY: 888,
        }))
      })
      await menu.waitFor({ timeout: 5000 })
      const paneMenuBox = await menu.boundingBox()
      assert.ok(paneMenuBox && paneMenuBox.width > 0 && paneMenuBox.height > 0, 'paneMenu must render')
      assert.ok(paneMenuBox.x >= 8 && paneMenuBox.x + paneMenuBox.width <= 1280 - 8,
        `paneMenu violated >=8px horizontal viewport pad: ${JSON.stringify(paneMenuBox)}`)
      assert.ok(paneMenuBox.y >= 8 && paneMenuBox.y + paneMenuBox.height <= 900 - 8,
        `paneMenu violated >=8px vertical viewport pad: ${JSON.stringify(paneMenuBox)}`)
      const paneMenuAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-ctx, .wf-ctx-item',
          overflow: '.wf-ctx',
          siblingGroups: ['.wf-ctx'],
        },
      })
      assertCleanAudit(paneMenuAudit, `paneMenu (${theme})`, 3)
      await page.keyboard.press('Escape')
      await menu.waitFor({ state: 'detached', timeout: 5000 })

      // 4. Open real Past runs dialog (MUST find button & MUST audit non-empty Dialog elements; never silently skip!).
      const runsBtn = root.locator('button[aria-label="Past runs"]')
      assert.equal(await runsBtn.count(), 1, 'Past runs toolbar button must exist')
      await runsBtn.click()
      const runsDialog = root.locator('.wf-runs-pop[role="dialog"]')
      await runsDialog.waitFor({ timeout: 5000 })
      const runsDialogAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.p-dialog-header, .p-dialog-content, .wf-runs-colhead, .wf-runs-row',
          overflow: '.p-dialog',
          siblingGroups: ['.p-dialog-footer'],
        },
      })
      assertCleanAudit(runsDialogAudit, `Past runs dialog (${theme})`)

      // 5. Select the real run row -> real RunNodeOutput + RunTimeline render and are audited, then exit run view.
      await runsDialog.locator('.wf-runs-row').first().click()
      await root.locator('.wf-panel--run').waitFor({ timeout: 5000 })
      const runInspectorAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-panel--run .wf-panel-hdr, .wf-panel--run .wf-panel-how',
          overflow: '.wf-panel--run',
          siblingGroups: [],
        },
      })
      assertCleanAudit(runInspectorAudit, `RunNodeOutput inspector (${theme})`)
      await root.locator('button.wf-run-notice-action').click()
      await root.locator('.wf-panel--run').waitFor({ state: 'detached', timeout: 5000 })

      // 6. Open real ConnectionEditorDialog and audit its modal head/body/foot.
      const connBtn = root.locator('button[aria-label="Edit connections"]')
      assert.equal(await connBtn.count(), 1, 'Edit connections toolbar button must exist')
      await connBtn.click()
      const connDialog = root.locator('.wf-connections-modal[role="dialog"]')
      await connDialog.waitFor({ timeout: 5000 })
      const connAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.kx-modal-head, .kx-modal-body, .kx-modal-foot, .wf-connections-existing li',
          overflow: '.wf-connections-modal',
          siblingGroups: ['.kx-modal-foot'],
        },
      })
      assertCleanAudit(connAudit, `ConnectionEditorDialog (${theme})`)
      await connDialog.locator('.kx-modal-foot button', { hasText: 'Close' }).click()
      await connDialog.waitFor({ state: 'detached', timeout: 5000 })

      // 7. Open real RunWithInputDialog and audit its PrimeVue header/content/footer geometry.
      const runBtn = root.locator('button[title="Run with an input"]')
      assert.equal(await runBtn.count(), 1, 'Run with an input toolbar button must exist')
      await runBtn.click()
      const simDialog = root.locator('.wf-sim-pop[role="dialog"]')
      await simDialog.waitFor({ timeout: 5000 })
      const simAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.p-dialog-header, .p-dialog-content, .p-dialog-footer',
          overflow: '.wf-sim-pop',
          siblingGroups: ['.p-dialog-footer'],
        },
      })
      assertCleanAudit(simAudit, `RunWithInputDialog (${theme})`)
      await simDialog.locator('.p-dialog-footer button', { hasText: 'Cancel' }).click()
      await simDialog.waitFor({ state: 'detached', timeout: 5000 })

      // 8. Open real PublishedRunPanel (PrimeVue Dialog) and audit header/content/field/footer.
      const pubRunBtn = root.locator('button[aria-label="Run published"]')
      assert.equal(await pubRunBtn.count(), 1, 'Run published toolbar button must exist')
      await pubRunBtn.click()
      const pubDialog = root.locator('.wf-published-run-dialog[role="dialog"]')
      await pubDialog.waitFor({ timeout: 5000 })
      await pubDialog.locator('.wf-sim-field').waitFor({ timeout: 5000 })
      const pubAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.p-dialog-header, .p-dialog-content, .p-dialog-footer, .wf-sim-field',
          overflow: '.wf-published-run-dialog',
          siblingGroups: ['.p-dialog-footer'],
        },
      })
      assertCleanAudit(pubAudit, `PublishedRunPanel (${theme})`, 4)
      await pubDialog.locator('.p-dialog-footer button', { hasText: 'Close' }).click()
      await pubDialog.waitFor({ state: 'detached', timeout: 5000 })

      // 9. Open real VersionHistoryPanel (PrimeVue Dialog) and audit list + detail + actions.
      const versBtn = root.locator('button[aria-label="Versions"]')
      assert.equal(await versBtn.count(), 1, 'Versions toolbar button must exist')
      await versBtn.click()
      const versDialog = root.locator('.wf-vers-pop[role="dialog"]')
      await versDialog.waitFor({ timeout: 5000 })
      await versDialog.locator('.wf-vers-row').first().click()
      await versDialog.locator('.wf-vers-detail').waitFor({ timeout: 5000 })
      const versAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.p-dialog-header, .p-dialog-content, .wf-vers-draft, .wf-vers-row, .wf-vers-detail',
          overflow: '.wf-vers-pop',
          siblingGroups: ['.wf-vers-actions'],
        },
      })
      assertCleanAudit(versAudit, `VersionHistoryPanel (${theme})`, 5)
      await page.keyboard.press('Escape')
      await versDialog.waitFor({ state: 'detached', timeout: 5000 })

      // 10. Open real ConnectDropPicker via real mid-edge + insert button and verify clamping + Escape close.
      const edgeInsertBtn = root.locator('button.wf-edge-insert-btn').first()
      assert.ok(await edgeInsertBtn.count() > 0, 'real edge insert button must exist')
      await edgeInsertBtn.click({ force: true })
      const dropPicker = root.locator('.wf-drop-picker')
      await dropPicker.waitFor({ timeout: 5000 })
      const dropBox = await dropPicker.boundingBox()
      assert.ok(dropBox && dropBox.width > 0 && dropBox.height > 0, 'ConnectDropPicker must render visibly')
      assert.ok(dropBox.x >= 8 && dropBox.x + dropBox.width <= 1280 - 8,
        `ConnectDropPicker violated >=8px horizontal pad: ${JSON.stringify(dropBox)}`)
      assert.ok(dropBox.y >= 8 && dropBox.y + dropBox.height <= 900 - 8,
        `ConnectDropPicker violated >=8px vertical pad: ${JSON.stringify(dropBox)}`)
      const dropAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-drop-picker, .wf-drop-search, .wf-drop-item',
          overflow: '.wf-drop-picker, .wf-drop-list',
          siblingGroups: ['.wf-drop-list'],
        },
      })
      assertCleanAudit(dropAudit, `ConnectDropPicker (${theme})`, 3)
      await page.keyboard.press('Escape')
      await dropPicker.waitFor({ state: 'detached', timeout: 5000 })

      // 11. Open real PortConnectionPopover by clicking a real WorkflowNode output port pill.
      const portBtn = stepNode.locator('.wfn-port-pill').first()
      assert.equal(await portBtn.count(), 1, 'real WorkflowNode output port pill must exist')
      await portBtn.click()
      const portPop = root.locator('.wf-port-pop')
      await portPop.waitFor({ timeout: 5000 })
      const portPopAudit = await page.evaluate(auditElementShadow, {
        tag: 'kickside-workflow-builder',
        selectors: {
          sym: '.wf-port-pop, .wf-pp-head, .wf-pp-conn, .wf-pp-action, .wf-pp-mini-btn',
          overflow: '.wf-port-pop',
          siblingGroups: ['.wf-pp-conn-actions'],
        },
      })
      assertCleanAudit(portPopAudit, `PortConnectionPopover (${theme})`, 4)
      await portPop.locator('button.wf-pp-close').click()
      await portPop.waitFor({ state: 'detached', timeout: 5000 })

      assert.deepEqual(runtimeErrors, [], `unexpected runtime/console errors on canvas (${theme})`)
    } finally {
      await page.close()
    }
  })
}

const EMBEDDED_ELEMENTS = [
  {
    name: 'kickside-run-state',
    entry: 'run_state',
    props: { 'dataflow-id': 'df-geom-1', 'run-id': RUN_ID, 'workflow-id': WF_ID, title: 'Expense Approval' },
    waitFor: '.rs-foot button.rs-open',
    selectors: {
      sym: '.rs-head, .rs-main, .rs-now-row, .rs-foot, .rs-foot button.rs-toggle, .rs-foot button.rs-open',
      overflow: '.rs, .rs-main',
      siblingGroups: [],
    },
    minAuditedSym: 5,
  },
  {
    name: 'kickside-workflow-embed',
    entry: 'workflow_embed',
    props: { 'flow-id': WF_ID, input: JSON.stringify({ invoiceId: 'INV-100' }) },
    waitFor: '.wf-embed-hd',
    selectors: {
      sym: '.wf-embed, .wf-embed-hd, .wf-embed-open, .wf-embed-input, .wf-embed-actions, button.wf-embed-action',
      overflow: '.wf-embed, .wf-embed-run',
      siblingGroups: ['.wf-embed-actions'],
    },
    minAuditedSym: 5,
  },
  {
    name: 'kickside-component-workflows',
    entry: 'component_workflows',
    props: { 'component-instance-id': 'comp-1' },
    waitFor: '.cw-section kickside-automation-manager',
    selectors: {
      sym: '.cw-root, .cw-head, .cw-head-icon, .cw-head-copy, .cw-section',
      overflow: '.cw-root, .cw-head',
      siblingGroups: [],
    },
    minAuditedSym: 4,
  },
  {
    name: 'kickside-workflow-setup',
    entry: 'workflow_setup',
    props: { 'parent-id': 'root' },
    waitFor: 'input.wf-setup-input',
    selectors: {
      sym: '.wf-setup, .wf-setup-field, input.wf-setup-input, .wf-setup-hint',
      overflow: '.wf-setup, .wf-setup-field',
      siblingGroups: [],
    },
    minAuditedSym: 4,
  },
]

test('Restoring a version asks above the version history', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  try {
    await mountRealElement(page, { entry: 'index', tag: 'kickside-workflow-builder', props: { route: `/${WF_ID}` } })
    const root = page.locator('kickside-workflow-builder')
    await root.locator('button[aria-label="Versions"]').click()
    await root.locator('.wf-vers-pop').getByRole('button', { name: 'Restore as new draft' }).click()
    const confirmation = root.getByRole('alertdialog', { name: 'Restore as new draft' })
    await confirmation.getByRole('button', { name: 'Create new draft' }).click({ trial: true, timeout: 5000 })
    await confirmation.getByRole('button', { name: 'Cancel' }).click({ timeout: 5000 })
    await confirmation.waitFor({ state: 'detached', timeout: 5000 })
  } finally {
    await page.close()
  }
})

for (const el of EMBEDDED_ELEMENTS) {
  for (const theme of ['light', 'dark']) {
    test(`Real <${el.name}> WebComponent maintains symmetric padding and zero overflow (${theme})`, async () => {
      const page = await browser.newPage({ viewport: { width: 640, height: 800 } })
      try {
        const runtimeErrors = await mountRealElement(page, {
          entry: el.entry,
          tag: el.name,
          props: el.props,
          theme,
        })
        await page.locator(el.name).locator(el.waitFor).first().waitFor({ timeout: 15000 })
        const result = await page.evaluate(auditElementShadow, { tag: el.name, selectors: el.selectors })
        assertCleanAudit(result, `<${el.name}> (${theme})`, el.minAuditedSym)
        assert.deepEqual(runtimeErrors, [], `unexpected runtime/console errors on <${el.name}> (${theme})`)
      } finally {
        await page.close()
      }
    })
  }
}
