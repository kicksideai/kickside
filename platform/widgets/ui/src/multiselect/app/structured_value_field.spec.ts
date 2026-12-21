// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import SchemaForm from './SchemaForm.vue'
import StructuredValueField from './StructuredValueField.vue'

function mountInForm(kind: 'object' | 'array', value: unknown) {
  Object.assign(globalThis, {
    __props__: { schema: { properties: { data: { type: kind } } }, config: { data: value } },
  })
  return mount(SchemaForm)
}

describe('StructuredValueField', () => {
  it('renders an existing object as readable formatted JSON', () => {
    const wrapper = mount(StructuredValueField, {
      props: { kind: 'object', value: { type: 'object', required: ['answer'] } },
    })
    const text = (wrapper.get('textarea').element as HTMLTextAreaElement).value
    expect(text).toContain('\n  "type": "object"')
    expect(text).not.toContain('[object Object]')
  })

  it('emits a structured object after a valid edit', async () => {
    const wrapper = mount(StructuredValueField, { props: { kind: 'object', value: {} } })
    await wrapper.get('textarea').setValue('{"type":"object","properties":{"note":{"type":"string"}}}')
    const changes = wrapper.emitted('change') ?? []
    expect(changes[changes.length - 1]?.[0]).toEqual({
      type: 'object', properties: { note: { type: 'string' } },
    })
    expect(wrapper.emitted('error')).toEqual([['']])
  })

  it('shows a directed error and does not corrupt the last valid value', async () => {
    const form = mountInForm('object', { kept: true })
    const wrapper = form.getComponent(StructuredValueField)
    const input = wrapper.get('textarea')
    await input.setValue('{"kept":false}')
    expect(wrapper.emitted('change')).toHaveLength(1)
    await input.setValue('{"kept":')
    const error = form.get('[role="alert"]')
    expect(error.text()).toBe('That isn’t valid JSON. Check commas, quotes, and brackets.')
    expect(input.attributes('aria-describedby')).toBe(error.attributes('id'))
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect(wrapper.emitted('change')?.[0]?.[0]).toEqual({ kept: false })
  })

  it('rejects the wrong structured kind and remains compact-width safe', async () => {
    const form = mountInForm('array', [])
    const wrapper = form.getComponent(StructuredValueField)
    const input = wrapper.get('textarea')
    expect(input.classes()).toContain('sf-structured')
    await input.setValue('{"not":"an array"}')
    const error = form.get('[role="alert"]')
    expect(error.text()).toBe('Enter a JSON array.')
    expect(input.attributes('aria-describedby')).toBe(error.attributes('id'))
    expect(wrapper.emitted('change')).toBeUndefined()
  })
})
