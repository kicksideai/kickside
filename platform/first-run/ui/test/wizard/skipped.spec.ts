// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { skippedStore } from '../../src/wizard/skipped.ts'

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

describe('skipped steps', () => {
  it('keeps each signed-in user\'s skips under their own key', () => {
    const storage = memory()
    skippedStore('owner-1', () => storage).write(['branding', 'agent'])
    expect(storage.getItem('kickside.first-run.skipped:owner-1')).toBe('["branding","agent"]')
    expect(skippedStore('owner-1', () => storage).read()).toEqual(['branding', 'agent'])
    expect(skippedStore('owner-2', () => storage).read()).toEqual([])
  })

  it('reads only optional steps from what the browser holds', () => {
    const storage = memory()
    storage.setItem('kickside.first-run.skipped:owner-1', '["models","workspace","bogus","models"]')
    expect(skippedStore('owner-1', () => storage).read()).toEqual(['models'])
    storage.setItem('kickside.first-run.skipped:owner-1', '{not json')
    expect(skippedStore('owner-1', () => storage).read()).toEqual([])
  })

  it('works without storage when the browser refuses it', () => {
    const refused = () => { throw new DOMException('storage is disabled', 'SecurityError') }
    const store = skippedStore('owner-1', refused)
    expect(() => store.write(['branding'])).not.toThrow()
    expect(store.read()).toEqual([])
  })
})
