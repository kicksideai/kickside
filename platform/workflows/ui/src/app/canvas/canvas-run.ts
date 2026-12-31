// Run control for the workflow canvas: live simulation, past runs, and run-with-input.
// Lifecycle changes arrive through the workflow thread relay and step changes of a live run
// through its dataflow relay; notifications cause authoritative run reads, one at a time.
// No status observer or timer exists in this surface.
import { computed, onBeforeUnmount, ref, type Ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import type { SyncEngine } from '../mapping/sync'
import { getRun, humanError, listRuns, simulateWorkflow, type RunNodeHeader, type RunRow, type SimulateOptions } from '../api/api'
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
}

export function useCanvasRun(ctx: RunCtx) {
  const { engine, workflowId, rev, runState, viewingRun, viewingNodeHeaders, rebuild, clearSelection, error, panelOpen, historyOpen } = ctx

  // Simulate compiles the current canvas into a transient real run. The initial read and
  // subsequent relay-driven reads project real Dataflow node state onto the canvas.
  const runId = ref<string | null>(null)
  const latestRun = ref<RunRow | null>(null)
  let refreshInFlight = false
  let refreshAgain = false
  let followed = ''
  let unfollow: (() => void) | null = null

  // Follows the step changes of the run on the canvas while it is live. Answers whether it
  // starts to follow, so the caller reads once more for changes made before that.
  function follow(dataflowId: string): boolean {
    if (dataflowId === followed) return false
    unfollow?.()
    unfollow = null
    followed = dataflowId
    if (!dataflowId) return false
    try {
      const off = on(`dataflow:${dataflowId}`, () => { void refreshShownRun() })
      if (typeof off === 'function') unfollow = off
    } catch { return false /* inert outside the host */ }
    return true
  }

  function shownRunId(): string {
    return runId.value || viewingRun.value?.run_id || ''
  }

  function showRun({ run, nodes, errorRouted }: Awaited<ReturnType<typeof getRun>>): boolean {
    latestRun.value = run
    if (viewingRun.value) {
      viewingRun.value = run
      viewingNodeHeaders.value = nodes
    }
    runState.value = runStateFromHeaders(engine.doc, nodes, run.status, errorRouted)
    rebuild()
    return follow(isLiveRunStatus(run.status) ? run.dataflow_id || '' : '')
  }

  function stopRun() {
    follow('')
    runId.value = null
    viewingRun.value = null
    viewingNodeHeaders.value = []
    runState.value = idleRunState()
    clearSelection()
    rebuild()
  }

  async function refreshShownRun() {
    const id = shownRunId()
    if (!id) return
    if (refreshInFlight) { refreshAgain = true; return }
    refreshInFlight = true
    try {
      const detail = await getRun(workflowId, id)
      if (shownRunId() !== id) return
      if (showRun(detail)) refreshAgain = true
      const { run } = detail
      if (runId.value && !isLiveRunStatus(run.status) && run.status !== 'completed') error.value = run.error || `Run ${run.status}.`
    } catch (e) {
      error.value = humanError(e, 'Couldn’t refresh this run.')
    } finally {
      refreshInFlight = false
      if (refreshAgain) { refreshAgain = false; void refreshShownRun() }
    }
  }

  const off: Array<() => void> = []
  try {
    const threadOff = on(`kickside.thread.${workflowId}`, (message: unknown) => {
      if (isWorkflowRunUpdate(message, workflowId)) void refreshShownRun()
    })
    if (typeof threadOff === 'function') off.push(threadOff)
    const visibilityOff = on('@visibility', (visible: unknown) => {
      if (visible === true) void refreshShownRun()
    })
    if (typeof visibilityOff === 'function') off.push(visibilityOff)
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

  async function viewRun(row: RunRow) {
    runsOpen.value = false
    stopRun() // clears any live simulate and any run already being viewed
    viewingRun.value = row
    panelOpen.value = true
    try {
      const detail = await getRun(workflowId, row.run_id)
      // The user may have picked another run, or exited, while this was in flight.
      if (viewingRun.value?.run_id !== row.run_id) return
      if (showRun(detail)) void refreshShownRun()
    } catch (e) {
      error.value = humanError(e, 'Couldn’t load this run.')
    }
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
    if (viewingRun.value) stopRun()
    runsOpen.value = false
    historyOpen.value = false
    error.value = ''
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
    let input: Record<string, unknown> = {}
    try {
      const detail = await getRun(workflowId, run.run_id)
      if (detail.input) input = detail.input
    } catch { /* fall through with an empty payload */ }
    openSimWith(input)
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
    try {
      runId.value = await simulateWorkflow(workflowId, opts)
      runState.value = runStateFromHeaders(engine.doc, [], 'running')
      simOpen.value = false
      rebuild()
      await refreshShownRun()
    } catch (e) {
      simError.value = humanError(e, 'Couldn’t start the run.')
    } finally {
      simBusy.value = false
    }
  }

  onBeforeUnmount(() => {
    follow('')
    for (const unsubscribe of off) unsubscribe()
  })

  return {
    runId,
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
    loadRuns,
    seedLatestRun,
    toggleRuns,
    viewRun,
    openSim,
    closeSim,
    rerunSameInput,
    onSimInput,
    onSimValid,
    runSimulate,
  }
}
