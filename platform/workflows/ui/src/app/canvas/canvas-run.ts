// Run control for the workflow canvas: live simulation, past runs, and run-with-input.
// Lifecycle changes arrive through the workflow thread relay and step changes of a live run
// through its dataflow relay; notifications cause authoritative run reads, one at a time.
// No status observer or timer exists in this surface.
import { computed, onBeforeUnmount, ref, type Ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import type { SyncEngine } from '../mapping/sync'
import { getRun, humanError, listRuns, simulateWorkflow, type RunNodeHeader, type RunRow, type SimulateOptions } from '../api/api'
import { isRunGone } from '../runs/run-gone'
import { startNodeId, idleRunState, isLiveRunStatus, isWorkflowRunUpdate, runStateFromHeaders, type RunState } from '../runs/run-overlay'

export interface RunCtx {
  engine: SyncEngine
  workflowId: string
  rev: Ref<number>
  runState: Ref<RunState>
  viewingRun: Ref<RunRow | null>
  viewingNodeHeaders: Ref<RunNodeHeader[]>
  rebuild: (refit?: boolean) => void
  clearSelection: () => void
  error: Ref<string>
  panelOpen: Ref<boolean>
  historyOpen: Ref<boolean>
  requireSavedEdits: () => Promise<void>
}

export function useCanvasRun(ctx: RunCtx) {
  const { engine, workflowId, rev, runState, viewingRun, viewingNodeHeaders, rebuild, clearSelection, error, panelOpen, historyOpen } = ctx

  // Simulate compiles the current canvas into a transient real run. The initial read and
  // subsequent relay-driven reads project real Dataflow node state onto the canvas.
  const latestRun = ref<RunRow | null>(null)
  let reading = false
  let readAgain = false
  // The run on the canvas: a test run, or one viewed read-only. Selecting, leaving and closing
  // the canvas each replace it, so an answer asked for under another one changes nothing.
  let shown = { id: '', viewed: false }
  let followed = ''
  // The run asked for is removed: the canvas says so in place of the run.
  const runGone = ref(false)
  let unfollow: (() => void) | null = null

  // Follows the step changes of the run on the canvas while it is live, and reads once more
  // for the changes made before it follows.
  function follow(dataflowId: string) {
    if (dataflowId === followed) return
    unfollow?.()
    unfollow = null
    followed = dataflowId
    if (!dataflowId) return
    try {
      const off = on(`dataflow:${dataflowId}`, () => { void readShownRun() })
      if (typeof off === 'function') unfollow = off
      readAgain = true
    } catch { /* inert outside the host */ }
  }

  function stopRun() {
    follow('')
    shown = { id: '', viewed: false }
    runGone.value = false
    viewingRun.value = null
    viewingNodeHeaders.value = []
    runState.value = idleRunState()
    clearSelection()
    rebuild()
  }

  // The only read of the shown run: one at a time, and once more when asked meanwhile.
  async function readShownRun() {
    const target = shown
    if (!target.id) return
    if (reading) { readAgain = true; return }
    reading = true
    try {
      const { run, nodes, errorRouted } = await getRun(workflowId, target.id)
      if (shown !== target) return
      latestRun.value = run
      if (target.viewed) {
        viewingRun.value = run
        viewingNodeHeaders.value = nodes
      }
      runState.value = runStateFromHeaders(engine.doc, nodes, run.status, errorRouted)
      rebuild()
      follow(isLiveRunStatus(run.status) ? run.dataflow_id || '' : '')
      if (!target.viewed && !isLiveRunStatus(run.status) && run.status !== 'completed') error.value = run.error || `Run ${run.status}.`
    } catch (e) {
      if (shown !== target) return
      if (isRunGone(e)) {
        if (latestRun.value?.run_id === target.id) latestRun.value = null
        stopRun()
        runGone.value = true
        return
      }
      if (target.viewed && !viewingRun.value) stopRun()
      error.value = humanError(e, 'Couldn’t load this run.')
    } finally {
      reading = false
      if (readAgain) { readAgain = false; void readShownRun() }
    }
  }

  const off: Array<() => void> = []
  try {
    for (const stop of [
      on(`kickside.thread.${workflowId}`, (message: unknown) => { if (isWorkflowRunUpdate(message, workflowId)) void readShownRun() }),
      on('@visibility', (visible: unknown) => { if (visible === true) void readShownRun() }),
      on('@reconnect', () => { void readShownRun() }),
    ]) if (typeof stop === 'function') off.push(stop)
  } catch { /* inert in tests and outside the host */ }

  // ── Runs panel: browse past runs, load one as a read-only overlay ──
  const runsOpen = ref(false)
  const runRows = ref<RunRow[]>([])
  const runsLoading = ref(false)
  const runsError = ref('')

  async function loadRuns() {
    runsLoading.value = true
    runsError.value = ''
    try {
      const rows = await listRuns(workflowId, 20)
      runRows.value = rows
      if (rows.length && !latestRun.value) latestRun.value = rows[0]
    } catch (e) {
      runsError.value = humanError(e, 'Couldn’t load runs.')
    } finally {
      runsLoading.value = false
    }
  }
  async function seedLatestRun() {
    if (latestRun.value) return
    try {
      const rows = await listRuns(workflowId, 1)
      if (rows.length && !latestRun.value) latestRun.value = rows[0]
    } catch {
      // Non-blocking enrichment: edit-mode I/O tabs degrade gracefully if run history fails.
    }
  }
  function toggleRuns() {
    runsOpen.value = !runsOpen.value
    if (runsOpen.value) { simOpen.value = false; historyOpen.value = false; void loadRuns() }
  }

  // Views a run by its id; a row already at hand shows until the read answers.
  function openRun(id: string, row: RunRow | null = null): Promise<void> {
    runsOpen.value = false
    stopRun() // clears any live simulate and any run already being viewed
    shown = { id, viewed: true }
    viewingRun.value = row
    panelOpen.value = true
    return readShownRun()
  }
  function viewRun(row: RunRow): Promise<void> {
    return openRun(row.run_id, row)
  }

  // ── Run-with-input affordance ──
  // The primary run action compiles the CURRENT canvas into a transient real run (no
  // publish, no version) with an input the user provides. The input is edited against the
  // Start boundary node's declared schema — as a form, or as raw JSON. A Start-schema
  // validation failure (start_input_invalid) keeps the dialog open with the reason inline;
  // a workflow with no Start (or an empty Start schema) runs with {}.
  const simOpen = ref(false)
  const simBusy = ref(false)
  const simInput = ref<Record<string, unknown>>({})
  const simInputKey = ref(0)
  const simError = ref('')
  // False while the JSON editor holds text that doesn't parse to an object — Run fails closed.
  const simInputValid = ref(true)

  const startNode = computed(() => {
    void rev.value
    const id = startNodeId(engine.doc)
    return id ? engine.doc.nodes[id] || null : null
  })
  const startInputSchema = computed(() => {
    const n = startNode.value
    if (!n) return undefined
    const cfg = (n.config || {}) as Record<string, unknown>
    return cfg.input_schema ?? n.input_schema
  })
  function schemaHasObjectFields(schema: unknown): boolean {
    if (!schema || typeof schema !== 'object') return false
    const properties = (schema as { properties?: unknown }).properties
    return !!properties && typeof properties === 'object' && Object.keys(properties as Record<string, unknown>).length > 0
  }
  const startHasFields = computed(() => schemaHasObjectFields(startInputSchema.value))
  const canRunSimulate = computed(() => !simBusy.value && simInputValid.value)

  function openSimWith(input: Record<string, unknown>) {
    if (shown.viewed) stopRun()
    runsOpen.value = false
    historyOpen.value = false
    error.value = ''
    runGone.value = false
    simError.value = ''
    simInput.value = input
    simInputValid.value = true
    simInputKey.value++
    simOpen.value = true
  }
  function openSim() {
    if (runState.value.active) { stopRun(); return }
    openSimWith({})
  }
  function closeSim() { simOpen.value = false }

  // Re-run affordance from a run view: prefill the Run-with-input dialog with the run's
  // own canonical workflow input so the same run can be
  // repeated, or nudged, without re-typing. Falls through to an empty payload when the
  // Start input can't be read, rather than blocking the re-run.
  async function rerunSameInput(run: RunRow) {
    const asked = shown
    let input: Record<string, unknown> = {}
    try {
      const detail = await getRun(workflowId, run.run_id)
      if (detail.input) input = detail.input
    } catch { /* fall through with an empty payload */ }
    if (shown === asked) openSimWith(input)
  }

  function onSimInput(value: Record<string, unknown>) {
    simInput.value = value || {}
  }
  function onSimValid(ok: boolean) {
    simInputValid.value = ok
  }

  async function runSimulate() {
    const opts: SimulateOptions = {}
    opts.input = simInput.value || {}
    simError.value = ''
    simBusy.value = true
    const asked = shown
    try {
      await ctx.requireSavedEdits()
      const launched = await simulateWorkflow(workflowId, opts)
      if (shown !== asked) return
      shown = { id: launched, viewed: false }
      runState.value = runStateFromHeaders(engine.doc, [], 'running')
      simOpen.value = false
      rebuild()
      await readShownRun()
    } catch (e) {
      simError.value = humanError(e, 'Couldn’t start the run.')
    } finally {
      simBusy.value = false
    }
  }

  onBeforeUnmount(() => {
    shown = { id: '', viewed: false }
    follow('')
    for (const unsubscribe of off) unsubscribe()
  })

  return {
    latestRun,
    runsOpen,
    runRows,
    runsLoading,
    runsError,
    simOpen,
    simBusy,
    simInput,
    simInputKey,
    simError,
    simInputValid,
    startInputSchema,
    startHasFields,
    canRunSimulate,
    stopRun,
    runGone,
    loadRuns,
    seedLatestRun,
    toggleRuns,
    viewRun,
    openRun,
    openSim,
    closeSim,
    rerunSameInput,
    onSimInput,
    onSimValid,
    runSimulate,
  }
}
