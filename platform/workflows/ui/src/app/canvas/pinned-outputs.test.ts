// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { loadPinnedOutputs, persistPinnedOutputs } from './pinned-outputs'

describe('pinned-outputs draft store', () => {
  it('persists, reloads, and clears pinned test outputs per workflow', () => {
    persistPinnedOutputs('wf-pin-1', { agent: { high_or_critical: 2 } })
    expect(loadPinnedOutputs('wf-pin-1')).toEqual({ agent: { high_or_critical: 2 } })
    expect(loadPinnedOutputs('wf-other')).toEqual({})

    persistPinnedOutputs('wf-pin-1', {})
    expect(loadPinnedOutputs('wf-pin-1')).toEqual({})
  })
})
