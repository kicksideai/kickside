// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import type { api as proxyApi } from '@wippy-fe/proxy'
import KbDialog from './KbDialog.vue'

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({
  loadByTagName: vi.fn().mockResolvedValue(undefined),
  host: { navigate },
}))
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
afterEach(() => {
  wrapper?.unmount()
  navigate.mockReset()
})

async function openDialog(ready: boolean | null, hasModelsTab = true) {
  const get = vi.fn(async (url: string) => {
    if (url === '/api/v1/settings/tabs') {
      return { data: { success: true, tabs: hasModelsTab ? [{ key: 'models' }] : [{ key: 'security' }] } }
    }
    if (ready === null) throw new Error('Readiness unavailable')
    return { data: { success: true, ready } }
  })
  const post = vi.fn()
  const put = vi.fn()
  const api = { get, post, put } as unknown as typeof proxyApi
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
  return { dialog, get, post, put, create, selectModel }
}

it('directs the user to model setup via host.navigate and closes when models tab is accessible', async () => {
  const { dialog, get, post, create } = await openDialog(false, true)

  expect(get).toHaveBeenCalledWith('/api/v1/models/readiness')
  expect(get).toHaveBeenCalledWith('/api/v1/settings/tabs')
  const link = dialog.get('a[href="/system/models"]')
  expect(link.text()).toContain('Models')
  expect(dialog.text()).toContain('A model is required')
  expect(create.attributes('disabled')).toBeDefined()
  await create.trigger('click')
  expect(post).not.toHaveBeenCalled()

  await link.trigger('click')
  expect(dialog.emitted('close')).toHaveLength(1)
  expect(navigate).toHaveBeenCalledExactlyOnceWith('/system/models')
})

it('renders plain text instead of a link when models settings tab is inaccessible', async () => {
  const { dialog } = await openDialog(false, false)

  expect(dialog.find('a[href="/system/models"]').exists()).toBe(false)
  expect(dialog.text()).toContain('System → Models')
})

it('renders the typed server refusal when readiness could not be read', async () => {
  const { dialog, post, create } = await openDialog(null, true)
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
  const { dialog, post, create, selectModel } = await openDialog(false, true)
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

it('percent-encodes the knowledge base id when saving edits', async () => {
  const put = vi.fn().mockResolvedValue({ data: { success: true } })
  const api = { get: vi.fn(), post: vi.fn(), put } as unknown as typeof proxyApi
  wrapper = mount(KbDialog, {
    props: {
      open: true,
      target: { id: 'ns:id/a?b#c', name: 'Docs', kb_type: 'records' },
      api,
      engines: [{ kb_type: 'records', label: 'Records' }],
      models: [],
    },
  })
  await flushPromises()
  const save = wrapper.findAll('button').find(button => button.text() === 'Save changes')!
  await save.trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/knowledge/ns%3Aid%2Fa%3Fb%23c', expect.objectContaining({ name: 'Docs' }))
})
