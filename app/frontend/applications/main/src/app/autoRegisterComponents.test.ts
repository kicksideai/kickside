// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { createAutoRegisterSync } from './autoRegisterComponents'

describe('createAutoRegisterSync', () => {
  it('loads newly installed auto_register components not yet defined', async () => {
    const defined = new Set(['kickside-existing'])
    const api = {
      get: vi.fn().mockResolvedValue({
        data: {
          success: true,
          components: [
            { wippy: { tagName: 'kickside-existing' } },
            { wippy: { tagName: 'kickside-run-state' } },
            { wippy: { tagName: 'kickside-run-state' } },
            { wippy: {} },
          ],
        },
      }),
    }
    const loadByTagName = vi.fn(async (tag: string) => {
      defined.add(tag)
    })

    const { sync } = createAutoRegisterSync(api, { loadByTagName }, { isDefined: tag => defined.has(tag) })
    await sync()

    expect(api.get).toHaveBeenCalledExactlyOnceWith('/api/v1/views/components/list', { params: { auto_register: true } })
    expect(loadByTagName).toHaveBeenCalledExactlyOnceWith('kickside-run-state')
  })

  it('continues loading remaining components when one fails and ignores API failures', async () => {
    const api = {
      get: vi.fn()
        .mockResolvedValueOnce({
          data: {
            success: true,
            components: [
              { wippy: { tagName: 'kickside-broken' } },
              { wippy: { tagName: 'kickside-run-state' } },
            ],
          },
        })
        .mockRejectedValueOnce(new Error('offline')),
    }
    const loadByTagName = vi.fn(async (tag: string) => {
      if (tag === 'kickside-broken') throw new Error('missing bundle')
    })

    const { sync } = createAutoRegisterSync(api, { loadByTagName }, { isDefined: () => false })
    await expect(sync()).resolves.toBeUndefined()
    expect(loadByTagName).toHaveBeenCalledWith('kickside-broken')
    expect(loadByTagName).toHaveBeenCalledWith('kickside-run-state')

    await expect(sync()).resolves.toBeUndefined()
  })

  it('coalesces overlapping sync calls into one follow-up pass', async () => {
    let releaseFirst!: () => void
    const first = new Promise<void>(resolve => { releaseFirst = resolve })
    let calls = 0
    const api = {
      get: vi.fn(async () => {
        calls++
        if (calls === 1) {
          await first
          return { data: { success: true, components: [] } }
        }
        return { data: { success: true, components: [{ wippy: { tagName: 'kickside-run-state' } }] } }
      }),
    }
    const loadByTagName = vi.fn().mockResolvedValue(undefined)
    const { sync } = createAutoRegisterSync(api, { loadByTagName }, { isDefined: () => false })

    const p1 = sync()
    const p2 = sync()
    const p3 = sync()
    expect(p2).toBe(p1)
    expect(p3).toBe(p1)
    releaseFirst()
    await p1

    expect(api.get).toHaveBeenCalledTimes(2)
    expect(loadByTagName).toHaveBeenCalledExactlyOnceWith('kickside-run-state')
  })
})
