// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { useModelCapabilities } from './useModelCapabilities.ts'

describe('model capabilities', () => {
  it('reports a capability nobody answers for as unchecked', () => {
    const model = useModelCapabilities(() => {})
    model.request(['vision'])
    expect(model.capabilities.value).toEqual({ vision: null })
  })

  it('reports a timed-out check separately from a zero count', () => {
    vi.useFakeTimers()
    try {
      const model = useModelCapabilities((_event, payload) => payload.accept())
      model.request(['vision'])
      vi.advanceTimersByTime(8000)
      expect(model.capabilities.value).toEqual({ vision: null })
    } finally {
      vi.useRealTimers()
    }
  })

  it('takes the host answer for each requested capability', async () => {
    const model = useModelCapabilities((_event, payload) => {
      payload.accept()
      queueMicrotask(() => payload.respond({ vision: true, audio: false }))
    })
    model.request(['vision', 'vision', 'audio', 'text'])
    expect(model.capabilities.value).toEqual({})
    await Promise.resolve()
    expect(model.capabilities.value).toEqual({ vision: true, audio: false, text: null })
  })
})
