// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import ManualTaskLauncher from './ManualTaskLauncher.vue'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), post: vi.fn() } }))
vi.mock('@widgets/app/WcMount.vue', async () => {
  const { defineComponent, h } = await import('vue')
  return {
    default: defineComponent({
      name: 'WcMount',
      props: {
        tag: { type: String, required: true },
        attrs: { type: Object, default: () => ({}) },
      },
      emits: ['change', 'error'],
      setup(props) {
        return () => {
          const attrs = props.attrs as Record<string, unknown>
          return h('div', {
            'data-testid': 'wc-mount-stub',
            'data-tag': props.tag,
            'data-value': String(attrs.value ?? ''),
            'data-root': String(attrs.root ?? ''),
            'data-disabled': String(Boolean(attrs.disabled)),
            'data-default-me': String(Boolean(attrs['default-me'])),
          })
        }
      },
    }),
  }
})

const meChoice = { principal: { kind: 'user', id: 'user-me' }, label: 'Me' }
const botChoice = { principal: { kind: 'user', id: 'bot-1' }, label: 'Helper Bot' }
const initialTarget = JSON.stringify({ kind: 'workflow', input: { text: 'first' } })
const nextTarget = JSON.stringify({ kind: 'workflow', input: { text: 'second' } })

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.resetAllMocks()
})

function mountLauncher(props?: { target?: string; parent?: string; title?: string }) {
  const onQueued = vi.fn()
  const onError = vi.fn()
  wrapper = mount(ManualTaskLauncher, {
    props: { target: initialTarget, parent: 'wf-1', title: 'Published Workflow run', onQueued, onError, ...props },
  })
  return { view: wrapper, onQueued, onError }
}

describe('ManualTaskLauncher', () => {
  it('requests defaultMe from the run-as picker and keeps Queue run disabled until an account is chosen', async () => {
    const { view } = mountLauncher()
    const picker = view.get('[data-testid="wc-mount-stub"]')
    const button = view.get('button.p-button')

    expect(picker.attributes('data-tag')).toBe('wc-run-as-picker')
    expect(picker.attributes('data-root')).toBe('')
    expect(picker.attributes('data-default-me')).toBe('true')
    expect(picker.attributes('data-value')).toBe('')
    expect(button.attributes('disabled')).toBeDefined()
    expect(view.text()).toContain('Select the account that runs this task.')

    view.findComponent({ name: 'WcMount' }).vm.$emit('change', meChoice)
    await flushPromises()

    expect(picker.attributes('data-value')).toBe('user-me')
    expect(button.attributes('disabled')).toBeUndefined()
    expect(view.text()).not.toContain('Select the account that runs this task.')
  })

  it('queues a run immediately as the defaulted account and also supports picking another account', async () => {
    vi.mocked(api.post).mockImplementation(async (url: string, body?: unknown) => {
      if (url === '/api/v1/automations/selected') {
        const req = body as { component_id: string }
        return { data: { success: true, id: req.component_id } } as Awaited<ReturnType<typeof api.post>>
      }
      return { data: { success: true, result: { state: 'succeeded' } } } as Awaited<ReturnType<typeof api.post>>
    })

    const { view } = mountLauncher()
    view.findComponent({ name: 'WcMount' }).vm.$emit('change', meChoice)
    await flushPromises()

    await view.get('button.p-button').trigger('click')
    await flushPromises()

    expect(api.post).toHaveBeenCalledTimes(2)
    expect(vi.mocked(api.post).mock.calls[0][0]).toBe('/api/v1/automations/selected')
    expect(vi.mocked(api.post).mock.calls[0][1]).toMatchObject({ principal: { kind: 'user', id: 'user-me' } })
    expect(view.text()).toContain('Run queued.')
    view.unmount()

    vi.mocked(api.post).mockClear()
    const { view: second } = mountLauncher()
    second.findComponent({ name: 'WcMount' }).vm.$emit('change', botChoice)
    await flushPromises()
    await second.get('button.p-button').trigger('click')
    await flushPromises()
    expect(vi.mocked(api.post).mock.calls[0][1]).toMatchObject({ principal: { kind: 'user', id: 'bot-1' } })
  })

  it('keeps the chosen account when target, parent, or title changes', async () => {
    const { view } = mountLauncher()
    const picker = view.get('[data-testid="wc-mount-stub"]')
    const button = view.get('button.p-button')

    view.findComponent({ name: 'WcMount' }).vm.$emit('change', botChoice)
    await flushPromises()
    expect(picker.attributes('data-value')).toBe('bot-1')

    await view.setProps({ target: nextTarget })
    expect(picker.attributes('data-value')).toBe('bot-1')
    expect(button.attributes('disabled')).toBeUndefined()

    await view.setProps({ parent: 'wf-2' })
    expect(picker.attributes('data-value')).toBe('bot-1')

    await view.setProps({ title: 'Renamed run' })
    expect(picker.attributes('data-value')).toBe('bot-1')
    expect(button.attributes('disabled')).toBeUndefined()
  })

  it('keeps a started operation bound to its old input when target changes while keeping the chosen account', async () => {
    let resolveFirstInstall!: (value: Awaited<ReturnType<typeof api.post>>) => void
    const posted: Array<{ url: string; body: Record<string, unknown> }> = []
    vi.mocked(api.post).mockImplementation((url: string, body?: unknown) => {
      posted.push({ url, body: body as Record<string, unknown> })
      if (posted.length === 1) {
        return new Promise(resolve => { resolveFirstInstall = resolve })
      }
      if (url === '/api/v1/automations/selected') {
        return Promise.resolve({ data: { success: true, id: (body as { component_id: string }).component_id } } as Awaited<ReturnType<typeof api.post>>)
      }
      return Promise.resolve({ data: { success: true, result: { state: 'succeeded' } } } as Awaited<ReturnType<typeof api.post>>)
    })

    const { view, onQueued } = mountLauncher()
    const picker = view.get('[data-testid="wc-mount-stub"]')
    view.findComponent({ name: 'WcMount' }).vm.$emit('change', botChoice)
    await flushPromises()

    await view.get('button.p-button').trigger('click')
    await flushPromises()
    expect(posted).toHaveLength(1)
    expect(picker.attributes('data-disabled')).toBe('true')
    const firstId = posted[0].body.component_id as string

    await view.setProps({ target: nextTarget })
    expect(picker.attributes('data-value')).toBe('bot-1')
    expect(picker.attributes('data-disabled')).toBe('false')
    expect(view.get('button.p-button').attributes('disabled')).toBeUndefined()

    resolveFirstInstall({ data: { success: true, id: firstId } } as Awaited<ReturnType<typeof api.post>>)
    await flushPromises()
    expect(posted).toHaveLength(1)
    expect(onQueued).not.toHaveBeenCalled()

    await view.get('button.p-button').trigger('click')
    await flushPromises()
    expect(posted).toHaveLength(3)
    expect(posted[1].body.component_id).not.toBe(firstId)
    expect(posted[1].body.principal).toEqual({ kind: 'user', id: 'bot-1' })
    expect(posted[1].body.input).toEqual({ title: 'Published Workflow run', target: JSON.parse(nextTarget) })
    expect(posted[2].url).toBe('/api/v1/automations/' + encodeURIComponent(posted[1].body.component_id as string) + '/actions/run_now')
    expect(onQueued).toHaveBeenCalledExactlyOnceWith({ id: posted[1].body.component_id })
  })

  it('keeps Queue run disabled when the picker reports an error', async () => {
    const { view } = mountLauncher()
    view.findComponent({ name: 'WcMount' }).vm.$emit('error', { message: 'Could not load run-as accounts', error: new Error('fail') })
    await flushPromises()

    expect(view.get('button.p-button').attributes('disabled')).toBeDefined()
    expect(view.get('[role="alert"]').text()).toContain('Could not load run-as accounts')
  })
})
