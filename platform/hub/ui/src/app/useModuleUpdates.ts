import { computed, getCurrentInstance, onUnmounted, ref, type Ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import { keeperHub, KeeperHubError, type HubInstallPlan } from '../keeper-hub.ts'
import { errorMessage, resolvedDependencyVersion } from '../lib.ts'
import type { InstalledRow, UpdateInfo, UpdateStatus } from './modules-page.types.ts'
import {
  APP_COMPONENT, KEEPER_COMPONENT, activateKeeperForAppUpdate, legacyKeeperForAppUpdate,
} from './app-update-prerequisite.ts'
import { installPlanned, planBlocker } from './installPlan.ts'

export const SCAN_CONCURRENCY = 6
export const CONFLICT_MESSAGE = 'Another module update is already running on this workspace. Wait a moment and refresh before retrying.'

const PROGRESS_LABELS: Record<string, string> = {
  'hub.install.started': 'Applying changeset…',
  'hub.install.finished': 'Finalizing changeset…',
  'hub.migrations.started': 'Running migrations…',
  'hub.migrations.finished': 'Migrations applied',
}

function eventName(msg: unknown): string {
  if (!msg || typeof msg !== 'object') return ''
  const roots = [msg, (msg as Record<string, unknown>).data, (msg as Record<string, unknown>).payload, (msg as Record<string, unknown>).detail]
  for (const r of roots) {
    if (r && typeof r === 'object' && typeof (r as Record<string, unknown>).event === 'string') {
      return String((r as Record<string, unknown>).event)
    }
  }
  return ''
}

function isOperationInProgressError(e: unknown): boolean {
  const msg = errorMessage(e, '')
  return /operation already in progress/i.test(msg)
}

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
  const updateElapsedSec = ref(0)
  const updateAllRunning = ref(false)
  const updateAllError = ref<{ message: string; code?: string; kind?: 'warn' | 'err' } | null>(null)
  let updatingRoot = false
  let elapsedTimer: ReturnType<typeof setInterval> | null = null
  let unsubProgress: (() => void) | null = null

  function startProgress(initialStage: string) {
    stopProgress()
    updateStage.value = initialStage
    updateElapsedSec.value = 0
    const startedAt = Date.now()
    elapsedTimer = setInterval(() => {
      updateElapsedSec.value = Math.floor((Date.now() - startedAt) / 1000)
    }, 250)
    try {
      const off = on('keeper.hub', (msg: unknown) => {
        const label = PROGRESS_LABELS[eventName(msg)]
        if (label) updateStage.value = label
      })
      unsubProgress = typeof off === 'function' ? off : null
    } catch { unsubProgress = null }
  }

  function stopProgress() {
    if (elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null }
    if (unsubProgress) { try { unsubProgress() } catch { /* ignore */ } unsubProgress = null }
    updateStage.value = ''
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
  if (!hub || updateScanLoading.value) return
  const targets = installed.value.filter(dep => installedCanUpdate(dep) && installedIsRoot(dep))
  updateScanLoading.value = true
  installedError.value = null
  updateAllError.value = null
  scanProgress.value = { done: 0, total: targets.length }
  startProgress(targets.length ? `Scanning 0 / ${targets.length}…` : 'Scanning updates…')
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
// the planner runs and records why it cannot proceed; the caller decides what
// a refusal means for the rest of its batch.
async function planRootUpdate(dep: InstalledRow, version: string): Promise<HubInstallPlan | null> {
  const component = dep.component
  setUpdateInfo(component, { status: 'planning', message: undefined })
  try {
    const plan = await hub!.planInstall({ id: dep.dependencyId, component, version, migration_policy: 'up' })
    const message = planBlocker(plan)
    if (message) {
      setUpdateInfo(component, { status: 'blocked', message })
      return null
    }
    return plan
  } catch (e: unknown) {
    if (isOperationInProgressError(e)) {
      setUpdateInfo(component, { status: 'available', message: undefined })
      updateAllError.value = { kind: 'warn', code: 'CONFLICT', message: CONFLICT_MESSAGE }
      return null
    }
    const message = errorMessage(e, 'update plan failed')
    setUpdateInfo(component, { status: 'failed', message })
    return null
  }
}

async function stageKeeper(legacy: NonNullable<Awaited<ReturnType<typeof legacyKeeperForAppUpdate>>>) {
  const offered = updateScan.value[KEEPER_COMPONENT]?.latestVersion
  setUpdateInfo(KEEPER_COMPONENT, { currentVersion: legacy.active, status: 'planning' })
  try {
    const version = await activateKeeperForAppUpdate(hub!, legacy, offered)
    setUpdateInfo(KEEPER_COMPONENT, { status: 'updated', currentVersion: version, latestVersion: version })
  } catch (e: unknown) {
    setUpdateInfo(KEEPER_COMPONENT, { status: 'failed', message: errorMessage(e, 'Keeper update failed') })
    throw e
  }
}

async function updateInstalledDependency(dep: InstalledRow): Promise<boolean> {
  if (!hub || !dep.component || updateAllRunning.value || updatingRoot) return false
  updatingRoot = true
  let keeperUpdated = false
  try {
    let info = updateInfoForDep(dep)
    if (!info) {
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

    const version = trackingConstraint(info.latestVersion)
    const legacy = dep.component === APP_COMPONENT ? await legacyKeeperForAppUpdate(hub) : null
    let planned = await planRootUpdate(dep, version)
    if (!planned) return false
    if (legacy) {
      await stageKeeper(legacy)
      keeperUpdated = true
      planned = await planRootUpdate(dep, version)
      if (!planned) {
        const message = updateInfoForDep(dep)?.message || 'KickSide update paused'
        setUpdateInfo(dep.component, { message: `Keeper was updated. ${message}` })
        return false
      }
    }

    setUpdateInfo(dep.component, { status: 'updating' })
    await installPlanned(hub, planned)
    setUpdateInfo(dep.component, {
      status: 'updated',
      currentVersion: info.latestVersion,
      latestVersion: info.latestVersion,
    })
    if (!keeperUpdated) notifyModulesChanged()
    return true
  } catch (e: unknown) {
    if (isOperationInProgressError(e)) {
      setUpdateInfo(dep.component, { status: 'available', message: undefined })
      updateAllError.value = { kind: 'warn', code: 'CONFLICT', message: CONFLICT_MESSAGE }
      return false
    }
    const message = errorMessage(e, 'update failed')
    setUpdateInfo(dep.component, { status: 'failed', message: keeperUpdated ? `Keeper was updated. ${message}` : message })
    return false
  } finally {
    try {
      if (keeperUpdated) {
        notifyModulesChanged()
        await refreshUpdateStatus()
      }
    } finally {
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

async function planAvailableUpdates(pending: InstalledRow[], keeperUpdated: boolean) {
  for (const dep of pending) setUpdateInfo(dep.component, { status: 'planning' })
  const plan = await hub!.planBatchInstall({
    dependencies: pending.map(dep => ({
      id: dep.dependencyId,
      component: dep.component,
      version: trackingConstraint(updateInfoForDep(dep)!.latestVersion),
    })),
    run_migrations: true,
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
      : keeperUpdated ? 'Update plan cannot be applied.' : 'Update plan cannot be applied. No modules were changed.'
    updateAllError.value = {
      message: keeperUpdated ? `Keeper was updated. ${message}` : message,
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
  if (updateAllRunning.value || updatingRoot || availableUpdates.value.length === 0) return
  updateAllRunning.value = true
  updateAllError.value = null
  let pending = [...availableUpdates.value]
  let keeperUpdated = false
  let batchUpdated = false
  let phase: 'plan' | 'install' = 'plan'
  startProgress(`Planning batch (${pending.length} module${pending.length === 1 ? '' : 's'})…`)
  try {
    const legacy = pending.some(dep => dep.component === APP_COMPONENT) ? await legacyKeeperForAppUpdate(hub!) : null
    let plan = await planAvailableUpdates(pending, false)
    if (!plan) return
    if (legacy) {
      phase = 'install'
      updateStage.value = 'Updating Keeper prerequisite…'
      await stageKeeper(legacy)
      keeperUpdated = true
      pending = pending.filter(dep => dep.component !== KEEPER_COMPONENT)
      phase = 'plan'
      updateStage.value = `Planning batch (${pending.length} module${pending.length === 1 ? '' : 's'})…`
      plan = await planAvailableUpdates(pending, true)
      if (!plan) return
    }
    const count = pending.length + (keeperUpdated ? 1 : 0)
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'updating' })
    phase = 'install'
    updateStage.value = 'Applying changeset…'
    await installPlanned(hub!, plan)
    batchUpdated = true
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'updated' })
    showToast('ok', `Updated ${count} module${count === 1 ? '' : 's'}`)
  } catch (e: unknown) {
    if (isOperationInProgressError(e)) {
      for (const dep of pending) setUpdateInfo(dep.component, { status: 'available', message: undefined })
      updateAllError.value = { kind: 'warn', code: 'CONFLICT', message: CONFLICT_MESSAGE }
      showToast('error', CONFLICT_MESSAGE)
      return
    }
    const error = errorMessage(e, 'update failed')
    const message = keeperUpdated ? `Keeper was updated. ${error}` : error
    for (const dep of pending) setUpdateInfo(dep.component, { status: 'failed', message })
    updateAllError.value = {
      kind: 'err',
      message: `Could not ${phase} updates. ${message}`,
      code: e instanceof KeeperHubError ? e.code : undefined,
    }
    showToast('error', message)
  } finally {
    try {
      updateStage.value = 'Refreshing module status…'
      if (keeperUpdated || batchUpdated) notifyModulesChanged()
      await refreshUpdateStatus()
    } finally {
      stopProgress()
      updateAllRunning.value = false
    }
  }
}


  return {
    updateScan, updateScanLoading, scanProgress, updateStage, updateElapsedSec, updateProgressLabel,
    updateAllRunning, updateAllError, availableUpdates,
    updateInfoForDep, updateStatusLabel, updateStatusIcon, updateStatusBusy,
    scanInstalledUpdates, updateInstalledDependency, updateAllAvailable,
  }
}
