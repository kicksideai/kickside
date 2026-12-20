// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, onBeforeUnmount, ref, type Ref } from 'vue'
import { host } from '@wippy-fe/proxy'
import { KeeperHubError, type InstallRunModule, type InstallRunRequest, type InstallRunStatus, type keeperHub } from '../keeper-hub.ts'

type Hub = Pick<ReturnType<typeof keeperHub>, 'startInstallRun' | 'installRunStatus'>

// Pages that show the run (the setup checklist) listen for this to read it again.
export const INSTALL_RUN_CHANGED = 'kickside:install-run-changed'
const POLL_MS = 2000

export interface InstallRunRow extends InstallRunModule {
  needsSettings: boolean
}

function dispatch(name: string) {
  window.dispatchEvent(new CustomEvent(name))
}

// Follows the module install run the server executes. The run outlives the page: mounting reads it back,
// and while it runs the page polls it. A failed module the administrator has since installed elsewhere
// shows as installed; the record is the server's and reads never change it.
export function useInstallRun(hub: Hub, installed: Ref<Set<string>>, apiMessage: (cause: unknown, fallback: string) => string) {
  const run = ref<InstallRunStatus | null>(null)
  const starting = ref(false)
  const error = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  let stopped = false

  const running = computed(() => run.value?.status === 'running' && run.value.active === true)
  const interrupted = computed(() => run.value?.status === 'running' && run.value.active === false)
  const rows = computed<InstallRunRow[]>(() => (run.value?.modules || []).map(module => {
    if (module.status === 'failed' && installed.value.has(module.component.toLowerCase())) {
      return { component: module.component, status: 'installed', needsSettings: false }
    }
    return { ...module, needsSettings: module.status === 'failed' && module.code === 'REQUIREMENTS_MISSING' }
  }))
  const failed = computed(() => rows.value.filter(row => row.status === 'failed'))
  const completed = computed(() => rows.value.filter(row => row.status === 'installed').length)

  function announce(previous: InstallRunStatus | null, next: InstallRunStatus) {
    const same = previous !== null && previous.id === next.id
    const before = new Map((same ? previous.modules || [] : []).map(module => [module.component, module.status]))
    const changed = previous?.id !== next.id || previous?.status !== next.status
      || (next.modules || []).some(module => before.get(module.component) !== module.status)
    if (!changed) return
    if ((next.modules || []).some(module => module.status === 'installed' && before.get(module.component) !== 'installed')) {
      dispatch('kickside:modules-changed')
      dispatch('kickside:nav-changed')
    }
    dispatch(INSTALL_RUN_CHANGED)
  }

  async function refresh() {
    if (timer) clearTimeout(timer)
    timer = undefined
    try {
      const next = await hub.installRunStatus()
      if (stopped) return
      const previous = run.value
      run.value = next
      announce(previous, next)
    } catch (cause) {
      if (stopped) return
      error.value = apiMessage(cause, 'Could not read the module installs.')
    }
    if (!stopped && run.value?.status === 'running' && run.value.active === true) timer = setTimeout(refresh, POLL_MS)
  }

  async function start(modules: InstallRunRequest[]) {
    if (starting.value || running.value || !modules.length) return
    starting.value = true
    error.value = ''
    let refusal = ''
    try {
      await hub.startInstallRun(modules)
    } catch (cause) {
      refusal = apiMessage(cause, 'Could not start the install.')
      if (!(cause instanceof KeeperHubError && cause.code === 'INSTALL_RUN_ACTIVE')) error.value = refusal
    } finally {
      starting.value = false
    }
    await refresh()
    // A refusal while nothing of ours runs (first boot still installing) keeps its reason in view.
    if (refusal && !error.value && run.value?.status !== 'running') error.value = refusal
  }

  function retry() {
    return start(failed.value.map(row => ({ component: row.component })))
  }

  function resume() {
    return start(rows.value.filter(row => row.status === 'pending' || row.status === 'installing').map(row => ({ component: row.component })))
  }

  function openModules() {
    host.navigate('/system/modules')
  }

  onBeforeUnmount(() => {
    stopped = true
    if (timer) clearTimeout(timer)
  })

  return { run, rows, failed, completed, running, interrupted, starting, error, refresh, start, retry, resume, openModules }
}
