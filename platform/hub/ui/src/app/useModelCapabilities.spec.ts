// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { useModelCapabilities } from './useModelCapabilities.ts'

describe('model capabilities', () => {
  it('reports a capability nobody answers for as unavailable', () => {
    const model = useModelCapabilities(() => {})
    model.request(['vision'])
    expect(model.capabilities.value).toEqual({ vision: false })
  })

  it('takes the host answer for each requested capability', async () => {
    const model = useModelCapabilities((_event, payload) => {
      payload.accept()
      queueMicrotask(() => payload.respond({ vision: true, audio: true }))
    })
    model.request(['vision', 'vision'])
    expect(model.capabilities.value).toEqual({})
    await Promise.resolve()
    expect(model.capabilities.value).toEqual({ vision: true })
  })
})
