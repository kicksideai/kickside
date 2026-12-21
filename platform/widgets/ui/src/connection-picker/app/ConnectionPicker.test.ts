// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import Select from 'primevue/select'
import { createApp, h, nextTick, ref } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import ConnectionPicker from './ConnectionPicker.vue'
import type { ComponentProps } from '../types'

const componentProps = ref<ComponentProps>({})
const emit = vi.fn()

vi.mock('@iconify/vue', () => ({ Icon: () => null }))
vi.mock('../constants.ts', () => ({ useComponentProps: () => componentProps, useComponentEvents: () => emit }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))

interface Deferred {
  answer: (items: Record<string, unknown>[]) => void
  fail: (error: unknown) => void
}

const frame = () => new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
const settle = async () => {
  await new Promise(resolve => setTimeout(resolve, 0))
  await frame()
  await frame()
  for (let turn = 0; turn < 20; turn++) {
    await nextTick()
    await Promise.resolve()
  }
}

let close = () => {}
afterEach(() => {
  close()
  close = () => {}
  vi.clearAllMocks()
  componentProps.value = {}
})

function mountPicker(props: ComponentProps) {
  const reads: Deferred[] = []
  vi.mocked(api.get).mockImplementation(
    () =>
      new Promise((resolve, reject) => {
        reads.push({
          answer: items => resolve({ data: { items } } as never),
          fail: error => reject(error),
        })
      }) as never,
  )
  componentProps.value = { ...props }
  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp({ render: () => h(ConnectionPicker) }).use(PrimeVue)
  app.mount(root)
  close = () => {
    app.unmount()
    root.remove()
  }
  return {
    reads,
    click: () => root.querySelector<HTMLElement>('[role=combobox]')!.click(),
    triggerText: () => root.querySelector('.p-select')?.textContent?.trim() ?? '',
    overlay: () => document.querySelector<HTMLElement>('.p-select-overlay'),
    overlayText: () => document.querySelector('.p-select-overlay')?.textContent ?? '',
  }
}

describe('ConnectionPicker', () => {
  it('opens at the first click and closes at the second while hydrating a chosen connection, then shows rows as they arrive', async () => {
    const picker = mountPicker({
      value: JSON.stringify({ connection_id: 'conn-1' }),
      replyOnly: 'false',
      placeholder: 'Select a connection…',
    })
    await settle()
    expect(picker.reads).toHaveLength(1)
    expect(picker.triggerText()).not.toContain('Select a connection…')

    picker.click()
    await settle()
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading connections…')
    expect(picker.overlayText()).not.toContain('No connections.')
    expect(picker.triggerText()).not.toContain('Select a connection…')

    picker.click()
    await settle()
    expect(picker.overlay()).toBeNull()

    picker.click()
    await settle()
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading connections…')

    picker.reads[0]!.answer([
      { id: 'conn-1', label: 'Primary HubSpot', provider: 'hubspot', reply_provider: false },
      { id: 'conn-2', label: 'Backup HubSpot', provider: 'hubspot', reply_provider: false },
    ])
    await settle()
    expect(picker.overlayText()).toContain('Primary HubSpot')
    expect(picker.overlayText()).toContain('Backup HubSpot')
    expect(picker.overlayText()).not.toContain('Loading connections…')
    expect(picker.triggerText()).toContain('Primary HubSpot')
  })

  it('closes at the second click while loading on first open with no selection', async () => {
    const picker = mountPicker({ replyOnly: 'false' })
    await settle()

    picker.click()
    await settle()
    expect(picker.reads).toHaveLength(1)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading connections…')
    expect(picker.overlayText()).not.toContain('No connections.')

    picker.click()
    await settle()
    expect(picker.overlay()).toBeNull()
  })

  it('shows the failure reason and retries when loading fails while keeping the chosen value', async () => {
    const picker = mountPicker({
      value: JSON.stringify({ connection_id: 'conn-1' }),
      replyOnly: 'false',
      placeholder: 'Select a connection…',
    })
    await settle()

    picker.click()
    await settle()
    expect(picker.overlay()).not.toBeNull()

    picker.reads[0]!.fail(new Error('Directory unavailable'))
    await settle()
    expect(picker.overlayText()).toContain('Directory unavailable')
    expect(picker.overlayText()).not.toContain('Loading connections…')
    expect(picker.overlayText()).not.toContain('No connections.')
    expect(picker.triggerText()).not.toContain('Select a connection…')
    expect(picker.triggerText()).not.toContain('Resolving…')
    expect(picker.triggerText()).toContain('conn-1')

    const retry = [...document.querySelectorAll<HTMLElement>('.p-select-overlay button')].find(
      node => node.textContent?.trim() === 'Retry',
    )
    expect(retry).toBeDefined()
    retry!.click()
    await settle()
    expect(picker.reads).toHaveLength(2)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading connections…')

    picker.reads[1]!.answer([{ id: 'conn-1', label: 'Primary HubSpot', provider: 'hubspot', reply_provider: false }])
    await settle()
    expect(picker.overlayText()).toContain('Primary HubSpot')
    expect(picker.triggerText()).toContain('Primary HubSpot')
  })

  it('uses the loading message for filtering before the first load starts and restores default filter copy once loaded', async () => {
    const reads: Deferred[] = []
    vi.mocked(api.get).mockImplementation(
      () =>
        new Promise((resolve, reject) => {
          reads.push({
            answer: items => resolve({ data: { items } } as never),
            fail: error => reject(error),
          })
        }) as never,
    )
    componentProps.value = { replyOnly: 'false' }
    const wrapper = mount(ConnectionPicker, { global: { plugins: [PrimeVue] } })
    close = () => wrapper.unmount()
    await settle()

    const select = wrapper.findComponent(Select)
    expect(reads).toHaveLength(0)
    expect(select.props('emptyMessage')).toBe('Loading connections…')
    expect(select.props('emptyFilterMessage')).toBe('Loading connections…')

    await wrapper.find('[role=combobox]').trigger('click')
    await settle()
    expect(reads).toHaveLength(1)
    expect(select.props('emptyFilterMessage')).toBe('Loading connections…')

    reads[0]!.fail(new Error('Directory unavailable'))
    await settle()
    expect(select.props('emptyFilterMessage')).toBe('Directory unavailable')

    reads.length = 0
    await wrapper.find('[role=combobox]').trigger('click')
    await settle()
    await wrapper.find('[role=combobox]').trigger('click')
    await settle()
    expect(reads).toHaveLength(1)
    expect(select.props('emptyFilterMessage')).toBe('Loading connections…')
    reads[0]!.answer([{ id: 'conn-1', label: 'Primary HubSpot', provider: 'hubspot', reply_provider: false }])
    await settle()
    expect(select.props('emptyFilterMessage')).toBeNull()
  })

  it('shows no connections only after an empty response', async () => {
    const picker = mountPicker({ replyOnly: 'false' })
    await settle()

    picker.click()
    await settle()
    expect(picker.overlayText()).toContain('Loading connections…')
    expect(picker.overlayText()).not.toContain('No connections.')

    picker.reads[0]!.answer([])
    await settle()
    expect(picker.overlayText()).toContain('No connections.')
    expect(picker.overlayText()).not.toContain('Loading connections…')
  })
})
