// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import DriveFolderSource from './DriveFolderSource.vue'
import { DRIVE_FOLDER_SOURCE } from './driveSync'

const { get, post, on } = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn(), on: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, post }, on }))
vi.mock('@widgets/app/WcMount.vue', () => ({ default: {
  emits: ['change'], template: '<button type="button" @click="$emit(\'change\', { connection_id: \'connection\' })">Choose connection</button>',
} }))
vi.mock('./DriveFolderSyncs.vue', () => ({ default: { template: '<div />' } }))

const stubs = {
  Button: { props: ['label'], emits: ['click'], template: '<button type="button" @click="$emit(\'click\')"><slot />{{ label }}</button>' },
}

afterEach(() => { vi.clearAllMocks(); vi.restoreAllMocks(); vi.unstubAllGlobals() })

describe('DriveFolderSource', () => {
  it('enables recursion for a resolved folder without changing file links', async () => {
    vi.stubGlobal('crypto', { randomUUID: vi.fn(() => 'sync-id') })
    get.mockImplementation(async (url: string) => url === '/api/v1/automations/sources'
      ? { data: { success: true, sources: [{
        id: DRIVE_FOLDER_SOURCE,
        surface: 'collection',
        config_schema: { include_subfolders: { type: 'boolean', default: false } },
      }] } }
      : { data: { available: true, link_available: true, recursive_supported: true, actor_id: 'actor' } })
    post.mockImplementation(async (url: string) => url.endsWith('/drive-items')
      ? { data: { success: true, item: { id: 'folder-id', name: 'Design', kind: 'folder', source_url: 'https://drive.google.com/drive/folders/folder-id' } } }
      : { data: { success: true, id: 'sync-id' } })
    const wrapper = mount(DriveFolderSource, { props: { kbId: 'kb' }, global: { stubs } })
    const button = (text: string) => wrapper.findAll('button').find(row => row.text().includes(text))!
    await flushPromises()
    await button('Choose connection').trigger('click')
    await wrapper.get('#drive-link').setValue('https://drive.google.com/drive/folders/folder-id')
    await button('Check link').trigger('click'); await flushPromises()
    await wrapper.get('input[type="checkbox"]').setValue(true)
    await button('Link this folder').trigger('click'); await flushPromises()
    expect(post).toHaveBeenLastCalledWith('/api/v1/automations/selected', expect.objectContaining({
      input: expect.objectContaining({ trigger: expect.objectContaining({ config: {
        connection_id: 'connection', folder_id: 'folder-id', propagate_removals: true, include_subfolders: true,
      } }) }),
    }))
    wrapper.unmount()
  })

  it.each([
    { catalogOption: false, pathsDisplayed: true },
    { catalogOption: true, pathsDisplayed: false },
  ])('offers a plain folder link with catalog option $catalogOption and engine path display $pathsDisplayed', async ({
    catalogOption, pathsDisplayed,
  }) => {
    vi.stubGlobal('crypto', { randomUUID: vi.fn(() => 'sync-id') })
    get.mockImplementation(async (url: string) => url === '/api/v1/automations/sources'
      ? { data: { success: true, sources: [{
        id: DRIVE_FOLDER_SOURCE,
        surface: 'collection',
        config_schema: catalogOption ? { include_subfolders: { type: 'boolean', default: false } } : {},
      }] } }
      : { data: { available: true, link_available: true, recursive_supported: pathsDisplayed, actor_id: 'actor' } })
    post.mockImplementation(async (url: string) => url.endsWith('/drive-items')
      ? { data: { success: true, item: { id: 'folder-id', name: 'Design', kind: 'folder', source_url: 'https://drive.google.com/drive/folders/folder-id' } } }
      : { data: { success: true, id: 'sync-id' } })
    const wrapper = mount(DriveFolderSource, { props: { kbId: 'kb' }, global: { stubs } })
    const button = (text: string) => wrapper.findAll('button').find(row => row.text().includes(text))!
    await flushPromises()
    await button('Choose connection').trigger('click')
    await wrapper.get('#drive-link').setValue('https://drive.google.com/drive/folders/folder-id')
    await button('Check link').trigger('click')
    await flushPromises()
    expect(wrapper.find('input[type="checkbox"]').exists()).toBe(false)
    await button('Link this folder').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenLastCalledWith('/api/v1/automations/selected', expect.objectContaining({
      input: expect.objectContaining({ trigger: expect.objectContaining({ config: {
        connection_id: 'connection', folder_id: 'folder-id', propagate_removals: true,
      } }) }),
    }))
    wrapper.unmount()
  })

  it('resolves a file before creating one durable Data Sync source', async () => {
    vi.stubGlobal('crypto', { randomUUID: vi.fn(() => 'sync-id') })
    get.mockResolvedValue({ data: { available: true, link_available: true, actor_id: 'actor' } })
    post.mockImplementation(async (url: string) => {
      if (url.endsWith('/drive-items')) return { data: { success: true, item: {
        id: 'file-id', name: 'Roadmap', kind: 'file', source_url: 'https://docs.google.com/document/d/file-id/edit',
      } } }
      return { data: { success: true, id: 'sync-id' } }
    })
    const wrapper = mount(DriveFolderSource, { props: { kbId: 'kb' }, global: { stubs } })
    const button = (text: string) => wrapper.findAll('button').find(row => row.text().includes(text))!
    await flushPromises()
    await button('Choose connection').trigger('click')
    await wrapper.get('input').setValue('https://docs.google.com/document/d/file-id/edit')
    await button('Check link').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('File found: Roadmap')
    await button('Link this file').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenLastCalledWith('/api/v1/automations/selected', expect.objectContaining({
      input: expect.objectContaining({ trigger: expect.objectContaining({ config: {
        connection_id: 'connection', file_id: 'file-id', source_url: 'https://docs.google.com/document/d/file-id/edit',
      } }) }),
    }))
    wrapper.unmount()
  })

  it('shows the resolver reason and does not install an invalid or inaccessible link', async () => {
    get.mockResolvedValue({ data: { available: true, link_available: true, actor_id: 'actor' } })
    post.mockResolvedValue({ data: { success: false, error: 'Google Drive access denied' } })
    const wrapper = mount(DriveFolderSource, { props: { kbId: 'kb' }, global: { stubs } })
    const button = (text: string) => wrapper.findAll('button').find(row => row.text().includes(text))!
    await flushPromises()
    await button('Choose connection').trigger('click')
    await wrapper.get('input').setValue('https://drive.google.com/file/d/not-allowed')
    await button('Check link').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Google Drive access denied')
    expect(post).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })
})
