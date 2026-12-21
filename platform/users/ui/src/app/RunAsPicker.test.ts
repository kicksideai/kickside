// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import RunAsPicker from './RunAsPicker.vue'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@widgets/app/PickerSelect.vue', async () => {
  const { computed, defineComponent, h, ref } = await import('vue')
  return {
    default: defineComponent({
      name: 'PickerSelect',
      props: ['items', 'modelValue', 'placeholder', 'ariaLabel', 'disabled', 'remote', 'loading', 'error', 'more'],
      emits: ['update:modelValue', 'search', 'more'],
      setup(props, { emit }) {
        const open = ref(false)
        const query = ref('')
        const selected = computed(() => (props.items as Array<{ id: string; title: string }>).find(item => item.id === props.modelValue))
        return () => h('div', [
          h('button', {
            type: 'button',
            role: 'combobox',
            'aria-label': props.ariaLabel,
            disabled: props.disabled,
            onClick: () => {
              open.value = !open.value
              if (open.value && props.remote) emit('search', query.value)
            },
          }, selected.value ? selected.value.title : (props.placeholder || 'Select…')),
          open.value ? h('input', {
            type: 'search',
            value: query.value,
            onInput: (event: Event) => {
              query.value = (event.target as HTMLInputElement).value
              if (props.remote) emit('search', query.value)
            },
          }) : null,
          open.value ? h('ul', { role: 'listbox' },
            (props.items as Array<{ id: string; title: string; subtitle?: string }>).map(item =>
              h('li', {
                role: 'option',
                key: item.id,
                onClick: () => {
                  if (props.disabled || props.loading) return
                  emit('update:modelValue', item.id)
                  open.value = false
                },
              }, item.subtitle ? `${item.title}${item.subtitle}` : item.title))) : null,
        ])
      },
    }),
  }
})

const me = { kind: 'user' as const, id: 'user-me', label: 'Me' }
const bot = { kind: 'user' as const, id: 'bot-1', label: 'Helper Bot' }

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.resetAllMocks()
})

function mockCandidates(candidates = [bot]) {
  vi.mocked(api.get).mockResolvedValue({
    data: { success: true, me, candidates },
  } as Awaited<ReturnType<typeof api.get>>)
}

function mountPicker(props: Record<string, unknown> = {}) {
  const onChange = vi.fn()
  const onLoad = vi.fn()
  const onError = vi.fn()
  const view = mount(RunAsPicker, {
    props: { onChange, onLoad, onError, ...props },
    attachTo: document.body,
  })
  wrapper = view
  return { view, onChange, onLoad, onError }
}

describe('RunAsPicker', () => {
  it('shows Select account and emits nothing when value is empty and defaultMe is false', async () => {
    mockCandidates()
    const { view, onChange, onLoad } = mountPicker({ value: '' })
    await flushPromises()

    expect(view.get('button[role="combobox"]').text()).toBe('Select account')
    expect(onChange).not.toHaveBeenCalled()
    expect(onLoad).toHaveBeenCalledTimes(1)

    await view.get('button[role="combobox"]').trigger('click')
    await flushPromises()
    const options = view.findAll('[role="option"]')
    expect(options.map(option => option.text())).toContain('Me')
    await options.find(option => option.text() === 'Me')!.trigger('click')

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ principal: { kind: 'user', id: me.id }, label: me.label })
  })

  it('shows Select account until the host adopts the default me choice on initial load', async () => {
    let resolveGet!: (value: Awaited<ReturnType<typeof api.get>>) => void
    vi.mocked(api.get).mockImplementationOnce(() => new Promise(resolve => { resolveGet = resolve }))

    const { view, onChange } = mountPicker({ value: '', defaultMe: true })
    expect(view.get('button[role="combobox"]').text()).toBe('Select account')
    expect(onChange).not.toHaveBeenCalled()

    resolveGet({ data: { success: true, me, candidates: [bot] } } as Awaited<ReturnType<typeof api.get>>)
    await flushPromises()

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ principal: { kind: 'user', id: me.id }, label: me.label })
    expect(view.get('button[role="combobox"]').text()).toBe('Select account')

    await view.setProps({ value: me.id })
    expect(view.get('button[role="combobox"]').text()).toBe('Me')
  })

  it('does not auto-select me when disabled or when loading fails', async () => {
    mockCandidates()
    const first = mountPicker({ value: '', defaultMe: true, disabled: true })
    await flushPromises()
    expect(first.onChange).not.toHaveBeenCalled()
    expect(first.view.get('button[role="combobox"]').text()).toBe('Select account')
    first.view.unmount()

    vi.mocked(api.get).mockRejectedValueOnce(new Error('network down'))
    const second = mountPicker({ value: '', defaultMe: true })
    await flushPromises()
    expect(second.onChange).not.toHaveBeenCalled()
    expect(second.onError).toHaveBeenCalledTimes(1)
    expect(second.view.get('button[role="combobox"]').text()).toBe('Select account')
  })

  it('keeps an existing value without emitting change when defaultMe is false or true', async () => {
    mockCandidates()
    for (const defaultMe of [false, true]) {
      const botView = mountPicker({ value: bot.id, defaultMe })
      await flushPromises()
      expect(botView.view.get('button[role="combobox"]').text()).toBe(bot.label)
      expect(botView.onChange).not.toHaveBeenCalled()
      botView.view.unmount()

      const meView = mountPicker({ value: me.id, defaultMe })
      await flushPromises()
      expect(meView.view.get('button[role="combobox"]').text()).toBe('Me')
      expect(meView.onChange).not.toHaveBeenCalled()
      meView.view.unmount()

      const missingView = mountPicker({ value: 'missing-user', defaultMe })
      await flushPromises()
      expect(missingView.view.get('button[role="combobox"]').text()).toBe('Selection unavailable')
      expect(missingView.onChange).not.toHaveBeenCalled()
      missingView.view.unmount()
    }
    wrapper = undefined
  })

  it('emits the selected bot when a person picks another account', async () => {
    mockCandidates()
    const { view, onChange } = mountPicker({ value: me.id, defaultMe: true })
    await flushPromises()

    await view.get('button[role="combobox"]').trigger('click')
    await flushPromises()
    const options = view.findAll('[role="option"]')
    await options.find(option => option.text().includes(bot.label))!.trigger('click')

    expect(onChange).toHaveBeenCalledExactlyOnceWith({ principal: { kind: 'user', id: bot.id }, label: bot.label })
  })

  it('does not auto-select me while searching', async () => {
    mockCandidates()
    const { view, onChange } = mountPicker({ value: '', defaultMe: false })
    await flushPromises()
    await view.setProps({ defaultMe: true })
    await view.get('button[role="combobox"]').trigger('click')
    await flushPromises()
    await view.get('input[type="search"]').setValue('bot')
    await flushPromises()
    expect(onChange).not.toHaveBeenCalled()
  })
})
