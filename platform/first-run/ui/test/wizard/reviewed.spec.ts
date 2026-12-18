// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { reviewedStore } from '../../src/wizard/reviewed.ts'

function memory(): Storage {
  const rows = new Map<string, string>()
  return {
    get length() { return rows.size },
    clear: () => rows.clear(),
    getItem: key => rows.get(key) ?? null,
    key: index => [...rows.keys()][index] ?? null,
    removeItem: key => { rows.delete(key) },
    setItem: (key, value) => { rows.set(key, value) },
  }
}

describe('reviewed modules', () => {
  it("keeps each signed-in user's answer under their own key", () => {
    const storage = memory()
    expect(reviewedStore('owner-1', () => storage).read()).toBe(false)
    reviewedStore('owner-1', () => storage).write()
    expect(storage.getItem('kickside.first-run.skipped:owner-1')).toBe('["instruments"]')
    expect(reviewedStore('owner-1', () => storage).read()).toBe(true)
    expect(reviewedStore('owner-2', () => storage).read()).toBe(false)
  })

  it('keeps what an earlier setup stored for the same user', () => {
    const storage = memory()
    storage.setItem('kickside.first-run.skipped:owner-1', '["branding"]')
    reviewedStore('owner-1', () => storage).write()
    expect(storage.getItem('kickside.first-run.skipped:owner-1')).toBe('["branding","instruments"]')
  })

  it('reads an unreadable value as not reviewed', () => {
    const storage = memory()
    storage.setItem('kickside.first-run.skipped:owner-1', '{not json')
    expect(reviewedStore('owner-1', () => storage).read()).toBe(false)
  })

  it('works without storage when the browser refuses it', () => {
    const refused = () => { throw new DOMException('storage is disabled', 'SecurityError') }
    const store = reviewedStore('owner-1', refused)
    expect(store.read()).toBe(false)
    expect(() => store.write()).not.toThrow()
    expect(store.read()).toBe(true)
  })
})
