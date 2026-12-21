// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { api } from '@wippy-fe/proxy'
import ExecutionIdentityEditor from './ExecutionIdentityEditor.vue'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn(), post: vi.fn() } }))
vi.mock('../../../../users/ui/src/principals', () => ({
  resolvePrincipals: vi.fn(async (refs: Array<{ type: string; id: string }>) =>
    refs.map(ref => ({ type: ref.type, id: ref.id, label: ref.id === 'bot-1' ? 'Helper Bot' : 'Operator' }))),
}))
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
            'data-root': String(attrs.root ?? ''),
            'data-value': String(attrs.value ?? ''),
            'data-default-me': String(Boolean(attrs['default-me'])),
            'data-disabled': String(Boolean(attrs.disabled)),
          })
        }
      },
    }),
  }
})

let wrapper: VueWrapper | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.resetAllMocks()
})

describe('ExecutionIdentityEditor', () => {
  it('does not mount the picker when no identity is loaded or the read fails', async () => {
    vi.mocked(api.get).mockRejectedValueOnce(new Error('unavailable'))
    wrapper = mount(ExecutionIdentityEditor, {
      props: { root: 'auto-1' },
    })
    await flushPromises()

    expect(wrapper.find('[data-testid="wc-mount-stub"]').exists()).toBe(false)
    expect(wrapper.get('[role="alert"]').text()).toContain('unavailable')
    expect(api.post).not.toHaveBeenCalled()
  })

  it('passes the stored identity without default-me and keeps it until the user saves a new choice', async () => {
    vi.mocked(api.get).mockResolvedValue({
      data: {
        success: true,
        identity: {
          principal: { kind: 'user', id: 'bot-1' },
          authorized_by: { kind: 'user', id: 'op-1' },
          identity_generation: 2,
        },
      },
    } as Awaited<ReturnType<typeof api.get>>)

    wrapper = mount(ExecutionIdentityEditor, {
      props: { root: 'auto-1' },
    })
    await flushPromises()

    const picker = wrapper.get('[data-testid="wc-mount-stub"]')
    const save = wrapper.get('button.p-button')
    expect(picker.attributes('data-tag')).toBe('wc-run-as-picker')
    expect(picker.attributes('data-root')).toBe('auto-1')
    expect(picker.attributes('data-value')).toBe('bot-1')
    expect(picker.attributes('data-default-me')).toBe('false')
    expect(save.attributes('disabled')).toBeDefined()
    expect(wrapper.text()).toContain('Helper Bot')
    expect(api.post).not.toHaveBeenCalled()

    vi.mocked(api.post).mockResolvedValueOnce({
      data: { success: true, state: 'succeeded', identity_generation: 3 },
    } as Awaited<ReturnType<typeof api.post>>)
    vi.mocked(api.get).mockResolvedValueOnce({
      data: {
        success: true,
        identity: {
          principal: { kind: 'user', id: 'user-2' },
          authorized_by: { kind: 'user', id: 'op-1' },
          identity_generation: 3,
        },
      },
    } as Awaited<ReturnType<typeof api.get>>)

    wrapper.findComponent({ name: 'WcMount' }).vm.$emit('change', { principal: { kind: 'user', id: 'user-2' }, label: 'Other' })
    await flushPromises()
    expect(save.attributes('disabled')).toBeUndefined()

    await save.trigger('click')
    await flushPromises()
    expect(api.post).toHaveBeenCalledTimes(1)
    expect(vi.mocked(api.post).mock.calls[0][1]).toMatchObject({
      principal: { kind: 'user', id: 'user-2' },
      expected_identity_generation: 2,
    })
  })
})
