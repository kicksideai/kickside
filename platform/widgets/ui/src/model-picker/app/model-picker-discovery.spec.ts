// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import ModelPicker from './ModelPicker.vue'

let propsRef: any

describe('model picker discovery lifecycle', () => {
  beforeEach(() => {
    propsRef = (globalThis as any).__props_ref__
    expect(propsRef).toBeDefined()
    propsRef.value = { value: '', capability: 'generate' }
    vi.mocked(api.get).mockReset()
  })

  it('uses the initial catalog on first open and refreshes without blanking options on later opens', async () => {
    let listCall = 0
    type Catalog = { data: { success: boolean; models: { name: string; title: string }[] } }
    let finishRefresh!: (catalog: Catalog) => void
    const refreshed = new Promise<Catalog>(resolve => { finishRefresh = resolve })
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url.includes('/classes')) return { data: { success: true, classes: [] } }
      listCall += 1
      if (listCall > 1) return refreshed
      return { data: { success: true, models: [{ name: 'initial', title: 'Initial model' }] } }
    })

    const wrapper = mount(ModelPicker)
    await flushPromises()
    const select = wrapper.findComponent({ name: 'Select' })
    const initialOptions = select.props('options')
    expect(initialOptions).toEqual([
      expect.objectContaining({ group: 'Models', items: [expect.objectContaining({ value: 'initial' })] }),
    ])

    select.vm.$emit('before-show')
    await flushPromises()
    expect(listCall).toBe(1)
    expect(select.props('options')).toEqual(initialOptions)

    select.vm.$emit('before-show')
    await flushPromises()
    expect(listCall).toBe(2)
    expect(select.props('options')).toEqual(initialOptions)
    finishRefresh({ data: { success: true, models: [{ name: 'installed', title: 'Installed later' }] } })
    await flushPromises()
    expect(select.props('options')).toEqual([
      expect.objectContaining({ group: 'Models', items: [expect.objectContaining({ value: 'installed' })] }),
    ])
    expect(listCall).toBe(2)
    wrapper.unmount()
  })

  it('clears incompatible data and reloads when capability changes', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url.includes('/classes')) {
        return { data: { success: true, classes: [{ name: 'fast', capability: 'generate', models: [] }] } }
      }
      if (url.includes('capability=embed')) {
        return { data: { success: true, models: [{ name: 'embed-1', title: 'Embed One' }] } }
      }
      return { data: { success: true, models: [{ name: 'chat-1', title: 'Chat One' }] } }
    })

    const wrapper = mount(ModelPicker)
    await flushPromises()
    const select = wrapper.findComponent({ name: 'Select' })
    expect(select.props('options')).toEqual([
      expect.objectContaining({ group: 'Classes', items: [expect.objectContaining({ value: 'class:fast' })] }),
      expect.objectContaining({ group: 'Models', items: [expect.objectContaining({ value: 'chat-1' })] }),
    ])

    propsRef.value = { value: '', capability: 'embed' }
    await flushPromises()

    expect(select.props('options')).toEqual([
      expect.objectContaining({ group: 'Models', items: [expect.objectContaining({ value: 'embed-1' })] }),
    ])
    expect(api.get).toHaveBeenCalledWith('/api/v1/models/list?capability=embed')
    wrapper.unmount()
  })

  it('lists classes only in classes mode, keeping name labels resolvable', async () => {
    propsRef.value = { value: 'chat-1', capability: 'generate', mode: 'classes' }
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url.includes('/classes')) {
        return { data: { success: true, classes: [{ name: 'fast', capability: 'generate', models: [{ name: 'chat-1', title: 'Chat One' }] }] } }
      }
      return { data: { success: true, models: [{ name: 'chat-1', title: 'Chat One' }] } }
    })

    const wrapper = mount(ModelPicker)
    await flushPromises()
    const select = wrapper.findComponent({ name: 'Select' })
    expect(select.props('options')).toEqual([
      expect.objectContaining({ group: 'Classes', items: [expect.objectContaining({ value: 'class:fast' })] }),
    ])
    // A legacy stored model name still renders its human title while the panel
    // only offers portable class refs to pick.
    expect(wrapper.text()).toContain('Chat One')
    wrapper.unmount()
  })
})
