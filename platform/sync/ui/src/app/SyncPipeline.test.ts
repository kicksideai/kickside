// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import SyncPipeline from './SyncPipeline.vue'
import { useSyncForm } from './useSyncForm'

vi.mock('@iconify/vue', () => ({ Icon: { render: () => null } }))
vi.mock('@wippy-fe/proxy', () => ({ api: {}, loadByTagName: vi.fn() }))

customElements.define('wc-schema-form', class extends HTMLElement {})
customElements.define('wc-fixture-sink', class extends HTMLElement {})

const editors = {
  location: { type: 'string', picker: 'wc-fixture-location', role: 'editor' },
  category: { type: 'string', picker: 'wc-fixture-category', role: 'editor' },
}
const sink = {
  id: 'fixture:sink', provider: 'fixture',
  config_schema: { connection_id: { picker: 'wc-fixture-sink' }, note: { type: 'string' }, ...editors },
}

function mountPipeline(managed: boolean, destinationLocked = false) {
  const form = useSyncForm({ managed })
  form.sinks.value = [sink]
  form.sinkId.value = sink.id
  form.sinkConfig.value = { connection_id: 'stored-connection', note: 'kept' }
  const wrapper = mount(SyncPipeline, {
    props: { form, destinationLocked },
    attachTo: document.body,
    global: { stubs: { Icon: true, PickerSelect: true, SyncCreateSource: true, SyncCreateTransform: true } },
  })
  return { form, wrapper }
}

describe('sync destination field editors', () => {
  it.each([false, true])('passes and saves editor values with manage mode %s', async managed => {
    const { form, wrapper } = mountPipeline(managed)
    await flushPromises()
    expect(wrapper.find('wc-fixture-sink').exists()).toBe(!managed)
    const schemaForm = wrapper.get('wc-schema-form')
    const properties = managed ? editors : { note: sink.config_schema.note, ...editors }
    expect(JSON.parse(schemaForm.attributes('schema')!).properties).toEqual(properties)
    expect(schemaForm.attributes('provider')).toBe('fixture')
    expect(JSON.parse(schemaForm.attributes('config')!)).toEqual(form.sinkConfig.value)

    schemaForm.element.dispatchEvent(new CustomEvent('config-changed', { detail: { location: 'selected-location' }, bubbles: true, composed: true }))
    expect(form.sinkConfig.value).toEqual({ connection_id: 'stored-connection', note: 'kept', location: 'selected-location' })
    wrapper.unmount()
  })

  it('keeps an owner-preset destination locked', async () => {
    const { wrapper } = mountPipeline(false, true)
    await flushPromises()
    expect(wrapper.find('wc-fixture-sink').exists()).toBe(false)
    expect(wrapper.find('wc-schema-form').exists()).toBe(false)
    wrapper.unmount()
  })

  it('does not bind a dead generation-policy attribute onto kickside-transform-assist', async () => {
    const { default: SyncCreateTransform } = await import('./SyncCreateTransform.vue')
    const wrapper = mount(SyncCreateTransform, {
      props: {
        canAssist: true,
        detected: null,
        transform: null,
        samples: '[]',
        sampleError: '',
        sourceSchema: '{}',
        sinkSchema: '{}',
        inputShape: 'record',
        hint: '',
        value: '',
      },
      global: { stubs: { Icon: true } },
    })
    const assist = wrapper.get('[data-test="pl-transform"]')
    expect(assist.attributes('generation-policy')).toBeUndefined()
    wrapper.unmount()
  })
})
