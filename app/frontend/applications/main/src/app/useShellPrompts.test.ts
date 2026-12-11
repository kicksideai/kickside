// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { toShellPrompt } from './useShellPrompts'

const format = (path: string) => `http://localhost:8085${path}`

describe('shell prompts', () => {
  it('opens a contributed same-origin page at the instance address', () => {
    expect(toShellPrompt({ id: 'kickside.first-run:resume_prompt', type: 'ui.prompt', label: 'Finish setup', icon: 'tabler:sparkles', href: '/setup', description: 'Continue setting up this workspace.' }, format))
      .toEqual({ id: 'kickside.first-run:resume_prompt', label: 'Finish setup', description: 'Continue setting up this workspace.', icon: 'tabler:sparkles', url: 'http://localhost:8085/setup' })
  })

  it('ignores prompts without a label or with a link outside the instance', () => {
    for (const href of ['https://example.com/setup', '//example.com', 'javascript:alert(1)', '/setup?x=<b>', undefined]) {
      expect(toShellPrompt({ id: 'p', type: 'ui.prompt', label: 'Finish setup', href }, format)).toBeNull()
    }
    expect(toShellPrompt({ id: 'p', type: 'ui.prompt', label: '', href: '/setup' }, format)).toBeNull()
  })
})
