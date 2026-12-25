// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'

vi.unmock('@iconify/vue')
import { getIcon } from '@iconify/vue'
import { KUBERNETES_ICON_NAME, registerConnectionIcons } from './icons'

describe('connection icons', () => {
  it('registers tabler:brand-kubernetes locally for offline rendering', () => {
    registerConnectionIcons()
    const icon = getIcon(KUBERNETES_ICON_NAME)
    expect(icon).not.toBeNull()
    expect(icon?.width).toBe(24)
    expect(icon?.height).toBe(24)
    expect(icon?.body).toContain('currentColor')
  })
})
