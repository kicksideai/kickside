import { nextTick, onBeforeUnmount, getCurrentInstance, type Ref } from 'vue'
import { mountWorkflowShare, type WorkflowShareHandle } from '../share'
import { ADD_TRIGGER_PUBLISH_FIRST, canAddTrigger } from '../panels/add-trigger'

interface CanvasOverlayActionsOptions {
  workflowId: string
  shareOpen: Ref<boolean>
  shareHost: Ref<HTMLElement | null>
  historyOpen: Ref<boolean>
  addTriggerOpen: Ref<boolean>
  runsOpen: Ref<boolean>
  simOpen: Ref<boolean>
  publishedVersion: Ref<number>
  error: Ref<string>
  clearIntentOverlays: () => void
  rememberOverlayInvoker: (fallback?: HTMLElement | null) => void
  restoreOverlayFocusFallback: () => Promise<void>
  openRunDialog: () => void
  closeSim: () => void
  toggleRunsPanel: () => void
}

export function useCanvasOverlayActions(options: CanvasOverlayActionsOptions) {
  const {
    workflowId, shareOpen, shareHost, historyOpen, addTriggerOpen, runsOpen, simOpen,
    publishedVersion, error, clearIntentOverlays, rememberOverlayInvoker,
    restoreOverlayFocusFallback, openRunDialog, closeSim, toggleRunsPanel,
  } = options

  let shareHandle: WorkflowShareHandle | null = null
  let shareSeq = 0
  let shareAlive = true

  async function openShare(invoker: HTMLElement | null = null) {
    clearIntentOverlays()
    rememberOverlayInvoker(invoker)
    shareHandle?.dispose()
    shareHandle = null
    const seq = ++shareSeq
    shareOpen.value = true
    await nextTick()
    if (!shareAlive || seq !== shareSeq || !shareHost.value) return
    const handle = await mountWorkflowShare(shareHost.value, workflowId, 'Workflow', closeShare, (msg) => {
      error.value = msg
    })
    if (!shareAlive || seq !== shareSeq || !shareOpen.value) {
      handle?.dispose()
      return
    }
    shareHandle = handle
  }
  function closeShare() {
    shareSeq++
    shareHandle?.dispose()
    shareHandle = null
    shareOpen.value = false
    void restoreOverlayFocusFallback()
  }

  if (getCurrentInstance()) {
    onBeforeUnmount(() => {
      shareAlive = false
      shareSeq++
      shareHandle?.dispose()
      shareHandle = null
    })
  }

  function toggleHistory(invoker: HTMLElement | null = null) {
    clearIntentOverlays()
    if (!historyOpen.value) rememberOverlayInvoker(invoker)
    historyOpen.value = !historyOpen.value
    if (historyOpen.value) { runsOpen.value = false; simOpen.value = false }
  }
  function closeHistory() {
    historyOpen.value = false
    void restoreOverlayFocusFallback()
  }
  function openAddTrigger(invoker: HTMLElement | null = null) {
    if (!canAddTrigger(publishedVersion.value)) {
      error.value = `${ADD_TRIGGER_PUBLISH_FIRST}.`
      return
    }
    clearIntentOverlays()
    rememberOverlayInvoker(invoker)
    addTriggerOpen.value = true
    historyOpen.value = false
    runsOpen.value = false
    simOpen.value = false
  }
  function closeAddTrigger() {
    addTriggerOpen.value = false
    void restoreOverlayFocusFallback()
  }

  function openSim(invoker: HTMLElement | null = null) {
    clearIntentOverlays()
    rememberOverlayInvoker(invoker)
    openRunDialog()
  }
  function closeRunDialog() {
    closeSim()
    void restoreOverlayFocusFallback()
  }
  function toggleRuns(invoker: HTMLElement | null = null) {
    clearIntentOverlays()
    if (!runsOpen.value) rememberOverlayInvoker(invoker)
    toggleRunsPanel()
  }
  function closeRuns() {
    runsOpen.value = false
    void restoreOverlayFocusFallback()
  }

  return {
    openShare, closeShare, toggleHistory, closeHistory, openAddTrigger, closeAddTrigger,
    openSim, closeRunDialog, toggleRuns, closeRuns,
  }
}
