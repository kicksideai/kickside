// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import type { api as proxyApi } from '@wippy-fe/proxy'
import KbDialog from './KbDialog.vue'

vi.mock('@wippy-fe/proxy', () => ({ loadByTagName: vi.fn().mockResolvedValue(undefined) }))
vi.mock('primevue/dialog', async () => {
  const { h } = await import('vue')
  return {
    default: {
      setup: (_: unknown, { slots }: import('vue').SetupContext) =>
        () => h('div', [slots.header?.(), slots.default?.(), slots.footer?.()]),
    },
  }
})
vi.mock('primevue/button', async () => {
  const { h } = await import('vue')
  return { default: { props: ['label'], setup: (props: { label: string }) => () => h('button', props.label) } }
})

let wrapper: VueWrapper | undefined
afterEach(() => wrapper?.unmount())

async function openDialog(ready: boolean | null) {
  const get = ready === null
    ? vi.fn().mockRejectedValue(new Error('Readiness unavailable'))
    : vi.fn().mockResolvedValue({ data: { success: true, ready } })
  const post = vi.fn()
  const api = { get, post } as unknown as typeof proxyApi
  const dialog = mount(KbDialog, {
    props: {
      open: true, target: null, api, engines: [], models: [],
    },
  })
  wrapper = dialog
  await dialog.setProps({
    engines: [{
      kb_type: 'memory', label: 'Memory', create_ui_id: 'wc-test-memory-config',
      default_config: { extraction_model: 'class:fast' },
    }],
  })
  await flushPromises()
  const config = dialog.get('wc-test-memory-config')
  function selectModel(model: string) {
    config.element.dispatchEvent(new CustomEvent('config-changed', {
      detail: { embedding_model: 'class:embed', config: { extraction_model: model } },
    }))
  }
  selectModel('class:fast')
  await dialog.get('input[placeholder="e.g. Product docs"]').setValue('Local notes')
  await flushPromises()
  const create = dialog.findAll('button').find(button => button.text() === 'Create')!
  return { dialog, get, post, create, selectModel }
}

it('directs the user to model setup before submitting when the selected Fast class is unconfigured', async () => {
  const { dialog, get, post, create } = await openDialog(false)

  expect(get).toHaveBeenCalledWith('/api/v1/models/readiness')
  expect(dialog.get('a[href="/system/models"]').text()).toContain('Models')
  expect(dialog.text()).toContain('A model is required')
  expect(create.attributes('disabled')).toBeDefined()
  await create.trigger('click')
  expect(post).not.toHaveBeenCalled()
})

it('renders the typed server refusal when readiness could not be read', async () => {
  const { dialog, post, create } = await openDialog(null)
  const data = {
    success: false,
    kind: 'invalid',
    details: { code: 'knowledge_model_required', model: 'class:fast' },
    error: 'A model is required to create this knowledge base. Set one up in System > Models.',
  }
  post.mockRejectedValueOnce({ response: { data } })

  expect(create.attributes('disabled')).toBeUndefined()
  await create.trigger('click')
  await flushPromises()

  expect(post).toHaveBeenCalledOnce()
  expect(dialog.get('a[href="/system/models"]').text()).toContain('Models')
  expect(dialog.text()).toContain('A model is required')
})

it('allows a separately configured extraction model when Fast is unconfigured', async () => {
  const { dialog, post, create, selectModel } = await openDialog(false)
  post.mockResolvedValueOnce({ data: { success: true } })

  selectModel('custom-extraction')
  await flushPromises()

  expect(dialog.find('a[href="/system/models"]').exists()).toBe(false)
  expect(create.attributes('disabled')).toBeUndefined()
  await create.trigger('click')
  await flushPromises()
  expect(post).toHaveBeenCalledWith('/api/v1/knowledge/create', expect.objectContaining({
    config: { extraction_model: 'custom-extraction' },
  }))
})
