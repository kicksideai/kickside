// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref, type Ref } from 'vue'
import type { keeperHub, HubModuleListItem, HubParameter } from '@hub/keeper-hub.ts'
import { moduleComponent } from '@hub/lib.ts'
import { requiredSetupDescriptors, runRequiredSetups } from '@hub/app/requiredSetup.ts'
import { installPlanned, planBlocker } from '@hub/app/installPlan.ts'

export type QueueLedgerStatus = 'pending' | 'installing' | 'installed' | 'failed'
export interface QueueLedgerItem { component: string; label: string; status: QueueLedgerStatus; message?: string }

// The checkpoint keeps what the install queue cannot read back from Keeper: the
// roots the owner chose and required setup still to run for installed modules.
export interface QueueProgress {
  setups: Record<string, string[]>
  recordRoots: (components: string[]) => Promise<void>
  recordSetups: (component: string, descriptors: string[]) => Promise<void>
  clearSetups: (component: string) => Promise<void>
}

interface InstallQueueOptions {
  hub: ReturnType<typeof keeperHub>
  installed: Ref<Set<string>>
  installedCount: Ref<number>
  error: Ref<string>
  selectableCandidates: () => HubModuleListItem[]
  candidateKey: (module: HubModuleListItem) => string
  candidateById: (id: string) => HubModuleListItem | null
  queuedLabel: (id: string) => string
  profileParameters: (id: string) => HubParameter[] | undefined
  loadInstalled: () => Promise<void>
  apiMessage: (cause: unknown, fallback: string) => string
  progress: QueueProgress
}

export function useInstallQueue({ hub, installed, installedCount, error, selectableCandidates, candidateKey, candidateById, queuedLabel, profileParameters, loadInstalled, apiMessage, progress }: InstallQueueOptions) {
  const queue = ref<string[]>([])
  const advancing = ref(false)
  const queueCompleted = ref(0)
  const queueTotal = ref(0)
  const queueLedger = ref<QueueLedgerItem[]>([])
  // Modules installed while their required setup still has to run. Seeded from
  // the checkpoint so a reload resumes the setup without reinstalling.
  const pendingSetups = new Map<string, { component: string; descriptors: string[] }>(
    Object.entries(progress.setups).map(([component, descriptors]) => [component.toLowerCase(), { component, descriptors }]),
  )

  function isQueued(module: HubModuleListItem): boolean {
    return queue.value.some(id => id.toLowerCase() === candidateKey(module))
  }

  function toggleQueued(module: HubModuleListItem) {
    const id = moduleComponent(module).trim()
    const key = id.toLowerCase()
    if (!id || !candidateById(id) || advancing.value) return
    queue.value = isQueued(module)
      ? queue.value.filter(existing => existing.toLowerCase() !== key)
      : [...queue.value, id]
    resetRunProgress()
  }

  function addQueued(ids: string[]) {
    const next = [...queue.value]
    const seen = new Set(next.map(id => id.toLowerCase()))
    for (const id of ids) {
      const module = candidateById(id)
      if (!module) continue
      const canonical = moduleComponent(module).trim()
      const key = canonical.toLowerCase()
      if (!canonical || seen.has(key)) continue
      seen.add(key)
      next.push(canonical)
    }
    queue.value = next
    resetRunProgress()
  }

  // pendingSetupComponents lists installed modules whose required setup still
  // has to finish; the queue offers them for a retry.
  function pendingSetupComponents(): string[] {
    return [...pendingSetups.values()].map(item => item.component)
  }

  function resetRunProgress() {
    queueCompleted.value = 0
    queueTotal.value = 0
    queueLedger.value = []
  }

  function setLedgerStatus(component: string, status: QueueLedgerStatus, message?: string) {
    const key = component.toLowerCase()
    queueLedger.value = queueLedger.value.map(item => item.component.toLowerCase() === key
      ? { ...item, status, message }
      : item)
  }

  function reconcileLedgerWithInstalled() {
    if (!queueLedger.value.length) return
    queueLedger.value = queueLedger.value.map(item => installed.value.has(item.component.toLowerCase()) && !pendingSetups.has(item.component.toLowerCase())
      ? { ...item, status: 'installed' }
      : item)
    queueCompleted.value = queueLedger.value.filter(item => item.status === 'installed').length
  }

  function pruneInstalledQueue() {
    const availableKeys = new Set(selectableCandidates().map(candidateKey))
    queue.value = queue.value.filter((id, index, rows) => {
      const key = id.toLowerCase()
      return (availableKeys.has(key) || pendingSetups.has(key)) && rows.findIndex(value => value.toLowerCase() === key) === index
    })
  }

  async function waitForSecurityProjection() {
    const deadline = Date.now() + 15_000
    while (!(await hub.securityProjectionStatus()).current) {
      const remaining = deadline - Date.now()
      if (remaining <= 0) throw new Error('Security permissions do not become current after installation.')
      await new Promise(resolve => setTimeout(resolve, Math.min(250, remaining)))
    }
  }

  async function installOne(component: string) {
    const key = component.toLowerCase()
    let descriptors = pendingSetups.get(key)?.descriptors
    if (!installed.value.has(key) || !descriptors) {
      const parameters = profileParameters(component)
      await waitForSecurityProjection()
      const plan = await hub.planInstall({
        component, migration_policy: 'up',
        ...(parameters?.length ? { parameters } : {}),
      })
      const blocker = planBlocker(plan)
      if (blocker) throw new Error(blocker)
      descriptors = requiredSetupDescriptors(plan.requirements || [])
      if (descriptors.length) {
        pendingSetups.set(key, { component, descriptors })
        await progress.recordSetups(component, descriptors)
      }
      await installPlanned(hub, plan)
    }
    await runRequiredSetups(hub, descriptors)
    if (pendingSetups.delete(key)) await progress.clearSetups(component)
  }

  async function startQueue() {
    if (advancing.value || !queue.value.length) return
    advancing.value = true
    error.value = ''
    try {
      await loadInstalled()
      reconcileLedgerWithInstalled()
      pruneInstalledQueue()
      if (!queue.value.length) return
      if (!queueTotal.value || !queueLedger.value.length) {
        queueCompleted.value = 0
        queueTotal.value = queue.value.length
        queueLedger.value = queue.value.map(component => ({ component, label: queuedLabel(component), status: 'pending' }))
      }
      const pending = [...queue.value]
      await progress.recordRoots(pending)
      const failed: string[] = []
      let refreshFailed = false
      queue.value = []
      for (const component of pending) {
        setLedgerStatus(component, 'installing')
        try {
          await installOne(component)
        } catch (cause) {
          setLedgerStatus(component, 'failed', apiMessage(cause, 'Install failed.'))
          failed.push(component)
          continue
        }
        setLedgerStatus(component, 'installed')
        installedCount.value++
        queueCompleted.value++
        try {
          await loadInstalled()
          reconcileLedgerWithInstalled()
        } catch {
          // The install already succeeded; a stale inventory read must not turn
          // it into a failed package the owner could reinstall.
          refreshFailed = true
        }
      }
      queue.value = failed
      if (failed.length) {
        error.value = `${failed.length} module${failed.length === 1 ? '' : 's'} could not be installed. Review the failed item${failed.length === 1 ? '' : 's'} below and retry.`
      } else if (refreshFailed) {
        error.value = 'Modules are installed, but the installed list could not be refreshed. Reload the page before continuing.'
      }
    } catch (cause) {
      error.value = apiMessage(cause, 'Could not read installed modules before installing.')
    } finally {
      advancing.value = false
    }
  }

  return { queue, advancing, queueCompleted, queueTotal, queueLedger, toggleQueued, addQueued, isQueued, resetRunProgress, setLedgerStatus, reconcileLedgerWithInstalled, startQueue, pendingSetupComponents }
}
