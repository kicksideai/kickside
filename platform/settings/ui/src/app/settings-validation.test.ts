// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { api, host } from '@wippy-fe/proxy'
import SettingsForm from './SettingsForm.vue'

vi.mock('@wippy-fe/proxy', () => ({
  api: { get: vi.fn(), put: vi.fn() }, host: { confirm: vi.fn() },
  loadByTagName: vi.fn(async () => {}),
}))
vi.mock('@iconify/vue', () => ({ Icon: { template: '<span />' } }))

let wrapper: VueWrapper
let setting: Record<string, any>

beforeEach(() => {
  vi.clearAllMocks()
  setting = { namespace: 'test.preferences', key: 'allowed_origins', title: 'Allowed origins',
    description: 'Origins that may embed the app.', value_type: 'json', value: ['https://a.example'],
    default: [], is_default: false,
    schema: { type: 'array', items: { type: 'string', minLength: 3 } } }
  vi.mocked(api.get).mockImplementation(async () => ({ data: { success: true, settings: [{ ...setting }] } }))
  vi.mocked(api.put).mockResolvedValue({ data: { success: true } })
  vi.mocked(host.confirm).mockResolvedValue(true)
})
afterEach(() => wrapper?.unmount())

async function render() {
  wrapper = mount(SettingsForm, {
    props: { namespace: 'test.preferences' },
    global: { plugins: [PrimeVuePlugin] }, attachTo: document.body,
  })
  await flushPromises()
}
const save = () => wrapper.findAll('button').find(b => b.attributes('aria-label') === 'Save Allowed origins')!
const alerts = () => wrapper.findAll('[role=alert]').map(a => a.text())

describe('array setting draft validation', () => {
  it('rejects a draft that is not an array and blocks the save', async () => {
    await render()
    await wrapper.get('textarea').setValue('{"origin": "https://b.example"}')
    expect(alerts()).toContain('Must be an array')
    expect(save().attributes('disabled')).toBeDefined()
    await save().trigger('click'); await flushPromises()
    expect(api.put).not.toHaveBeenCalled()
  })

  it('names the first item that violates the item schema', async () => {
    await render()
    await wrapper.get('textarea').setValue('["https://b.example", "x"]')
    expect(alerts()).toContain('[1]: Must be at least 3 characters')
    expect(save().attributes('disabled')).toBeDefined()
    await save().trigger('click'); await flushPromises()
    expect(api.put).not.toHaveBeenCalled()
  })

  it('reports a draft that is not valid JSON and blocks the save', async () => {
    await render()
    await wrapper.get('textarea').setValue('["https://b.example"')
    expect(alerts().length).toBe(1)
    expect(save().attributes('disabled')).toBeDefined()
    await save().trigger('click'); await flushPromises()
    expect(api.put).not.toHaveBeenCalled()
  })

  it('saves a valid array draft as an array value and clears the error', async () => {
    await render()
    await wrapper.get('textarea').setValue('["x"]')
    expect(alerts().length).toBe(1)
    await wrapper.get('textarea').setValue('["https://b.example", "https://c.example"]')
    expect(alerts()).toEqual([])
    await save().trigger('click'); await flushPromises()
    expect(api.put).toHaveBeenCalledExactlyOnceWith('/api/v1/settings', {
      namespace: 'test.preferences', key: 'allowed_origins', value: ['https://b.example', 'https://c.example'],
    })
  })
})

describe('stored value that no longer matches its schema', () => {
  it('shows the server-reported error on the setting row', async () => {
    setting.value = 'not-an-array'
    setting.error = 'stored value does not match the schema: Must be an array'
    await render()
    expect(alerts()).toContain('stored value does not match the schema: Must be an array')
    expect(wrapper.get('[role=alert]').classes()).toContain('ks-field-err')
    expect(wrapper.get('textarea').attributes('aria-invalid')).toBe('true')
  })

  it('shows no error row for a stored value that matches', async () => {
    await render()
    expect(alerts()).toEqual([])
    expect(wrapper.get('textarea').attributes('aria-invalid')).toBeUndefined()
  })
})
