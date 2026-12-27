// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SyncManage from './SyncManage.vue'
import type { SyncForm } from './useSyncForm'

const { get, post, put, loadByTagName } = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
  loadByTagName: vi.fn(async () => undefined),
}))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post, put }, loadByTagName }))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { ref } = await import('vue')
  return { useProps: () => ref({ config: { id: 'fixture-sync' } }), useEvents: () => vi.fn() }
})

const stored = {
  title: 'Fixture sync',
  trigger: { v: 2, source: 'fixture:records', config: { include_nested: true } },
  sink_port: 'fixture:store',
  sink_config: {},
  transform: { kind: 'none' },
  enabled: true,
}
const source = {
  id: stored.trigger.source,
  config_schema: { include_nested: { default: false } },
  output_schema: { properties: { content: { type: 'string' } } },
}
vi.mock('./SyncPipeline.vue', async () => {
  const { defineComponent, h } = await import('vue')
  const component = defineComponent({
    props: ['form'],
    setup(props) {
      const form = props.form as SyncForm
      const trigger = { ...stored.trigger, config: { include_nested: false } }
      form.onTriggerChange({ spec: stored.trigger, valid: true })
      return () => h('button', {
        type: 'button',
        'data-test': 'narrow-source',
        onClick: () => form.onTriggerChange({ spec: trigger, valid: true }),
      }, 'Narrow source')
    },
  })
  return { default: component }
})

async function openEditor(rule?: { narrows_when?: boolean; narrows_on_change?: boolean }) {
  get.mockImplementation(async (path: string) => {
    if (path.endsWith('/sources')) return { data: { sources: [{
      ...source,
      ...(rule && { scope_narrowing: { fields: { include_nested: rule } } }),
    }] } }
    if (path.endsWith('/sinks')) return { data: { sinks: [{ id: stored.sink_port }] } }
    return { data: { success: true, config: { enabled: true, _portable_input: stored, _context_revision: 7 } } }
  })
  const wrapper = mount(SyncManage)
  await flushPromises()
  await wrapper.get('[data-test="narrow-source"]').trigger('click')
  await wrapper.get('form').trigger('submit')
  return wrapper
}

describe('Data Sync source scope edits', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    loadByTagName.mockResolvedValue(undefined)
    post.mockResolvedValue({ data: { success: true, samples: [] } })
    put.mockResolvedValue({ data: { success: true } })
  })

  it.each([{ narrows_when: false }, { narrows_on_change: true }])(
    'asks before submitting a narrowing edit under %j', async (rule) => {
      const wrapper = await openEditor(rule)
      expect(wrapper.get('[data-test="scope-confirmation"]').text()).toContain('remove previously synced items')
      expect(put).not.toHaveBeenCalled()
      await wrapper.get('[data-test="scope-confirm-save"]').trigger('click')
      expect(put).toHaveBeenCalledWith('/api/v1/automations/fixture-sync', {
        input: { ...stored, trigger: { ...stored.trigger, config: { include_nested: false } }, confirm_scope_narrowing: true },
        expected_revision: 7,
      })
      wrapper.unmount()
    },
  )

  it('saves immediately when the source does not declare a narrowing rule', async () => {
    const wrapper = await openEditor()
    expect(wrapper.find('[data-test="scope-confirmation"]').exists()).toBe(false)
    expect(put.mock.calls[0][1].input).not.toHaveProperty('confirm_scope_narrowing')
    wrapper.unmount()
  })

  it('surfaces loadByTagName failure instead of swallowing it', async () => {
    loadByTagName.mockRejectedValueOnce(new Error('transform assist bundle failed'))
    const wrapper = mount(SyncManage)
    await flushPromises()
    expect(wrapper.get('[data-test="manage-error"]').text()).toContain('transform assist bundle failed')
    expect(wrapper.find('form').exists()).toBe(false)
    wrapper.unmount()
  })
})
