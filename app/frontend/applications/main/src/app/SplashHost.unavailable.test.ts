// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, expect, it, vi } from 'vitest'

vi.mock('../composables/useWippy', () => ({ useWippy: () => ({ loadByTagName: vi.fn().mockResolvedValue(undefined) }) }))
vi.mock('../composables/useSurfaces', () => ({ isComponentTag: () => true }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

const { default: SplashHost } = await import('./SplashHost.vue')

const splash = {
  id: 'first_agent', presentation: 'dialog' as const, title: 'Your first agent',
  steps: [{ id: 'create', component_tag: 'test-splash-step' }],
}

async function openDialog() {
  const wrapper = mount(SplashHost, { props: { splash }, attachTo: document.body })
  await flushPromises()
  return { wrapper, step: wrapper.get('test-splash-step').element }
}

beforeEach(() => {
  HTMLDialogElement.prototype.showModal ??= vi.fn()
})

it('withdraws a dialog whose step reports that the person cannot use it, however it is closed', async () => {
  for (const close of ['step', 'button', 'escape']) {
    const { wrapper, step } = await openDialog()
    step.dispatchEvent(new CustomEvent('unavailable'))
    if (close === 'step') step.dispatchEvent(new CustomEvent('done', { detail: { status: 'skipped' } }))
    if (close === 'button') await wrapper.get('.sp-close').trigger('click')
    if (close === 'escape') await wrapper.get('dialog').trigger('cancel')
    expect(wrapper.emitted('withdraw'), close).toHaveLength(1)
    expect(wrapper.emitted('dismiss'), close).toBeUndefined()
    expect(wrapper.emitted('done'), close).toBeUndefined()
    wrapper.unmount()
  }
})

it('dismisses a usable dialog', async () => {
  const { wrapper, step } = await openDialog()
  await wrapper.get('.sp-close').trigger('click')
  expect(wrapper.emitted('dismiss')).toHaveLength(1)
  step.dispatchEvent(new CustomEvent('done', { detail: { status: 'skipped' } }))
  expect(wrapper.emitted('done')).toHaveLength(1)
  expect(wrapper.emitted('withdraw')).toBeUndefined()
  wrapper.unmount()
})
