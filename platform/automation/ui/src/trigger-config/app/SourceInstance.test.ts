// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import SourceInstance from './SourceInstance.vue'
import { groupSources } from '../spec'

vi.mock('@wippy-fe/proxy', () => ({ loadByTagName: vi.fn() }))

customElements.define('wc-schema-form', class extends HTMLElement {})
customElements.define('wc-fixture-connection', class extends HTMLElement {})

const editors = {
  resource: { type: 'string', picker: 'wc-fixture-resource', role: 'editor' },
  category: { type: 'string', picker: 'wc-fixture-category', role: 'editor' },
}

function source(legacySelector: boolean) {
  return groupSources([{
    id: 'fixture:source', surface: 'collection', provider: 'fixture',
    config_schema: legacySelector
      ? {
          connection_id: { picker: 'wc-fixture-connection', title: 'Fixture connection', label: 'Connection' },
          ...editors,
          note: { type: 'string' },
        }
      : editors,
  }])[0]!
}

describe('source config field editors', () => {
  it('mounts the option form for a port with editors and no instance selector', async () => {
    const wrapper = mount(SourceInstance, { props: { source: source(false), config: {} } })
    await flushPromises()
    expect(JSON.parse(wrapper.get('wc-schema-form').attributes('schema')!).properties).toEqual(editors)
    expect(wrapper.find('wc-fixture-connection').exists()).toBe(false)
    wrapper.unmount()
  })

  it('passes the whole config to editors and locks the legacy selector during reconfigure', async () => {
    const config = { connection_id: 'saved-connection', resource: 'saved-resource', note: 'kept' }
    const onChange = vi.fn()
    const wrapper = mount(SourceInstance, {
      props: { source: source(true), config, locked: true, onChange },
      attachTo: document.body,
    })
    await flushPromises()
    const selector = wrapper.get('wc-fixture-connection').element
    const form = wrapper.get('wc-schema-form')
    expect(wrapper.text()).toContain('Fixture connection')
    expect(selector.getAttribute('label')).toBe('Connection')
    expect(selector.closest('[inert]')).not.toBeNull()
    expect(form.attributes('lock-standard-fields')).toBe('true')
    expect(JSON.parse(form.attributes('config')!)).toEqual(config)
    expect(JSON.parse(form.attributes('schema')!).properties).toEqual({ ...editors, note: { type: 'string' } })

    selector.dispatchEvent(new CustomEvent('change', { detail: { connection_id: 'blocked' } }))
    const edited = { ...config, resource: 'new-resource' }
    form.element.dispatchEvent(new CustomEvent('config-changed', { detail: edited, bubbles: true, composed: true }))
    expect(onChange).toHaveBeenCalledExactlyOnceWith(edited)
    wrapper.unmount()
  })
})
