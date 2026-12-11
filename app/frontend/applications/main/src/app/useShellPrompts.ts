// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed } from 'vue'
import { useContributions, type Contribution } from '../composables/useContributions'

// A non-blocking prompt a module contributes while it has something for the
// user to finish, such as setup. Its path is a workspace route the host owns,
// such as a module's page, so the shell opens it through host navigation.
export interface ShellPrompt {
  id: string
  label: string
  description: string
  icon: string
  path: string
}

export const PROMPT_TYPE = 'ui.prompt'
const SAME_ORIGIN_PATH = /^\/[A-Za-z0-9/_.~-]*$/

export function toShellPrompt(entry: Contribution): ShellPrompt | null {
  const href = typeof entry.href === 'string' ? entry.href : ''
  if (!entry.label || !SAME_ORIGIN_PATH.test(href) || href.startsWith('//')) return null
  return {
    id: entry.id,
    label: entry.label,
    description: typeof entry.description === 'string' ? entry.description : '',
    icon: entry.icon || 'tabler:sparkles',
    path: href,
  }
}

export function useShellPrompts() {
  const contributions = useContributions()
  const prompts = computed(() => contributions.get(PROMPT_TYPE)
    .map(entry => toShellPrompt(entry))
    .filter((prompt): prompt is ShellPrompt => prompt !== null)
    .sort((a, b) => a.id.localeCompare(b.id)))
  return {
    prompts,
    load: (force = false) => contributions.load([PROMPT_TYPE], force),
  }
}
