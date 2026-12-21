// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import css from './styles.css?raw'

describe('Connection theme tokens', () => {
  it('uses the canonical warn token family', () => {
    expect(css).not.toMatch(/--p-(?:yellow|warning)-/)
    expect(css).toContain('--p-warn-500')
  })
})
