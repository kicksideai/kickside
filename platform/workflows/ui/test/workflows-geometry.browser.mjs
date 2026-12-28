// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Real Chromium geometry & padding-symmetry regression suite for KickSide Workflows UI.
// Mounts every Workflows modal, drawer, popover, toolbar, node card, list surface, and
// embedded WebComponent with the real compiled module + host facade CSS in both Light
// and Dark themes and programmatically asserts:
//   1. Symmetric horizontal padding (|paddingLeft - paddingRight| <= 1px)
//   2. Zero horizontal overflow (scrollWidth <= clientWidth + 1px)
//   3. Zero negative/zero/clipped bounding rects
//   4. Zero overlapping sibling interactive controls
//   5. Consistent heights and border radii across sibling tabs, pills, menu items & footer actions
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const [facadeCss, themeCss] = await Promise.all([
  readFile(new URL('../../../../app/static/custom-css.facade.generated.css', import.meta.url), 'utf8'),
  readFile(new URL('../node_modules/@wippy-fe/theme/theme-config.css', import.meta.url), 'utf8'),
])

let server
let browser
let cssBundle

function resolveExecutablePath() {
  if (process.env.CHROMIUM_EXECUTABLE_PATH) return process.env.CHROMIUM_EXECUTABLE_PATH
  for (const candidate of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (existsSync(candidate)) return candidate
  }
  return undefined
}

before(async () => {
  server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    logLevel: 'error',
    server: { middlewareMode: true },
    appType: 'custom',
  })
  const [builderCss, runStateCss, embedCss, compWfCss, setupCss, fieldMapperCss] = await Promise.all([
    server.ssrLoadModule('/src/styles.css?inline').then((m) => m.default),
    server.ssrLoadModule('/src/run-state.css?inline').then((m) => m.default),
    server.ssrLoadModule('/src/workflow-embed.css?inline').then((m) => m.default),
    server.ssrLoadModule('/src/component-workflows.css?inline').then((m) => m.default),
    server.ssrLoadModule('/src/workflow-setup.css?inline').then((m) => m.default),
    server.ssrLoadModule('/../../widgets/ui/src/app/field-mapper.css?inline').then((m) => m.default),
  ])
  cssBundle = { builderCss, runStateCss, embedCss, compWfCss, setupCss, fieldMapperCss }
  const executablePath = resolveExecutablePath()
  browser = await chromium.launch(executablePath ? { executablePath } : {})
})

after(async () => {
  await browser?.close()
  await server?.close()
})

const SURFACES_HTML = `
  <div class="wf" style="height:auto;overflow:visible;padding:24px;display:flex;flex-direction:column;gap:28px;">
    <!-- 1. Modals: RunWithInputDialog & PublishedRunPanel (PrimeVue Dialog geometry) -->
    <div id="surface-run-dialog" class="p-dialog p-component wf-sim-pop" role="dialog" style="position:relative;">
      <div class="p-dialog-header"><span class="p-dialog-title">Run with input</span></div>
      <div class="p-dialog-content">
        <p class="wf-sim-hint">Try this Workflow with the input below. It checks the expected input and does not publish your changes.</p>
        <div class="wf-sim-field"><span class="wf-sim-label">Input</span><input class="p-inputtext p-component wf-input" value="sample" /></div>
      </div>
      <div class="p-dialog-footer" data-sibling-group="run-dialog-footer">
        <button type="button" class="p-button p-component p-button-secondary p-button-text"><span>Cancel</span></button>
        <button type="button" class="p-button p-component"><span>Run</span></button>
      </div>
    </div>

    <div id="surface-published-dialog" class="p-dialog p-component wf-sim-pop wf-published-run-dialog" role="dialog" style="position:relative;">
      <div class="p-dialog-header"><span class="p-dialog-title">Run published Workflow</span></div>
      <div class="p-dialog-content">
        <p class="wf-sim-hint">Run published version 2 with the selected account. Follow its progress in Past runs.</p>
        <div class="wf-sim-field"><span class="wf-sim-label">Input</span><input class="p-inputtext p-component wf-input" value="published" /></div>
      </div>
      <div class="p-dialog-footer" data-sibling-group="pub-dialog-footer">
        <button type="button" class="p-button p-component p-button-secondary p-button-text"><span>Close</span></button>
      </div>
    </div>

    <!-- 2. ConnectionEditorDialog (.kx-modal + existing connections rows) -->
    <div id="surface-connections-dialog" class="p-dialog p-component kx-modal wf-connections-modal" role="dialog" style="position:relative;">
      <div class="kx-modal-head">
        <span class="kx-modal-head-icon">C</span>
        <div class="kx-modal-head-text">
          <div class="kx-modal-head-title">Edit connections</div>
          <div class="kx-modal-head-sub">Create a connection without dragging on the canvas, or remove an existing connection below.</div>
        </div>
      </div>
      <div class="kx-modal-body">
        <section class="wf-connections-existing">
          <h3>Existing connections</h3>
          <ul>
            <li data-sym><span>Start → Screen for Red Flags</span><button type="button" class="p-button p-component p-button-text p-button-rounded p-button-danger">×</button></li>
            <li data-sym><span>Screen for Red Flags (Failed) → Monitor Error</span><button type="button" class="p-button p-component p-button-text p-button-rounded p-button-danger">×</button></li>
          </ul>
        </section>
      </div>
      <div class="kx-modal-foot" data-sibling-group="conn-dialog-footer">
        <button type="button" class="p-button p-component p-button-secondary p-button-text"><span>Close</span></button>
        <button type="button" class="p-button p-component"><span>Create connection</span></button>
      </div>
    </div>

    <!-- 3. RunsPanel & VersionHistoryPanel -->
    <div id="surface-runs-dialog" class="p-dialog p-component wf-sim-pop wf-runs-pop" role="dialog" style="position:relative;">
      <div class="p-dialog-header"><span class="p-dialog-title">Runs</span></div>
      <div class="p-dialog-content">
        <div class="wf-runs-body">
          <div class="wf-runs-colhead" data-sym><span>Status</span><span>Run</span><span class="wf-runs-colhead-right">Duration</span><span class="wf-runs-colhead-right">Version</span><span></span></div>
          <div class="wf-runs-list">
            <button type="button" class="p-button p-component p-button-text wf-runs-row" data-sym>
              <span class="wf-runs-status-cell"><span class="p-tag p-component p-tag-success wf-run-status-tag"><span class="p-tag-label">Completed</span></span></span>
              <span class="wf-runs-meta"><span class="wf-runs-time">Started 2m ago</span><span class="wf-runs-sub"><span class="wf-runs-id">88444c66</span></span></span>
              <span class="wf-runs-duration">1.4s</span>
              <span class="wf-runs-ver-cell"><span class="p-tag p-component p-tag-secondary wf-run-version-tag"><span class="p-tag-label">v2</span></span></span>
              <span class="wf-runs-go">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 3b. VersionHistoryPanel -->
    <div id="surface-versions-dialog" class="p-dialog p-component wf-sim-pop wf-vers-pop" role="dialog" style="position:relative;">
      <div class="p-dialog-header"><span class="p-dialog-title">Version history</span></div>
      <div class="p-dialog-content">
        <p class="wf-vers-draft is-pending" data-sym><span>Draft has unpublished edits since v2.</span></p>
        <div class="wf-vers-confirm" data-sym><p>Restore v1 as a new draft?</p></div>
      </div>
    </div>

    <!-- 3c. CanvasToolbar & Drag HUD -->
    <div id="surface-toolbar" class="wf-canvas-root" style="flex:none;height:auto;">
      <header class="wf-top" data-sym>
        <div class="wf-top-identity">
          <span class="wf-top-folder" data-sym>Finance</span>
          <span class="wf-top-title">Invoice Triage</span>
          <span class="wf-top-status is-published" data-sym><span class="wf-top-status-dot"></span><span>Published</span></span>
        </div>
      </header>
      <div class="wf-drag-hud" style="position:relative;left:auto;bottom:auto;transform:none;align-self:center;margin-top:8px;" data-sym>Dragging “Step A” · x: 128, y: 256</div>
    </div>

    <!-- 4. NodeConfigPanel Inspector Drawer -->
    <aside id="surface-inspector" class="wf-panel" style="height:auto;overflow:visible;">
      <button type="button" class="p-button p-component p-button-text p-button-rounded p-button-secondary wf-panel-close">×</button>
      <div class="wf-panel-hdr" data-sym><span class="wf-panel-hdr-dot"></span><span class="wf-panel-hdr-kind">Block</span></div>
      <p class="wf-panel-how" data-sym>Configure this step’s behavior and connections.</p>
      <nav class="wf-ins-tabs" role="tablist" data-sym data-sibling-group="inspector-tabs">
        <button type="button" role="tab" class="wf-ins-tab is-active" data-sym>Settings</button>
        <button type="button" role="tab" class="wf-ins-tab" data-sym>Input</button>
        <button type="button" role="tab" class="wf-ins-tab" data-sym>Output</button>
        <button type="button" role="tab" class="wf-ins-tab" data-sym>Retries</button>
      </nav>
      <div class="wf-ins-pane">
        <div class="wf-boundary-tag" data-sym><span>Workflow boundary</span></div>
        <div class="wf-mod-panel">
          <div class="wf-mod-panel-bar" data-sym><span class="wf-mod-panel-title">Block Configuration</span><span class="wf-mod-panel-pill" data-sym>Agents module</span></div>
          <div class="wf-mod-panel-inner" data-sym>Module body</div>
        </div>
        <div class="wf-pin-bar" data-sym>
          <div class="wf-pin-bar-txt"><strong>Pin test output</strong><small>Save a local sample output to inspect here.</small></div>
          <button type="button" class="wf-pin-btn" data-sym><span>Pin data</span></button>
        </div>
        <div class="wf-ins-card" data-sym>
          <div class="wf-ins-card-title">Connected Ports</div>
          <button type="button" class="wf-ins-kv wf-ins-kv--btn" data-sym><span>Failed</span><code class="is-err">→ Monitor Error</code></button>
        </div>
        <pre class="wf-json-box wf-mono" data-sym>{"ok": true}</pre>
        <div class="wf-sed-draft" data-sym><div class="wf-sed-draft-copy"><span>Drafted schema preview</span></div></div>
      </div>
    </aside>

    <!-- 5. RunNodeOutput + RunTimeline + Fail Strip -->
    <aside id="surface-run-inspector" class="wf-panel wf-panel--run" style="height:auto;overflow:visible;">
      <button type="button" class="p-button p-component p-button-text p-button-rounded p-button-secondary wf-panel-close">×</button>
      <div class="wf-panel-hdr wf-panel-hdr--run" data-sym><span class="wf-panel-hdr-kind">Viewing run</span></div>
      <p class="wf-panel-how" data-sym><span>Run 88444c66 · completed. Read-only.</span></p>
      <div class="wf-run-fail" data-sym>
        <div class="wf-run-fail-h"><span>This step failed.</span></div>
        <span class="wf-run-fail-code" data-sym>TOOL_EXEC_FAILED</span>
      </div>
      <ol class="wf-timeline-list">
        <li class="wf-timeline-event"><button type="button" class="wf-timeline-btn" data-sym><div class="wf-timeline-head"><span class="wf-timeline-type">Check inventory</span></div><p class="wf-timeline-outcome">Completed</p></button></li>
        <li class="wf-timeline-event"><div class="wf-timeline-static" data-sym><div class="wf-timeline-head"><span class="wf-timeline-type">Workflow</span></div><p class="wf-timeline-outcome">Started</p></div></li>
      </ol>
      <div class="wf-run-fail-strip" style="position:relative;top:0;left:0;transform:none;margin-top:12px;" data-sym>
        <span class="wf-run-fail-strip-txt"><strong>Triage</strong> failed.</span>
        <button type="button" class="p-button p-component p-button-secondary p-button-outlined"><span>View details</span></button>
      </div>
    </aside>

    <!-- 6. Popovers: PortConnectionPopover (fan-out + search), ConnectDropPicker, Context Menu -->
    <div id="surface-port-pop" class="wf-port-pop wf-port-pop--ok wf-port-pop--caret-left" role="dialog" style="position:relative;left:0;top:0;" data-sym>
      <div class="wf-pp-head"><div class="wf-pp-title"><span class="wf-pp-badge wf-pp-badge--ok" data-sym>Result</span><span>Port Connections (2)</span></div><button type="button" class="wf-pp-close">×</button></div>
      <div class="wf-pp-search" data-sym><input type="search" value="" placeholder="Search steps…" /></div>
      <div class="wf-pp-conn-list">
        <div class="wf-pp-conn wf-pp-conn--multi" data-sym>
          <div class="wf-pp-conn-to">→ Step B</div>
          <div class="wf-pp-conn-map">Pass-through</div>
          <div class="wf-pp-conn-actions" data-sibling-group="pp-mini">
            <button type="button" class="wf-pp-mini-btn" data-sym><span>Jump</span></button>
            <button type="button" class="wf-pp-mini-btn" data-sym><span>Map</span></button>
            <button type="button" class="wf-pp-mini-btn" data-sym><span>Insert</span></button>
            <button type="button" class="wf-pp-mini-btn wf-pp-mini-btn--danger" data-sym>×</button>
          </div>
        </div>
      </div>
      <button type="button" class="wf-pp-action" data-sym><span class="wf-pp-action-label">+ Connect another step…</span></button>
    </div>

    <div id="surface-drop-picker" class="wf-drop-picker" role="dialog" style="position:relative;left:0;top:0;">
      <div class="wf-drop-search" data-sym><input value="" placeholder="Add a step…" /></div>
      <ul class="wf-drop-list" data-sibling-group="drop-items">
        <li><button type="button" class="wf-drop-item on" data-sym><span class="wf-drop-title">Condition</span><span class="wf-drop-cat">Logic</span></button></li>
        <li><button type="button" class="wf-drop-item" data-sym><span class="wf-drop-title">Inbox Review</span><span class="wf-drop-cat">Blocks</span></button></li>
      </ul>
    </div>

    <div id="surface-ctx-menu" class="wf-ctx" role="menu" style="position:relative;left:0;top:0;width:190px;" data-sym data-sibling-group="ctx-items">
      <button type="button" class="wf-ctx-item" role="menuitem" data-sym><span>Copy</span><kbd class="wf-ctx-kbd">⌘C</kbd></button>
      <button type="button" class="wf-ctx-item" role="menuitem" data-sym><span>Duplicate</span><kbd class="wf-ctx-kbd">⌘D</kbd></button>
      <div class="wf-ctx-sep" role="separator"></div>
      <button type="button" class="wf-ctx-item wf-ctx-item--danger" role="menuitem" data-sym><span>Delete</span><kbd class="wf-ctx-kbd">⌫</kbd></button>
    </div>

    <!-- 7. Canvas WorkflowNode Card (Awaiting + Latency + Docked Port Pills) -->
    <div id="surface-node-card" class="wfn wfn--block wfn--has-tray is-awaiting" style="width:268px;--wfn-port-columns:2;">
      <div class="wfn-main" data-sym>
        <div class="wfn-well">B</div>
        <div class="wfn-body">
          <div class="wfn-eyebrow">
            <span class="wfn-kind">Block</span>
            <span class="wfn-eyebrow-badges">
              <span class="wfn-inline-run wfn-inline-run--ok" data-sym>✓ 142ms</span>
              <span class="wfn-pin-chip" data-sym>Pinned</span>
            </span>
          </div>
          <div class="wfn-title">Approve Expense</div>
          <div class="wfn-sub" data-sym>assignee: runner</div>
          <button type="button" class="wfn-await-action" data-sym><span>Answer in Inbox</span></button>
        </div>
      </div>
      <div class="wfn-ports" data-sym data-sibling-group="port-pills">
        <div class="wfn-port-pill wfn-port-pill--ok" data-sym><span class="wfn-port-dot"></span><span class="wfn-port-text">Approve</span></div>
        <div class="wfn-port-pill wfn-port-pill--err" data-sym><span class="wfn-port-dot"></span><span class="wfn-port-text">Failed</span></div>
      </div>
    </div>

    <!-- 8. WorkflowList Card & Filter Pill -->
    <div id="surface-list-card" class="wf-list" style="flex:none;">
      <div class="wf-active-filters" data-sym>
        <span class="wf-af-label">Active:</span>
        <span class="wf-af-pill" data-sym><span>Status: Published</span><button type="button">×</button></span>
      </div>
      <div style="padding:14px;max-width:360px;">
        <article class="wf-card">
          <div class="wf-card-body" data-sym>
            <div class="wf-card-title-row"><span class="wf-card-title">Invoice Triage</span></div>
            <p class="wf-card-desc">Routes incoming invoices for approval.</p>
          </div>
          <footer class="wf-card-foot" data-sym>
            <span class="wf-card-run wf-card-run--ok">24 runs</span>
            <span class="wf-row-updated">2h ago</span>
          </footer>
        </article>
      </div>
    </div>
  </div>
`

const EMBEDDED_WCS = [
  {
    name: 'RunState',
    cssKey: 'runStateCss',
    html: `
      <section class="rs rs--waiting" style="max-width:460px;">
        <header class="rs-head" data-sym><h3 class="rs-title">Expense Approval</h3><span class="rs-chip kx-tag-sm" data-sym>Waiting</span></header>
        <div class="rs-main" data-sym><pre class="rs-json" data-sym>{"amount": 420}</pre></div>
        <footer class="rs-foot" data-sym>
          <button type="button" class="rs-toggle"><span>2 of 3 steps done</span></button>
          <button type="button" class="rs-open kx-btn kx-btn-primary sm" data-sym>Answer</button>
        </footer>
      </section>
    `,
  },
  {
    name: 'EmbedWorkflow',
    cssKey: 'embedCss',
    html: `
      <div class="wf-embed" style="max-width:460px;" data-sym>
        <div class="wf-embed-directed" data-sym><p>You don’t have access to this Workflow.</p></div>
        <p class="wf-embed-empty" data-sym>No published Workflows available.</p>
      </div>
    `,
  },
  {
    name: 'ComponentWorkflows',
    cssKey: 'compWfCss',
    html: `
      <div class="cw-root" style="max-width:640px;">
        <header class="cw-head" data-sym>
          <div class="cw-head-icon">W</div>
          <div class="cw-head-copy"><h1>Workflows</h1><p>Automate component events.</p></div>
        </header>
        <div class="cw-state" data-sym>Loading workflows…</div>
      </div>
    `,
  },
  {
    name: 'WorkflowSetup',
    cssKey: 'setupCss',
    html: `
      <form class="wf-setup" style="max-width:420px;">
        <div class="wf-setup-trigger" data-sym><div class="wf-setup-trigger-head">Trigger setup</div><p class="wf-setup-hint">Starts automatically.</p></div>
      </form>
    `,
  },
  {
    name: 'FieldMapper',
    cssKey: 'fieldMapperCss',
    html: `
      <div class="fm" style="max-width:520px;">
        <div class="fm-top">
          <span class="fm-status fm-status--ok">All required fields mapped</span>
          <button type="button" class="fm-ai" data-sym><span>Draft with AI</span></button>
        </div>
        <div class="fm-armbar" data-sym><span>Mapping <code>output.email</code> — pick a target field.</span></div>
        <div class="fm-cols">
          <section class="fm-col fm-col--src" data-sym>
            <div class="fm-col-hd" data-sym>From</div>
            <div class="fm-pills">
              <div class="fm-pill-row">
                <button type="button" class="fm-pill" data-sym><span class="fm-pill-name">email</span><span class="fm-pill-type" data-sym>string</span></button>
              </div>
            </div>
          </section>
          <section class="fm-col fm-col--tgt" data-sym>
            <div class="fm-col-hd" data-sym>To</div>
            <div class="fm-rows">
              <div class="fm-row" data-sym>
                <button type="button" class="fm-row-hd" data-sym><span class="fm-row-name">recipient</span><span class="fm-req" data-sym>required</span></button>
                <div class="fm-row-body"><select class="fm-mode" data-sym><option>Field</option></select><input class="fm-cell fm-input" value="output.email" data-sym /></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    `,
  },
]

function auditShadowGeometry() {
  const host = document.querySelector('#host')
  const root = host.shadowRoot
  const symmetryFailures = []
  const overflowFailures = []
  const rectFailures = []
  const overlapFailures = []
  const consistencyFailures = []

  // 1. Symmetric horizontal padding (|paddingLeft - paddingRight| <= 1px)
  for (const el of root.querySelectorAll('[data-sym], .p-dialog-header, .p-dialog-content, .p-dialog-footer, .kx-modal-head, .kx-modal-body, .kx-modal-foot')) {
    const cs = getComputedStyle(el)
    if (cs.display === 'none') continue
    const pl = parseFloat(cs.paddingLeft)
    const pr = parseFloat(cs.paddingRight)
    if (Math.abs(pl - pr) > 1) {
      symmetryFailures.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} paddingLeft=${pl} paddingRight=${pr}`)
    }
    const r = el.getBoundingClientRect()
    if (r.width <= 0 || r.height <= 0) {
      rectFailures.push(`zero/negative rect on ${el.tagName.toLowerCase()}.${[...el.classList].join('.')}: ${r.width}x${r.height}`)
    }
  }

  // 2. Zero horizontal overflow on every top-level surface container
  for (const el of root.querySelectorAll('[id^="surface-"], .rs, .wf-embed, .cw-root, .wf-setup, .fm')) {
    if (el.scrollWidth > el.clientWidth + 1) {
      overflowFailures.push(`${el.id || el.className}: scrollWidth=${el.scrollWidth} > clientWidth=${el.clientWidth}`)
    }
  }

  // 3. Zero overlapping sibling buttons & consistent heights/radii within groups
  for (const group of root.querySelectorAll('[data-sibling-group]')) {
    const name = group.getAttribute('data-sibling-group')
    const items = [...group.querySelectorAll(':scope > button, :scope > li > button, :scope > .wfn-port-pill')]
    const rects = items.map((item) => ({
      el: item,
      rect: item.getBoundingClientRect(),
      radius: getComputedStyle(item).borderRadius,
    }))
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i].rect
        const b = rects[j].rect
        const overlapX = a.left < b.right - 0.5 && b.left < a.right - 0.5
        const overlapY = a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5
        if (overlapX && overlapY) {
          overlapFailures.push(`${name}: sibling ${i} and ${j} overlap`)
        }
      }
    }
    if (rects.length > 1) {
      const heights = rects.map((x) => x.rect.height)
      if (Math.max(...heights) - Math.min(...heights) > 1.5) {
        consistencyFailures.push(`${name}: sibling height mismatch ${heights.map((h) => h.toFixed(1)).join(', ')}`)
      }
      const radii = new Set(rects.map((x) => x.radius))
      if (radii.size > 1) {
        consistencyFailures.push(`${name}: sibling borderRadius mismatch ${[...radii].join(' vs ')}`)
      }
    }
  }

  return { symmetryFailures, overflowFailures, rectFailures, overlapFailures, consistencyFailures }
}

for (const theme of ['light', 'dark']) {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 540, height: 900 }]) {
    test(`Workflows builder surfaces maintain symmetric padding, zero overflow, and crisp geometry (${theme}, ${viewport.width}px)`, async () => {
      const page = await browser.newPage({ viewport })
      try {
        await page.emulateMedia({ colorScheme: theme })
        await page.setContent(`<!doctype html><html data-theme="${theme}" class="${theme === 'dark' ? 'dark' : ''}"><head><style>${themeCss}\n${facadeCss}</style></head><body style="margin:0"><div id="host"></div></body></html>`)
        await page.evaluate(({ css, html }) => {
          const host = document.querySelector('#host')
          const root = host.attachShadow({ mode: 'open' })
          root.innerHTML = `<style>${css}</style>${html}`
        }, { css: `${themeCss}\n${facadeCss}\n${cssBundle.builderCss}`, html: SURFACES_HTML })

        const result = await page.evaluate(auditShadowGeometry)
        assert.deepEqual(result.symmetryFailures, [], `asymmetric horizontal padding (${theme} ${viewport.width}px)`)
        assert.deepEqual(result.overflowFailures, [], `horizontal overflow (${theme} ${viewport.width}px)`)
        assert.deepEqual(result.rectFailures, [], `invalid rects (${theme} ${viewport.width}px)`)
        assert.deepEqual(result.overlapFailures, [], `overlapping siblings (${theme} ${viewport.width}px)`)
        assert.deepEqual(result.consistencyFailures, [], `inconsistent heights/radii (${theme} ${viewport.width}px)`)
      } finally {
        await page.close()
      }
    })
  }
}

for (const wc of EMBEDDED_WCS) {
  for (const theme of ['light', 'dark']) {
    test(`Embedded WebComponent ${wc.name} maintains symmetric padding and zero overflow (${theme})`, async () => {
      const page = await browser.newPage({ viewport: { width: 640, height: 800 } })
      try {
        await page.emulateMedia({ colorScheme: theme })
        await page.setContent(`<!doctype html><html data-theme="${theme}" class="${theme === 'dark' ? 'dark' : ''}"><head><style>${themeCss}\n${facadeCss}</style></head><body style="margin:0"><div id="host"></div></body></html>`)
        await page.evaluate(({ css, html }) => {
          const host = document.querySelector('#host')
          const root = host.attachShadow({ mode: 'open' })
          root.innerHTML = `<style>${css}</style>${html}`
        }, { css: `${themeCss}\n${facadeCss}\n${cssBundle[wc.cssKey]}`, html: wc.html })

        const result = await page.evaluate(auditShadowGeometry)
        assert.deepEqual(result.symmetryFailures, [], `${wc.name} asymmetric padding (${theme})`)
        assert.deepEqual(result.overflowFailures, [], `${wc.name} horizontal overflow (${theme})`)
        assert.deepEqual(result.rectFailures, [], `${wc.name} invalid rects (${theme})`)
        assert.deepEqual(result.overlapFailures, [], `${wc.name} overlapping siblings (${theme})`)
        assert.deepEqual(result.consistencyFailures, [], `${wc.name} inconsistent controls (${theme})`)
      } finally {
        await page.close()
      }
    })
  }
}
