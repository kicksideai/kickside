// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import SplashHost from './SplashHost.vue'

vi.mock('@wippy-fe/proxy', () => ({ on: vi.fn() }))
vi.mock('../composables/useWippy', () => ({
  useWippy: () => ({ loadByTagName: vi.fn().mockResolvedValue(undefined) }),
}))

class SetupComponent extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: 'open' })
    root.innerHTML = '<h2>Set up a model</h2><button id="main">Set up a model</button>'
  }
}
customElements.define('test-setup-step', SetupComponent)

const wrappers: ReturnType<typeof mount>[] = []
afterEach(() => wrappers.splice(0).forEach(wrapper => wrapper.unmount()))

function deepActive(): Element | null {
  let active = document.activeElement
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
  return active
}

it('opens a dialog step with the focus on its main action, never on the close button', async () => {
  const wrapper = mount(SplashHost, {
    props: { splash: { id: 's', presentation: 'dialog', title: 'Setup', steps: [{ id: 'a', title: 'Welcome' }] } },
    attachTo: document.body,
  })
  wrappers.push(wrapper)
  await flushPromises()
  const active = deepActive() as HTMLElement
  expect(active.classList.contains('sp-close')).toBe(false)
  expect(active.textContent?.trim()).toBe('Done')
})

it('opens a component step with the focus on the component control, never on the close button', async () => {
  const wrapper = mount(SplashHost, {
    props: { splash: { id: 's', presentation: 'dialog', title: 'Setup', steps: [{ id: 'a', component_tag: 'test-setup-step' }] } },
    attachTo: document.body,
  })
  wrappers.push(wrapper)
  await flushPromises()
  const active = deepActive() as HTMLElement
  expect(active.classList.contains('sp-close')).toBe(false)
  expect(active.id).toBe('main')
})
