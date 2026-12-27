// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'

const propsRef = ref<{ componentInstanceId?: string; 'component-instance-id'?: string }>({})
const emit = vi.fn()
const loadByTagName = vi.fn(async () => {})

vi.mock('@wippy-fe/webcomponent-vue', () => ({ useProps: () => propsRef, useEvents: () => emit }))
vi.mock('@wippy-fe/proxy', () => ({ loadByTagName }))
vi.mock('@iconify/vue', () => ({ Icon: { name: 'Icon', props: ['icon'], template: '<i />' } }))

const ComponentWorkflows = (await import('./ComponentWorkflows.vue')).default

describe('ComponentWorkflows prop reactivity', () => {
  it('clears stale error and remounts kickside-automation-manager when component-instance-id arrives late or changes', async () => {
    propsRef.value = {}
    const wrapper = mount(ComponentWorkflows)
    await flushPromises()
    expect(wrapper.text()).toContain('Component is required.')
    expect(wrapper.element.querySelector('kickside-automation-manager')).toBeNull()

    propsRef.value = { componentInstanceId: 'comp-1' }
    await flushPromises()
    expect(wrapper.text()).not.toContain('Component is required.')
    let mgr = wrapper.element.querySelector('kickside-automation-manager')
    expect(mgr).not.toBeNull()
    expect(mgr?.getAttribute('component-id')).toBe('comp-1')
    expect(mgr?.getAttribute('mode')).toBe('component')

    propsRef.value = { componentInstanceId: 'comp-2' }
    await flushPromises()
    mgr = wrapper.element.querySelector('kickside-automation-manager')
    expect(mgr?.getAttribute('component-id')).toBe('comp-2')
    wrapper.unmount()
  })
})
