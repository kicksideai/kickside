// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { statusLabel } from './labels'

describe('The word for where an item stands', () => {
  it('is the status of the item', () => {
    expect(statusLabel({ status: 'approved' })).toBe('Approved')
    expect(statusLabel({ status: 'resolved', metadata: {} })).toBe('Resolved')
  })

  it('is the closing note\'s word when the producer closed the item with one', () => {
    expect(statusLabel({ status: 'resolved', metadata: { status_label: 'Expired' } })).toBe('Expired')
    expect(statusLabel({ status: 'resolved', metadata: { status_label: ' Already\n answered ' } })).toBe('Already answered')
  })

  it('ignores the word while the item waits and one that carries no text', () => {
    expect(statusLabel({ status: 'pending', metadata: { status_label: 'Expired' } })).toBe('Pending')
    expect(statusLabel({ status: 'resolved', metadata: { status_label: '  ' } })).toBe('Resolved')
    expect(statusLabel({ status: 'resolved', metadata: { status_label: 3 } })).toBe('Resolved')
  })
})
