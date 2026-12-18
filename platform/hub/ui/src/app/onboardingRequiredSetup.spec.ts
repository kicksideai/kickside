// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { config, enableAutoUnmount, mount } from '@vue/test-utils'
import { onMounted, ref, watch } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { useOnboardingInstallQueue } from './useOnboardingInstallQueue.ts'
import type { keeperHub } from '../keeper-hub.ts'

// @wippy-fe/proxy throws outside the Wippy host; the specs drive the data path through the api spies.
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(() => Promise.resolve({ data: { success: true }, status: 200 })), post: vi.fn(() => Promise.resolve({ data: { success: true }, status: 200 })), delete: vi.fn(() => Promise.resolve({ data: { success: true }, status: 200 })) },
  host: { toast: vi.fn(), confirm: vi.fn(() => Promise.resolve(true)) },
  on: vi.fn(() => () => {}),
  loadByTagName: vi.fn(() => Promise.resolve()),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span aria-hidden="true" />' } }))
;(globalThis as any).__hostVisibility__ = ref(false)
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useHostVisibilityRefresh(callback: () => unknown) {
    const visible = (globalThis as any).__hostVisibility__
    onMounted(() => callback())
    watch(visible, (next: boolean, previous: boolean) => { if (previous === false && next === true) callback() })
    return visible
  },
}))

// The components install PrimeVue through the host bridge; mount() bypasses it.
config.global.plugins.push(PrimeVuePlugin)
config.global.stubs = { ...config.global.stubs, teleport: true }
enableAutoUnmount(afterEach)
beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers() })
function fixture() {
  const installed = ref(new Set<string>())
  const hub = {
    securityProjectionStatus: vi.fn(async () => ({ current: true })),
    planInstall: vi.fn(async () => ({ success: true, applicable: true, install_payload: { component: 'acme/tools', migration_policy: 'up' }, requirements: [
      { name: 'required_setup', default: 'registry:v1:acme.tools:setup' },
    ] })),
    install: vi.fn(async () => { installed.value.add('acme/tools'); return { success: true } }),
    requiredSetupStatus: vi.fn(async () => ({ success: true, descriptor: 'acme.tools:setup', contract: 'setup:v1', ready: false, status: 'missing' })),
    applyRequiredSetup: vi.fn(async () => ({ success: true, descriptor: 'acme.tools:setup', contract: 'setup:v1', ready: true, status: 'ready' })),
  }
  const error = ref('')
  let controls!: ReturnType<typeof useOnboardingInstallQueue>
  const w = mount({ setup() {
    controls = useOnboardingInstallQueue({
      hub: hub as unknown as ReturnType<typeof keeperHub>, installed,
      installedCount: ref(0), error,
      selectableCandidates: () => installed.value.has('acme/tools') ? [] : [{ full_name: 'acme/tools' }],
      candidateKey: () => 'acme/tools', candidateById: () => ({ full_name: 'acme/tools' }),
      queuedLabel: () => 'Tools', profileParameters: () => undefined,
      loadInstalled: async () => {}, apiMessage: cause => String(cause),
    })
    return () => null
  } })
  controls.addQueued(['acme/tools'])
  return { controls, hub, error, w }
}

describe('onboarding required setup completion', () => {
  it('retains a failed setup for retry after the package installs', async () => {
    const { controls, hub, w } = fixture()
    hub.applyRequiredSetup.mockRejectedValueOnce(new Error('Setup fails'))
    await controls.startQueue()
    expect(controls.queueLedger.value[0].status).toBe('failed')
    expect(controls.queueCompleted.value).toBe(0)
    expect(controls.queue.value).toEqual(['acme/tools'])
    hub.requiredSetupStatus.mockResolvedValueOnce({ success: true, descriptor: 'acme.tools:setup', contract: 'setup:v1', ready: false, status: 'missing' })
      .mockResolvedValueOnce({ success: true, descriptor: 'acme.tools:setup', contract: 'setup:v1', ready: true, status: 'ready' })
    await controls.startQueue()
    expect(controls.queueLedger.value[0].status).toBe('installed')
    expect(controls.queueCompleted.value).toBe(1)
    expect(hub.install).toHaveBeenCalledTimes(1)
    w.unmount()
  })
})
