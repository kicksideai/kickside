// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref, type Ref } from 'vue'
import type { keeperHub, HubModuleListItem, HubParameter } from '@hub/keeper-hub.ts'
import { moduleComponent } from '@hub/lib.ts'
import { requiredSetupDescriptors, runRequiredSetups } from '@hub/app/requiredSetup.ts'
import { installPlanned, planBlocker } from '@hub/app/installPlan.ts'
import type { PendingSetup } from '../wizard/steps.ts'

export type QueueLedgerStatus = 'pending' | 'installing' | 'installed' | 'failed'
export interface QueueLedgerItem { component: string; label: string; status: QueueLedgerStatus; message?: string }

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
  // Required setups of installed modules that are not ready, as the Hub reports them.
  pendingSetups: () => readonly PendingSetup[]
  refreshSetups: () => Promise<void>
}

export function useInstallQueue({ hub, installed, installedCount, error, selectableCandidates, candidateKey, candidateById, queuedLabel, profileParameters, loadInstalled, apiMessage, pendingSetups, refreshSetups }: InstallQueueOptions) {
  const queue = ref<string[]>([])
  const advancing = ref(false)
  const queueCompleted = ref(0)
  const queueTotal = ref(0)
  const queueLedger = ref<QueueLedgerItem[]>([])
  const finishingSetups = ref(false)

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
    queueLedger.value = queueLedger.value.map(item => installed.value.has(item.component.toLowerCase())
      ? { ...item, status: 'installed' }
      : item)
    queueCompleted.value = queueLedger.value.filter(item => item.status === 'installed').length
  }

  function pruneInstalledQueue() {
    const availableKeys = new Set(selectableCandidates().map(candidateKey))
    queue.value = queue.value.filter((id, index, rows) => {
      const key = id.toLowerCase()
      return availableKeys.has(key) && rows.findIndex(value => value.toLowerCase() === key) === index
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

  // installOne installs the module Keeper planned and returns the required
  // setups the plan declares.
  async function installOne(component: string): Promise<string[]> {
    const parameters = profileParameters(component)
    await waitForSecurityProjection()
    const plan = await hub.planInstall({
      component, migration_policy: 'up',
      ...(parameters?.length ? { parameters } : {}),
    })
    const blocker = planBlocker(plan)
    if (blocker) throw new Error(blocker)
    const descriptors = requiredSetupDescriptors(plan.requirements || [])
    await installPlanned(hub, plan)
    return descriptors
  }

  // finishSetups runs the required setups that are not ready; the Hub's
  // answers afterwards decide what remains.
  async function finishSetups() {
    if (finishingSetups.value || advancing.value) return
    finishingSetups.value = true
    error.value = ''
    try {
      await runRequiredSetups(hub, pendingSetups().map(setup => setup.descriptor))
    } catch (cause) {
      error.value = `${apiMessage(cause, 'Required setup did not finish.')} Run the setup again, or skip it for now.`
    }
    try {
      await refreshSetups()
    } catch (cause) {
      error.value = apiMessage(cause, 'The required setup status could not be read. Try again.')
    } finally {
      finishingSetups.value = false
    }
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
      const failed: string[] = []
      let setupsUnfinished = 0
      let refreshFailed = false
      queue.value = []
      for (const component of pending) {
        setLedgerStatus(component, 'installing')
        let descriptors: string[]
        try {
          descriptors = await installOne(component)
        } catch (cause) {
          setLedgerStatus(component, 'failed', apiMessage(cause, 'Install failed.'))
          failed.push(component)
          continue
        }
        installedCount.value++
        queueCompleted.value++
        try {
          await runRequiredSetups(hub, descriptors)
          setLedgerStatus(component, 'installed')
        } catch (cause) {
          setLedgerStatus(component, 'installed', `Installed; its required setup did not finish: ${apiMessage(cause, 'Required setup fails.')}`)
          setupsUnfinished++
        }
        try {
          await Promise.all([loadInstalled(), refreshSetups()])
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
      } else if (setupsUnfinished) {
        error.value = 'Some required setup did not finish. Run the setup again, or skip it for now.'
      } else if (refreshFailed) {
        error.value = 'Modules are installed, but the installed list could not be refreshed. Continue to check again.'
      }
    } catch (cause) {
      error.value = apiMessage(cause, 'Could not read installed modules before installing.')
    } finally {
      advancing.value = false
    }
  }

  return { queue, advancing, finishingSetups, queueCompleted, queueTotal, queueLedger, toggleQueued, addQueued, isQueued, resetRunProgress, setLedgerStatus, reconcileLedgerWithInstalled, startQueue, finishSetups }
}
