// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import { KeeperHubError, type InstallRunStatus } from '../keeper-hub.ts'
import { INSTALL_RUN_CHANGED, useInstallRun } from './useInstallRun.ts'

const navigate = vi.hoisted(() => vi.fn())
vi.mock('@wippy-fe/proxy', () => ({ api: {}, host: { navigate } }))

enableAutoUnmount(afterEach)
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })

const running = (modules: InstallRunStatus['modules'], active = true): InstallRunStatus =>
  ({ success: true, id: 'run-1', status: 'running', active, modules })
const settled = (status: 'completed' | 'failed', modules: InstallRunStatus['modules']): InstallRunStatus =>
  ({ success: true, id: 'run-1', status, active: false, modules })

function fixture(answers: InstallRunStatus[]) {
  const hub = {
    installRunStatus: vi.fn(async () => answers.length > 1 ? answers.shift()! : answers[0]),
    startInstallRun: vi.fn(async () => ({ success: true, id: 'run-1' })),
  }
  const installed = ref(new Set<string>())
  let controls!: ReturnType<typeof useInstallRun>
  mount({ setup() {
    controls = useInstallRun(hub, installed, (cause, fallback) => cause instanceof Error ? cause.message : fallback)
    return () => null
  } })
  return { hub, installed, controls: () => controls }
}

describe('module install run on the page', () => {
  it('reads back a run that kept going after the page was left, and follows it to the end', async () => {
    const events: string[] = []
    const listen = (name: string) => window.addEventListener(name, () => events.push(name))
    ;[INSTALL_RUN_CHANGED, 'kickside:modules-changed', 'kickside:nav-changed'].forEach(listen)
    const { hub, controls } = fixture([
      running([{ component: 'acme/one', status: 'installing' }, { component: 'acme/two', status: 'pending' }]),
      settled('failed', [{ component: 'acme/one', status: 'installed' },
        { component: 'acme/two', status: 'failed', code: 'MIGRATIONS_FAILED', detail: 'migration raised: boom' }]),
    ])
    await controls().refresh()
    expect(controls().running.value).toBe(true)
    expect(controls().completed.value).toBe(0)
    expect(events).toEqual([])
    await vi.advanceTimersByTimeAsync(2000)
    await flushPromises()
    expect(hub.installRunStatus).toHaveBeenCalledTimes(2)
    expect(controls().running.value).toBe(false)
    expect(controls().failed.value).toEqual([
      { component: 'acme/two', status: 'failed', code: 'MIGRATIONS_FAILED', detail: 'migration raised: boom', needsSettings: false }])
    await vi.advanceTimersByTimeAsync(10_000)
    expect(hub.installRunStatus).toHaveBeenCalledTimes(2)
    expect(events.filter(name => name === INSTALL_RUN_CHANGED)).toHaveLength(1)
    expect(events.filter(name => name === 'kickside:modules-changed')).toHaveLength(1)
    expect(events.filter(name => name === 'kickside:nav-changed')).toHaveLength(1)
  })

  it('retries only the failed modules and lets the server keep their settings', async () => {
    const { hub, controls } = fixture([settled('failed', [
      { component: 'acme/one', status: 'installed' },
      { component: 'acme/two', status: 'failed', code: 'INSTALL_PLAN_FAILED' },
      { component: 'acme/three', status: 'failed', code: 'REQUIREMENTS_MISSING', missing: ['acme.three:token'] },
    ])])
    await controls().refresh()
    expect(controls().failed.value.map(row => row.needsSettings)).toEqual([false, true])
    await controls().retry()
    expect(hub.startInstallRun).toHaveBeenCalledWith([{ component: 'acme/two' }, { component: 'acme/three' }])
  })

  it('shows a failed module installed elsewhere as installed and leaves it out of a retry', async () => {
    const { hub, installed, controls } = fixture([settled('failed', [
      { component: 'acme/three', status: 'failed', code: 'REQUIREMENTS_MISSING', missing: ['acme.three:token'] },
    ])])
    await controls().refresh()
    installed.value = new Set(['acme/three'])
    expect(controls().rows.value[0].status).toBe('installed')
    expect(controls().failed.value).toEqual([])
    await controls().retry()
    expect(hub.startInstallRun).not.toHaveBeenCalled()
  })

  it('offers to resume a run whose worker stopped, by asking for its open modules again', async () => {
    const { hub, controls } = fixture([running([
      { component: 'acme/one', status: 'installed' }, { component: 'acme/two', status: 'installing' },
      { component: 'acme/three', status: 'pending' }], false)])
    await controls().refresh()
    expect(controls().interrupted.value).toBe(true)
    expect(controls().running.value).toBe(false)
    await vi.advanceTimersByTimeAsync(10_000)
    expect(hub.installRunStatus).toHaveBeenCalledTimes(1)
    hub.startInstallRun.mockRejectedValueOnce(new KeeperHubError('INSTALL_RUN_ACTIVE', 'Modules are still installing.', 409))
    await controls().resume()
    expect(hub.startInstallRun).toHaveBeenCalledWith([{ component: 'acme/two' }, { component: 'acme/three' }])
  })

  it('keeps the reason in view when the server refuses to start', async () => {
    const { hub, controls } = fixture([{ success: true, status: 'none' }])
    hub.startInstallRun.mockRejectedValueOnce(new KeeperHubError('INSTALL_RUN_ACTIVE', 'The modules chosen at signup are still installing.', 409))
    await controls().start([{ component: 'acme/one' }])
    expect(controls().error.value).toBe('The modules chosen at signup are still installing.')
  })

  it('opens System, Modules for a module that needs settings', async () => {
    const { controls } = fixture([{ success: true, status: 'none' }])
    controls().openModules()
    expect(navigate).toHaveBeenCalledWith('/system/modules')
  })
})
