// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { activeNavLabel } from './navTitle'

const items = [
  { label: 'Dashboard', path: '/' },
  { label: 'Workspace', path: '/workspace' },
  { label: 'System', path: '/system' },
  { label: 'Models', path: '/system/models' },
]

describe('activeNavLabel', () => {
  it('names the menu entry of the current page', () => {
    expect(activeNavLabel(items, '/workspace')).toBe('Workspace')
    expect(activeNavLabel(items, '/workspace/entry-1')).toBe('Workspace')
    expect(activeNavLabel(items, '/')).toBe('Dashboard')
  })

  it('prefers the deepest matching entry', () => {
    expect(activeNavLabel(items, '/system/models/x')).toBe('Models')
    expect(activeNavLabel(items, '/system/users')).toBe('System')
  })

  it('is empty when no entry matches', () => {
    expect(activeNavLabel(items, '/elsewhere')).toBe('')
  })
})
