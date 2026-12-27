// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, host, loadByTagName } from '@wippy-fe/proxy'
import { fetchSkill, fetchVersions } from '../api'
import Skills from './skills.vue'

beforeEach(() => {
  ;(globalThis as any).__props__ = { config: {} }
  ;(globalThis as any).__api__ = {
    '/api/v1/skills?limit=100': {
      success: true,
      skills: [
        { skill_id: 'ns:id/a?b#c', name: 'Encoded Skill', description: 'desc', version: 2, status: 'active' },
      ],
    },
  }
  vi.mocked(api.get).mockClear()
  ;(api as any).patch = vi.fn()
  vi.mocked(api.delete).mockClear()
  vi.mocked(loadByTagName).mockReset()
  vi.mocked(loadByTagName).mockResolvedValue(undefined as never)
  ;(host as any).confirm = vi.fn().mockResolvedValue(true)
})

describe('skills share lifecycle and error handling', () => {
  it('guards against unmount while loadByTagName is pending without throwing', async () => {
    let resolveLoad!: () => void
    vi.mocked(loadByTagName).mockImplementationOnce(() => new Promise<void>((resolve) => { resolveLoad = resolve }) as never)

    const w = mount(Skills)
    await flushPromises()
    await w.get('button[aria-label="Share Encoded Skill"]').trigger('click')
    w.unmount()
    resolveLoad()
    await flushPromises()
  })

  it('surfaces a visible error and closes shareOpen when loadByTagName fails', async () => {
    vi.mocked(loadByTagName).mockRejectedValueOnce(new Error('share bundle unavailable'))

    const w = mount(Skills)
    await flushPromises()
    await w.get('button[aria-label="Share Encoded Skill"]').trigger('click')
    await flushPromises()

    expect(w.find('.kx-err').text()).toContain('share bundle unavailable')
    expect(w.element.querySelector('kickside-share')).toBeNull()
    w.unmount()
  })

  it('removes the close listener on close/unmount', async () => {
    const w = mount(Skills)
    await flushPromises()
    await w.get('button[aria-label="Share Encoded Skill"]').trigger('click')
    await flushPromises()

    const shareEl = w.element.querySelector('kickside-share') as HTMLElement
    expect(shareEl).not.toBeNull()
    const removeSpy = vi.spyOn(shareEl, 'removeEventListener')
    shareEl.dispatchEvent(new Event('close'))
    await flushPromises()
    expect(removeSpy).toHaveBeenCalledWith('close', expect.any(Function))
    w.unmount()
  })
})

const DIALOG_STUB = {
  props: ['visible'],
  template: '<div v-if="visible"><slot name="header" /><slot /><slot name="footer" /></div>',
}

describe('skills version history errors and path parameter encoding', () => {
  it('displays a visible error when fetchVersions fails instead of silently clearing to empty', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/api/v1/skills?limit=100') {
        return {
          data: {
            success: true,
            skills: [{ skill_id: 'ns:id/a?b#c', name: 'Encoded Skill', description: 'desc', version: 2 }],
          },
        } as never
      }
      if (url.endsWith('/versions')) {
        throw { response: { status: 500, data: { error: 'history store offline' } } }
      }
      return {
        data: {
          success: true,
          skill: { skill_id: 'ns:id/a?b#c', name: 'Encoded Skill', description: 'desc', body: 'hi', version: 2 },
        },
      } as never
    })

    const w = mount(Skills, { global: { stubs: { Dialog: DIALOG_STUB } } })
    await flushPromises()
    await w.get('button[aria-label="Edit Encoded Skill"]').trigger('click')
    await flushPromises()

    expect(w.get('[data-testid="skills-versions-error"]').text()).toContain('history store offline')
    w.unmount()
  })

  it('percent-encodes skill ids across api helpers and skills.vue PATCH/DELETE requests', async () => {
    const id = 'ns:id/a?b#c'
    const encoded = 'ns%3Aid%2Fa%3Fb%23c'

    vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, skill: { skill_id: id } } } as never)
    await fetchSkill(id)
    expect(api.get).toHaveBeenLastCalledWith(`/api/v1/skills/${encoded}`)

    vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, skill: { skill_id: id } } } as never)
    await fetchSkill(id, 3)
    expect(api.get).toHaveBeenLastCalledWith(`/api/v1/skills/${encoded}?version=3`)

    vi.mocked(api.get).mockResolvedValueOnce({ data: { success: true, versions: [] } } as never)
    await fetchVersions(id)
    expect(api.get).toHaveBeenLastCalledWith(`/api/v1/skills/${encoded}/versions`)

    vi.mocked(api.get).mockImplementation(async (url: string) => {
      if (url === '/api/v1/skills?limit=100') {
        return {
          data: {
            success: true,
            skills: [{ skill_id: id, name: 'Encoded Skill', description: 'desc', version: 2 }],
          },
        } as never
      }
      if (url.endsWith('/versions')) return { data: { success: true, versions: [] } } as never
      return {
        data: {
          success: true,
          skill: { skill_id: id, name: 'Encoded Skill', description: 'desc', body: 'body', version: 2 },
        },
      } as never
    })
    vi.mocked(api.patch).mockResolvedValueOnce({ data: { success: true } } as never)
    vi.mocked(api.delete).mockResolvedValueOnce({ data: { success: true } } as never)

    const w = mount(Skills, { global: { stubs: { Dialog: DIALOG_STUB } } })
    await flushPromises()
    await w.get('button[aria-label="Edit Encoded Skill"]').trigger('click')
    await flushPromises()
    const saveBtn = w.findAll('button').find(b => /save new version/i.test(b.text()))!
    await saveBtn.trigger('click')
    await flushPromises()
    expect(api.patch).toHaveBeenCalledWith(`/api/v1/skills/${encoded}`, expect.any(Object))

    await w.get('button[aria-label="Delete Encoded Skill"]').trigger('click')
    await flushPromises()
    expect(api.delete).toHaveBeenCalledWith(`/api/v1/skills/${encoded}`)
    w.unmount()
  })
})
