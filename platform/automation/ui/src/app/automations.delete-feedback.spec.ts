// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { api } from '@wippy-fe/proxy'
import Automations from './automations.vue'

beforeEach(() => {
  ;(globalThis as any).__realtime__ = { on: vi.fn(() => vi.fn()) }
  ;(globalThis as any).__api__ = {
    '/automations/types': { success: true, types: [{ id: 'feed', title: 'Feed' }] },
    '/api/v1/automations': { success: true, automations: [
      { id: 'a1', type: 'feed', title: 'First feed' },
      { id: 'a2', type: 'feed', title: 'Second feed' },
    ] },
  }
})

function deleteDialog(w: ReturnType<typeof mount>) {
  return w.get('[role="dialog"][aria-label="Delete automation"]')
}

async function confirmDelete(w: ReturnType<typeof mount>, name: string) {
  await w.get(`button[aria-label="More actions for ${name}"]`).trigger('click')
  await w.get(`button[aria-label="Delete ${name}"]`).trigger('click')
  await nextTick()
  await deleteDialog(w).get('[data-testid="automations-confirm-delete"]').trigger('click')
  await flushPromises()
}

describe('automations.vue delete feedback', () => {
  it('keeps the dialog open and shows a refused delete inside it', async () => {
    const w = mount(Automations, { attachTo: document.body })
    await flushPromises()
    vi.mocked(api.delete).mockRejectedValueOnce({ response: { status: 409, data: { success: false,
      error: { code: 'conflict', message: 'automation has active runs' } } } })

    await confirmDelete(w, 'Second feed')

    const alert = deleteDialog(w).get('[data-testid="automations-delete-error"]')
    expect(alert.attributes('role')).toBe('alert')
    expect(alert.text()).toContain('automation has active runs')
    expect(deleteDialog(w).text()).toContain('Second feed')
    expect(w.text()).toContain('First feed')
    w.unmount()
  })

  it('shows an unsuccessful delete answer inside the dialog', async () => {
    const w = mount(Automations, { attachTo: document.body })
    await flushPromises()
    vi.mocked(api.delete).mockResolvedValueOnce({ data: { success: false,
      error: { code: 'delete_failed', message: 'cleanup failed' } } })

    await confirmDelete(w, 'First feed')

    expect(deleteDialog(w).get('[data-testid="automations-delete-error"]').text()).toContain('cleanup failed')
    w.unmount()
  })

  it('deletes the selected row by its own id and clears an earlier refusal', async () => {
    const w = mount(Automations, { attachTo: document.body })
    await flushPromises()
    vi.mocked(api.delete).mockRejectedValueOnce(new Error('network down'))
    await confirmDelete(w, 'Second feed')
    expect(deleteDialog(w).get('[data-testid="automations-delete-error"]').text()).toContain('network down')

    vi.mocked(api.delete).mockClear()
    ;(globalThis as any).__api__['/api/v1/automations'] = { success: true, automations: [
      { id: 'a1', type: 'feed', title: 'First feed' },
    ] }
    await deleteDialog(w).get('[data-testid="automations-confirm-delete"]').trigger('click')
    await flushPromises()

    expect(vi.mocked(api.delete)).toHaveBeenCalledTimes(1)
    expect(vi.mocked(api.delete).mock.calls[0][0]).toBe('/api/v1/automations/a2')
    expect(w.find('[data-testid="automations-delete-error"]').exists()).toBe(false)
    expect(w.text()).toContain('First feed')
    expect(w.text()).not.toContain('Second feed')
    w.unmount()
  })
})
