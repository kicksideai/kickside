// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { installFailureSentence } from './installFailure.ts'

describe('installFailureSentence', () => {
  it('says what failed by the code of the server', () => {
    expect(installFailureSentence('MIGRATIONS_FAILED')).toBe('Installation failed while updating the database.')
    expect(installFailureSentence('SETUP_APPLY_FAILED')).toBe('The module is installed, but its setup did not finish.')
  })

  it('stays plain when the code is missing or new', () => {
    expect(installFailureSentence()).toBe('Installation failed.')
    expect(installFailureSentence('SOMETHING_ELSE')).toBe('Installation failed.')
  })
})
