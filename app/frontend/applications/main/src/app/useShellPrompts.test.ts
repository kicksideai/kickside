// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { toShellPrompt } from './useShellPrompts'

describe('shell prompts', () => {
  it('opens a contributed workspace route', () => {
    expect(toShellPrompt({ id: 'kickside.first-run:resume_prompt', type: 'ui.prompt', label: 'Finish setup', icon: 'tabler:sparkles', href: '/setup/continue', description: 'Continue setting up this workspace.' }))
      .toEqual({ id: 'kickside.first-run:resume_prompt', label: 'Finish setup', description: 'Continue setting up this workspace.', icon: 'tabler:sparkles', path: '/setup/continue' })
  })

  it('ignores prompts without a label or with a link outside the workspace', () => {
    for (const href of ['https://example.com/setup', '//example.com', 'javascript:alert(1)', '/setup?x=<b>', undefined]) {
      expect(toShellPrompt({ id: 'p', type: 'ui.prompt', label: 'Finish setup', href })).toBeNull()
    }
    expect(toShellPrompt({ id: 'p', type: 'ui.prompt', label: '', href: '/setup' })).toBeNull()
  })
})
