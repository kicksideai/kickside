// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { expect, it, vi } from 'vitest'

vi.mock('../composables/useWippy', () => ({ useWippy: () => ({ loadByTagName: vi.fn().mockResolvedValue(undefined) }) }))
vi.mock('../composables/useSurfaces', () => ({ isComponentTag: () => true }))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

const { default: SplashHost } = await import('./SplashHost.vue')
const steps = [{ id: 'create', component_tag: 'test-splash-step' }]

it('steps aside while KickSide does not answer and comes back with the same step', async () => {
  const showModal = vi.fn(), close = vi.fn()
  HTMLDialogElement.prototype.showModal = showModal
  HTMLDialogElement.prototype.close = close
  const wrapper = mount(SplashHost, { props: { splash: { id: 'first_agent', presentation: 'dialog', steps } }, attachTo: document.body })
  await flushPromises()
  const step = wrapper.get('test-splash-step').element
  expect(showModal).toHaveBeenCalledTimes(1)
  await wrapper.setProps({ aside: true })
  expect(close).toHaveBeenCalledTimes(1)
  await wrapper.setProps({ aside: false })
  expect(showModal).toHaveBeenCalledTimes(2)
  expect(wrapper.get('test-splash-step').element).toBe(step)
  expect(wrapper.emitted('dismiss')).toBeUndefined()
  wrapper.unmount()
})

it('hides a full-screen splash while KickSide does not answer', async () => {
  const wrapper = mount(SplashHost, { props: { splash: { id: 'intro', presentation: 'fullscreen', steps }, aside: true }, attachTo: document.body })
  await flushPromises()
  expect(wrapper.get('.sp-screen').isVisible()).toBe(false)
  await wrapper.setProps({ aside: false })
  expect(wrapper.get('.sp-screen').isVisible()).toBe(true)
  wrapper.unmount()
})
