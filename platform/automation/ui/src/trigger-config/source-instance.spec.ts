// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { primaryPicker } from '@widgets/app/ports'
import SourceInstance from './app/SourceInstance.vue'
import { groupSources } from './spec'
import { pickerMetaOf } from './source-instance'

vi.mock('@wippy-fe/proxy', () => ({
  loadByTagName: async (tag: string) => {
    if (!customElements.get(tag)) customElements.define(tag, class extends HTMLElement {})
  },
}))

describe('component picker source instance metadata', () => {
  it('uses the picker field thread class instead of the catalog category', () => {
    const primary = primaryPicker({ config_schema: {
      thread_id: { picker: 'wc-component-picker', class: 'kickside.knowledge.injection', title: 'Knowledge base' },
    } })

    expect(primary).not.toBeNull()
    expect(pickerMetaOf({ class: 'knowledge' }, primary)).toMatchObject({
      thread_class: 'kickside.knowledge.injection',
    })
  })
})

describe('scope options in a locked source editor', () => {
  it('renders only the declared field as editable', async () => {
    const source = groupSources([{
      id: 'fixture:records',
      surface: 'collection',
      config_schema: {
        account: { picker: 'wc-component-picker' },
        include_nested: { type: 'boolean' },
        path: { type: 'string' },
      },
      scope_narrowing: { fields: { include_nested: { narrows_when: false } } },
    }])[0]
    const wrapper = mount(SourceInstance, {
      props: { source, config: { include_nested: true }, locked: true, editScope: true },
    })
    await flushPromises()
    const form = wrapper.get('[data-test="tc-scope"] wc-schema-form')
    expect(JSON.parse(form.attributes('schema') ?? '{}')).toEqual({
      type: 'object', properties: { include_nested: { type: 'boolean' } },
    })
    expect(wrapper.findAll('[data-test="tc-instance"] .kx-tc-locked')).toHaveLength(2)
    await wrapper.setProps({ editScope: false })
    expect(wrapper.find('[data-test="tc-scope"]').exists()).toBe(false)
  })
})
