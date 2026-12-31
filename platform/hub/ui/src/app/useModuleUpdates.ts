import { computed, getCurrentInstance, onUnmounted, ref, type Ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import { keeperHub, KeeperHubError, type HubInstallPlan } from '../keeper-hub.ts'
import { errorMessage, resolvedDependencyVersion } from '../lib.ts'
import type { InstalledRow, UpdateInfo, UpdateStatus } from './modules-page.types.ts'
import {
  APP_COMPONENT, KEEPER_COMPONENT, activateKeeperForAppUpdate, legacyKeeperForAppUpdate,
} from './app-update-prerequisite.ts'
import { installPlanned, planBlocker } from './installPlan.ts'
import {
  HubProgressCorrelator,
  isOperationInProgressError,
  isPlanOutdatedError,
  reassuranceMessage,
  scanProgressPercent,
  type HubProgressMode,
  type HubStepCounter,
} from './hubProgress.ts'

export const SCAN_CONCURRENCY = 6
export const CONFLICT_MESSAGE = 'Another module update is already running on this workspace. Wait a moment and refresh before retrying.'
export const PLAN_OUTDATED_MESSAGE = 'Workspace modules changed while planning this update. Click Update again to re-plan with the latest state.'

interface ModuleUpdatesOptions {
  hub: ReturnType<typeof keeperHub>
  installed: Ref<InstalledRow[]>
  installedError: Ref<string | null>
  installedCanUpdate: (dep?: InstalledRow | null) => boolean
  installedIsRoot: (dep?: InstalledRow | null) => boolean
  showToast: (kind: 'ok' | 'error', message: string) => void
  notifyModulesChanged: () => void
  refreshAll: () => Promise<void>
  refreshSelectedDetail: () => Promise<void>
}

export function useModuleUpdates({ hub, installed, installedError, installedCanUpdate, installedIsRoot, showToast, notifyModulesChanged, refreshAll, refreshSelectedDetail }: ModuleUpdatesOptions) {
  const updateScan = ref<Record<string, UpdateInfo>>({})
  const updateScanLoading = ref(false)
  const scanProgress = ref<{ done: number; total: number } | null>(null)
  const updateStage = ref('')
  const updateOperationTitle = ref('')
  const updateStepCounter = ref<HubStepCounter | null>(null)
  const updateProgressPercent = ref<number | null>(null)
  const updateProgressMode = ref<HubProgressMode>('plan')
  const updateElapsedSec = ref(0)
  const updateAllRunning = ref(false)
  const updatingComponent = ref<string | null>(null)
  const updateBusy = computed(() => updateAllRunning.value || Boolean(updatingComponent.value))
  const updateAllError = ref<{ message: string; code?: string; kind?: 'warn' | 'err' } | null>(null)
  let updatingRoot = false
  let elapsedTimer: ReturnType<typeof setInterval> | null = null
  let unsubProgress: (() => void) | null = null
  const correlator = new HubProgressCorrelator()

  function setProgressPhase(
    mode: HubProgressMode,
    stage: string,
    opts?: { percent?: number | null; stepCounter?: HubStepCounter | null; components?: string[] },
  ) {
    updateProgressMode.value = mode
    updateStage.value = stage
    if (opts && 'percent' in opts) updateProgressPercent.value = opts.percent ?? null
    if (opts && 'stepCounter' in opts) updateStepCounter.value = opts.stepCounter ?? null
    if (mode === 'install' && opts?.components) {
      correlator.beginPhase(opts.components)
    } else if (mode !== 'install') {
      correlator.pause()
    }
  }

  function startProgress(
    initialStage: string,
    opts?: { mode?: HubProgressMode; title?: string; percent?: number | null; listenEvents?: boolean },
  ) {
    stopProgress()
    correlator.reset()
    updateProgressMode.value = opts?.mode ?? 'plan'
    updateOperationTitle.value = opts?.title ?? ''
    updateStage.value = initialStage
    updateStepCounter.value = null
    updateProgressPercent.value = opts?.percent ?? null
    updateElapsedSec.value = 0
    const startedAt = Date.now()
    elapsedTimer = setInterval(() => {
      updateElapsedSec.value = Math.floor((Date.now() - startedAt) / 1000)
    }, 250)
    if (opts?.listenEvents !== false) {
      try {
        const off = on('keeper.hub', (msg: unknown) => {
          const update = correlator.accept(msg)
          if (!update) return
          if (update.label) updateStage.value = update.label
          if (update.stepCounter !== undefined) updateStepCounter.value = update.stepCounter
          if (update.percent !== undefined) updateProgressPercent.value = update.percent
        })
        unsubProgress = typeof off === 'function' ? off : null
      } catch { unsubProgress = null }
    }
  }

  function stopProgress() {
    if (elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null }
    if (unsubProgress) { try { unsubProgress() } catch { /* ignore */ } unsubProgress = null }
    correlator.reset()
    updateStage.value = ''
    updateOperationTitle.value = ''
    updateStepCounter.value = null
    updateProgressPercent.value = null
    updateElapsedSec.value = 0
  }

  if (getCurrentInstance()) {
    onUnmounted(stopProgress)
  }

  const updateProgressLabel = computed(() => {
    if (updateScanLoading.value && scanProgress.value) {
      return `Scanning ${scanProgress.value.done} / ${scanProgress.value.total}…`
    }
    return updateStage.value
  })

  const updateReassurance = computed(() => {
    if (!updateScanLoading.value && !updateBusy.value) return ''
    return reassuranceMessage(updateElapsedSec.value, updateProgressMode.value)
  })

  const availableUpdates = computed(() => installed.value.filter(dep => {
    const info = updateInfoForDep(dep)
    return installedCanUpdate(dep) && installedIsRoot(dep) && info
      && ['available', 'failed', 'blocked', 'skipped'].includes(info.status)
      && isNewerVersion(info.latestVersion, resolvedDependencyVersion(dep))
  }))

function versionParts(v: string): number[] {
  const cleaned = String(v || '').trim().replace(/^[^\d]*/, '')
  const match = cleaned.match(/\d+(?:\.\d+)*/)
  return (match?.[0] || '').split('.').filter(Boolean).map(Number)
}

function compareVersions(a: string, b: string): number {
  const aa = versionParts(a)
  const bb = versionParts(b)
  const n = Math.max(aa.length, bb.length)
  for (let i = 0; i < n; i++) {
    const av = aa[i] || 0
    const bv = bb[i] || 0
    if (av !== bv) return av > bv ? 1 : -1
  }
  return String(a || '').localeCompare(String(b || ''))
}

function latestVersionFrom(items: { version?: string; is_latest?: boolean }[] = []): string {
  const latest = items.find(v => v.is_latest) || items[0]
  return String(latest?.version || '')
}

function isNewerVersion(latest: string, current: string): boolean {
  return Boolean(latest && current && latest !== current && compareVersions(latest, current) > 0)
}

// Updating must never turn a tracking root into an exact pin. The Hub
// planner resolves this lower-bound constraint to the selected release now,
// while subsequent resolves remain eligible for newer releases.
function trackingConstraint(version: string): string {
  const normalized = String(version || '').trim().replace(/^[>=<~^]+v?/, '')
  return normalized ? `>=${normalized}` : '>=v0.0.0'
}

function updateInfoForDep(dep?: InstalledRow | null): UpdateInfo | null {
  if (!dep?.component) return null
  return updateScan.value[dep.component] || null
}

function setUpdateInfo(component: string, patch: Partial<UpdateInfo>) {
  const current = updateScan.value[component]
  updateScan.value = {
    ...updateScan.value,
    [component]: {
      component,
      currentVersion: patch.currentVersion ?? current?.currentVersion ?? '',
      latestVersion: patch.latestVersion ?? current?.latestVersion ?? '',
      status: patch.status ?? current?.status ?? 'current',
      message: patch.message,
    },
  }
}

function updateStatusLabel(dep: InstalledRow): string {
  const info = updateInfoForDep(dep)
  if (!info) return ''
  if (info.status === 'available') return `${info.currentVersion || '?'} → ${info.latestVersion || '?'}`
  if (info.status === 'queued') return 'queued'
  if (info.status === 'skipped') return 'skipped'
  if (info.status === 'planning') return 'planning'
  if (info.status === 'updating') return 'updating'
  if (info.status === 'updated') return 'updated'
  if (info.status === 'blocked') return 'blocked'
  if (info.status === 'failed') return 'failed'
  return ''
}

function updateStatusIcon(dep: InstalledRow): string {
  const status = updateInfoForDep(dep)?.status
  if (status === 'planning' || status === 'updating') return 'tabler:loader-2'
  if (status === 'updated') return 'tabler:check'
  if (status === 'queued') return 'tabler:clock'
  if (status === 'skipped') return 'tabler:player-skip-forward'
  if (status === 'blocked') return 'tabler:lock'
  if (status === 'failed') return 'tabler:alert-triangle'
  return 'tabler:arrow-up-circle'
}

function updateStatusBusy(dep: InstalledRow): boolean {
  const status = updateInfoForDep(dep)?.status
  return status === 'planning' || status === 'updating'
}

async function scanInstalledUpdates() {
  if (!hub || updateScanLoading.value || updateAllRunning.value || updatingRoot) return
  const targets = installed.value.filter(dep => installedCanUpdate(dep) && installedIsRoot(dep))
  updateScanLoading.value = true
  installedError.value = null
  updateAllError.value = null
  scanProgress.value = { done: 0, total: targets.length }
  startProgress(
    targets.length ? `Scanning 0 / ${targets.length}…` : 'Scanning updates…',
    { mode: 'scan', title: 'Checking for updates', percent: targets.length ? 0 : null, listenEvents: false },
  )
  const next: Record<string, UpdateInfo> = {}
  let found = 0
  let failed = 0
  let done = 0
  let cursor = 0

  async function worker() {
    while (cursor < targets.length) {
      const dep = targets[cursor++]
      const currentVersion = resolvedDependencyVersion(dep)
      try {
        const versions = await hub.listVersions(dep.component)
        const latestVersion = latestVersionFrom(versions.items)
        const status: UpdateStatus = isNewerVersion(latestVersion, currentVersion) ? 'available' : 'current'
        if (status === 'available') found++
        next[dep.component] = { component: dep.component, currentVersion, latestVersion, status }
      } catch (e: unknown) {
        failed++
        next[dep.component] = {
          component: dep.component,
          currentVersion,
          latestVersion: '',
          status: 'failed',
          message: errorMessage(e, 'version scan failed'),
        }
      }
      done++
      updateScan.value = { ...next }
      scanProgress.value = { done, total: targets.length }
      updateStage.value = `Scanning ${done} / ${targets.length}…`
      updateProgressPercent.value = scanProgressPercent(done, targets.length)
    }
  }

  try {
    const workerCount = Math.min(SCAN_CONCURRENCY, targets.length)
    await Promise.all(Array.from({ length: workerCount }, () => worker()))
    showToast('ok', `Found ${found} update${found === 1 ? '' : 's'}${failed ? `, ${failed} failed` : ''}`)
  } finally {
    stopProgress()
    scanProgress.value = null
    updateScanLoading.value = false
  }
}

// Plan one installed root's update to `version`. Marks the row planning while
// the planner runs and records why it cannot proceed; planning exceptions
// propagate to the caller so conflict and drift handling stay uniform.
async function planRootUpdate(dep: InstalledRow, version: string): Promise<HubInstallPlan | null> {
  const component = dep.component
  setUpdateInfo(component, { status: 'planning', message: undefined })
  const plan = await hub!.planInstall({ id: dep.dependencyId, component, version, migration_policy: 'up' })
  const message = planBlocker(plan)
  if (message) {
    setUpdateInfo(component, { status: 'blocked', message })
    return null
  }
  return plan
}

function plannedVersionFor(plan: HubInstallPlan, component: string, fallback: string): string {
  const node = plan.graph?.find(row => row.module === component)
  return node?.version || fallback
}

async function stageKeeper(legacy: NonNullable<Awaited<ReturnType<typeof legacyKeeperForAppUpdate>>>): Promise<string | undefined> {
  const offered = updateScan.value[KEEPER_COMPONENT]?.latestVersion
  setUpdateInfo(KEEPER_COMPONENT, { currentVersion: legacy.active, status: 'planning' })
  try {
    const { version, restart } = await activateKeeperForAppUpdate(hub!, legacy, offered)
    setUpdateInfo(KEEPER_COMPONENT, { status: 'updated', currentVersion: version, latestVersion: version, message: restart })
    return restart
  } catch (e: unknown) {
    setUpdateInfo(KEEPER_COMPONENT, { status: 'failed', message: errorMessage(e, 'Keeper update failed') })
    throw e
  }
}

function keeperUpdatedNote(restart?: string): string {
  return restart ? `Keeper was updated. ${restart}` : 'Keeper was updated.'
}

function withKeeperNote(message: string, keeperUpdated: boolean, restart?: string): string {
  return keeperUpdated ? `${keeperUpdatedNote(restart)} ${message}` : message
}

function reportUpdated(message: string, ...restarts: (string | undefined)[]) {
  const restart = [...new Set(restarts.filter(Boolean))].join(' ')
  if (restart) updateAllError.value = { kind: 'warn', message: restart }
  else showToast('ok', message)
}

async function updateInstalledDependency(dep: InstalledRow): Promise<boolean> {
  if (!hub || !dep.component || updateScanLoading.value || updateAllRunning.value || updatingRoot) return false
  updatingRoot = true
  updatingComponent.value = dep.component
  updateAllError.value = null
  let keeperUpdated = false
  let keeperRestart: string | undefined
  let moduleUpdated = false
  let phase: 'plan' | 'install' = 'plan'
  startProgress(`Planning update for ${dep.component}…`, {
    mode: 'plan',
    title: `Updating ${dep.component}`,
    percent: null,
  })
  try {
    let info = updateInfoForDep(dep)
    if (!info) {
      setProgressPhase('scan', `Checking latest version for ${dep.component}…`, { percent: null, stepCounter: null })
      const currentVersion = resolvedDependencyVersion(dep)
      const versions = await hub.listVersions(dep.component)
      const latestVersion = latestVersionFrom(versions.items)
      info = {
        component: dep.component,
        currentVersion,
        latestVersion,
        status: isNewerVersion(latestVersion, currentVersion) ? 'available' : 'current',
      }
      setUpdateInfo(dep.component, info)
    }
    if (!info.latestVersion || !isNewerVersion(info.latestVersion, resolvedDependencyVersion(dep))) return true

    updateOperationTitle.value = `Updating ${dep.component} → ${info.latestVersion}`
    const version = trackingConstraint(info.latestVersion)
    const legacy = dep.component === APP_COMPONENT ? await legacyKeeperForAppUpdate(hub) : null
    phase = 'plan'
    setProgressPhase('plan', `Planning update for ${dep.component}…`, { percent: null, stepCounter: null })
    let planned = await planRootUpdate(dep, version)
    if (!planned) return false
    if (legacy) {
      phase = 'install'
      setProgressPhase('install', 'Updating Keeper prerequisite…', {
        percent: null, stepCounter: null, components: [KEEPER_COMPONENT],
      })
      keeperRestart = await stageKeeper(legacy)
      keeperUpdated = true
      phase = 'plan'
      setProgressPhase('plan', `Re-planning ${dep.component}…`, { percent: null, stepCounter: null })
      planned = await planRootUpdate(dep, version)
      if (!planned) {
        const message = updateInfoForDep(dep)?.message || 'KickSide update paused'
        setUpdateInfo(dep.component, { message: `${keeperUpdatedNote(keeperRestart)} ${message}` })
        return false
      }
    }

    const targetVersion = plannedVersionFor(planned, dep.component, info.latestVersion)
    updateOperationTitle.value = `Updating ${dep.component} → ${targetVersion}`
    setUpdateInfo(dep.component, { status: 'updating' })
    phase = 'install'
    setProgressPhase('install', 'Applying changeset…', {
      percent: null, stepCounter: null, components: [dep.component],
    })
    const { restart } = await installPlanned(hub, planned)
    moduleUpdated = true
    setUpdateInfo(dep.component, {
      status: 'updated',
      currentVersion: targetVersion,
      latestVersion: targetVersion,
    })
    reportUpdated(`Updated ${dep.component} to ${targetVersion}`, keeperRestart, restart)
    return true
  } catch (e: unknown) {
    if (isOperationInProgressError(e)) {
      setUpdateInfo(dep.component, { status: 'available', message: undefined })
      const message = withKeeperNote(CONFLICT_MESSAGE, keeperUpdated, keeperRestart)
      updateAllError.value = { kind: 'warn', code: 'CONFLICT', message }
      showToast('error', message)
      return false
    }
    if (isPlanOutdatedError(e)) {
      setUpdateInfo(dep.component, { status: 'available', message: undefined })
      const message = withKeeperNote(PLAN_OUTDATED_MESSAGE, keeperUpdated, keeperRestart)
      updateAllError.value = { kind: 'warn', code: 'PLAN_OUTDATED', message }
      showToast('error', message)
      return false
    }
    const message = errorMessage(e, phase === 'plan' ? 'update plan failed' : 'update failed')
    const display = withKeeperNote(message, keeperUpdated, keeperRestart)
    setUpdateInfo(dep.component, { status: 'failed', message: display })
    updateAllError.value = {
      kind: 'err',
      message: `Could not ${phase} ${dep.component}. ${display}`,
      code: e instanceof KeeperHubError ? e.code : undefined,
    }
    showToast('error', display)
    return false
  } finally {
    try {
      correlator.pause()
      if (moduleUpdated || keeperUpdated) {
        setProgressPhase('plan', 'Refreshing module status…', {
          percent: moduleUpdated ? 98 : null,
          stepCounter: null,
        })
        notifyModulesChanged()
        await refreshUpdateStatus()
      }
    } finally {
      stopProgress()
      updatingComponent.value = null
      updatingRoot = false
    }
  }
}

async function refreshUpdateStatus() {
  try {
    await refreshAll()
    await refreshSelectedDetail()
  } catch (e: unknown) {
    showToast('error', `Module status could not be refreshed: ${errorMessage(e, 'refresh failed')}`)
  }
}

async function planAvailableUpdates(pending: InstalledRow[], keeperNote?: string) {
  for (const dep of pending) setUpdateInfo(dep.component, { status: 'planning' })
  const plan = await hub!.planBatchInstall({
    dependencies: pending.map(dep => ({
      id: dep.dependencyId,
      component: dep.component,
      version: trackingConstraint(updateInfoForDep(dep)!.latestVersion),
    })),
    migration_policy: 'up',
  })
  const blockers = new Map<string, string>()
  for (const root of plan.plans) {
    const blocker = planBlocker(root)
    if (blocker) blockers.set(root.dependency?.component || 'Unknown module', blocker)
  }
  if (!plan.applicable || blockers.size) {
    for (const dep of pending) setUpdateInfo(dep.component, {
      status: blockers.has(dep.component) ? 'blocked' : 'skipped',
      message: blockers.get(dep.component) || 'Batch not applied because its plan is blocked',
    })
    const message = blockers.size
      ? [...blockers].map(([component, text]) => `${component}: ${text}`).join('. ')
      : keeperNote ? 'Update plan cannot be applied.' : 'Update plan cannot be applied. No modules were changed.'
    updateAllError.value = {
      message: keeperNote ? `${keeperNote} ${message}` : message,
      code: 'PLAN_NOT_APPLICABLE',
    }
    showToast('error', updateAllError.value.message)
    return null
  }
  if (!plan.install_payload?.dependencies?.length) {
    throw new KeeperHubError('INSTALL_PAYLOAD_MISSING', 'Update plan returned no install payload')
  }
  return plan
}

async function updateAllAvailable() {
  if (updateScanLoading.value || updateAllRunning.value || updatingRoot || availableUpdates.value.length === 0) return
  updateAllRunning.value = true
  updateAllError.value = null
  let pending = [...availableUpdates.value]
  let keeperUpdated = false
  let keeperRestart: string | undefined
  let batchUpdated = false
  let phase: 'plan' | 'install' = 'plan'
  startProgress(`Planning batch (${pending.length} module${pending.length === 1 ? '' : 's'})…`, {
    mode: 'plan',
    title: `Updating ${pending.length} module${pending.length === 1 ? '' : 's'}`,
    percent: null,
  })
  try {
    const legacy = pending.some(dep => dep.component === APP_COMPONENT) ? await legacyKeeperForAppUpdate(hub!) : null
    let plan = await planAvailableUpdates(pending)
    if (!plan) return
    if (legacy) {
      phase = 'install'
      setProgressPhase('install', 'Updating Keeper prerequisite…', {
        percent: null, stepCounter: null, components: [KEEPER_COMPONENT],
      })
      keeperRestart = await stageKeeper(legacy)
      keeperUpdated = true
      pending = pending.filter(dep => dep.component !== KEEPER_COMPONENT)
      phase = 'plan'
      setProgressPhase('plan', `Planning batch (${pending.length} module${pending.length === 1 ? '' : 's'})…`, { percent: null, stepCounter: null })
      plan = await planAvailableUpdates(pending, keeperUpdatedNote(keeperRestart))
      if (!plan) return
    }
    const count = pending.length + (keeperUpdated ? 1 : 0)
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'updating' })
    phase = 'install'
    setProgressPhase('install', 'Applying changeset…', {
      percent: null, stepCounter: null, components: pending.map(dep => dep.component),
    })
    const { restart } = await installPlanned(hub!, plan)
    batchUpdated = true
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'updated' })
    reportUpdated(`Updated ${count} module${count === 1 ? '' : 's'}`, keeperRestart, restart)
  } catch (e: unknown) {
    if (isOperationInProgressError(e)) {
      for (const dep of pending) setUpdateInfo(dep.component, { status: 'available', message: undefined })
      const message = withKeeperNote(CONFLICT_MESSAGE, keeperUpdated, keeperRestart)
      updateAllError.value = { kind: 'warn', code: 'CONFLICT', message }
      showToast('error', message)
      return
    }
    if (isPlanOutdatedError(e)) {
      for (const dep of pending) setUpdateInfo(dep.component, { status: 'available', message: undefined })
      const message = withKeeperNote(PLAN_OUTDATED_MESSAGE, keeperUpdated, keeperRestart)
      updateAllError.value = { kind: 'warn', code: 'PLAN_OUTDATED', message }
      showToast('error', message)
      return
    }
    const message = withKeeperNote(errorMessage(e, 'update failed'), keeperUpdated, keeperRestart)
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'failed', message })
    updateAllError.value = {
      kind: 'err',
      message: `Could not ${phase} updates. ${message}`,
      code: e instanceof KeeperHubError ? e.code : undefined,
    }
    showToast('error', message)
  } finally {
    try {
      correlator.pause()
      setProgressPhase('plan', 'Refreshing module status…', {
        percent: batchUpdated ? 98 : null,
        stepCounter: null,
      })
      if (keeperUpdated || batchUpdated) notifyModulesChanged()
      await refreshUpdateStatus()
    } finally {
      stopProgress()
      updateAllRunning.value = false
    }
  }
}


  return {
    updateScan, updateScanLoading, scanProgress, updateStage, updateOperationTitle,
    updateStepCounter, updateProgressPercent, updateReassurance, updateElapsedSec, updateProgressLabel,
    updateAllRunning, updatingComponent, updateBusy, updateAllError, availableUpdates,
    updateInfoForDep, updateStatusLabel, updateStatusIcon, updateStatusBusy,
    scanInstalledUpdates, updateInstalledDependency, updateAllAvailable,
  }
}
