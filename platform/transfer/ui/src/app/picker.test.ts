// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'

const mocks = vi.hoisted(() => ({
  get: vi.fn(), post: vi.fn(), emit: vi.fn(), props: { basePath: undefined as string | undefined },
}))
vi.mock('@wippy-fe/proxy', () => ({ api: { get: mocks.get, post: mocks.post } }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => ({ value: mocks.props }),
  useEvents: () => mocks.emit,
  useHostVisibilityRefresh: (task: () => unknown) => { void task() },
}))

import Picker from './picker.vue'

beforeEach(() => {
  vi.clearAllMocks()
  document.body.innerHTML = ''
  mocks.props = { basePath: '/profile/export-import' }
  mocks.get.mockResolvedValue({ data: { success: true, components: [
    { component_id: 'b', impl_id: 'i', title: 'Handbook', class: 'knowledge_base', has_data: true },
    { component_id: 'a', impl_id: 'i', title: 'Helper', class: 'agent' },
  ] } })
})

async function render() {
  const view = mount(Picker, { attachTo: document.body })
  await flushPromises()
  return view
}
const emitted = (name: string) => mocks.emit.mock.calls.filter(call => call[0] === name).map(call => call[1])
const buttons = () => [...document.querySelectorAll('.ks-body button')].map(item => item.textContent!.trim())
const button = (text: string) => [...document.querySelectorAll<HTMLButtonElement>('button')].find(item => item.textContent!.trim() === text)!

it('fills the page without a dialog and without Cancel', async () => {
  const page = await render()
  expect(document.querySelector('[role=dialog]')).toBeNull()
  expect(buttons()).toEqual(['Select all', 'Import…', 'Export selected'])
  expect(page.findAll('.ks-row').map(row => row.findAll('span').map(item => item.text())))
    .toEqual([['Helper', 'Agent'], ['Handbook', 'data', 'Knowledge base']])
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  await flushPromises()
  expect(emitted('close')).toEqual([])
})

it.each([
  ['Cancel', () => button('Cancel').click()],
  ['Escape', () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))],
  ['the header button', () => document.querySelector<HTMLElement>('.p-dialog-close-button')!.click()],
])('opens a dialog without an address and tells the host once that %s closes it', async (_name, dismiss) => {
  mocks.props = { basePath: undefined }
  await render()
  expect(document.querySelector('[role=dialog]')).not.toBeNull()
  dismiss()
  await flushPromises()
  expect(emitted('close')).toHaveLength(1)
})

it('exports what is selected', async () => {
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:file')
  mocks.post.mockResolvedValue({ data: new Blob(['zip'], { type: 'application/zip' }), headers: { 'content-disposition': 'attachment; filename="things.zip"' } })
  const page = await render()
  expect(button('Export selected').disabled).toBe(true)
  await page.get('input[type=search]').setValue('hand')
  button('Select all').click()
  await flushPromises()
  expect(page.text()).toContain('1 selected')
  button('Export selected').click()
  await flushPromises()
  expect(mocks.post).toHaveBeenCalledExactlyOnceWith('/api/v1/transfer/export', { component_ids: ['b'] }, { responseType: 'blob' })
  expect(emitted('selection-change').at(-1)).toEqual({ component_ids: ['b'] })
  expect(emitted('exported')).toEqual([{ filename: 'things.zip', count: 1 }])
})

it('imports a file and says how much it added', async () => {
  mocks.post.mockResolvedValue({ data: { success: true, count: 2 } })
  const page = await render()
  const input = page.get<HTMLInputElement>('input.ks-file')
  Object.defineProperty(input.element, 'files', { value: [new File(['x'], 'things.kxb')] })
  await input.trigger('change')
  await flushPromises()
  expect(page.get('[role=status]').text()).toBe('Imported 2 components.')
  expect(mocks.get).toHaveBeenCalledTimes(2)
})
