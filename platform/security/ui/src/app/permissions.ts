// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Policy } from '../types.ts'

// Labels for the intents a module declares on its public policies.
export const INTENT_LABELS: Record<string, string> = {
  root_admin: 'Full access',
  module_access: 'Member access',
  module_management: 'Administration',
  tool_access: 'Agent tools',
}

const INTENT_ORDER = ['root_admin', 'module_access', 'module_management', 'tool_access']

export function intentLabel(policy: Policy): string {
  if (policy.effect === 'deny') return 'Blocks'
  if (policy.grants?.administrative && policy.intent !== 'root_admin') return 'Administration'
  return (policy.intent && INTENT_LABELS[policy.intent]) || 'Allows'
}

export interface PolicyGroup {
  surface: string
  title: string
  policies: Policy[]
}

function intentRank(policy: Policy): number {
  const rank = INTENT_ORDER.indexOf(policy.intent ?? '')
  return rank === -1 ? INTENT_ORDER.length : rank
}

export function policyTitle(policy: Policy): string {
  if (policy.title?.trim() && policy.title !== policy.id) return policy.title
  if (policy.available === false) return 'Unavailable permission'
  return policy.module || 'Permission'
}

export function grantSummary(policy: Policy): string {
  const counts = policy.grants?.counts
  if (!counts) return policy.intent === 'root_admin' ? 'Full administrative access' : ''
  const parts: string[] = []
  if (counts.endpoints) {
    const split = [counts.view && `${counts.view} view`, counts.change && `${counts.change} change`].filter(Boolean).join(', ')
    parts.push(`${counts.endpoints} ${counts.endpoints === 1 ? 'endpoint' : 'endpoints'} (${split})`)
  }
  if (counts.other) parts.push(`${counts.other} ${counts.other === 1 ? 'other action' : 'other actions'}`)
  const restricted = counts.restricted + counts.other_restricted
  if (restricted) parts.push(`${restricted} ${restricted === 1 ? 'restriction' : 'restrictions'}`)
  return parts.join(' · ') || (policy.grants?.incomplete ? 'Grant information incomplete' : 'No grants declared')
}

// The module a surface belongs to is named by the title of its member-access
// policy; a surface without one is named by its first permission.
export function moduleTitles(catalog: Policy[]): Map<string, string> {
  const titles = new Map<string, string>()
  for (const policy of catalog) {
    if (policy.surface && policy.intent === 'module_access' && !titles.has(policy.surface)) titles.set(policy.surface, policy.module || policyTitle(policy))
  }
  return titles
}

export function groupPolicies(policies: Policy[], titles: Map<string, string>): PolicyGroup[] {
  const groups = new Map<string, Policy[]>()
  for (const policy of policies) {
    const surface = policy.surface ?? ''
    const members = groups.get(surface)
    if (members) members.push(policy)
    else groups.set(surface, [policy])
  }
  const out: PolicyGroup[] = []
  for (const [surface, members] of groups) {
    members.sort((a, b) => intentRank(a) - intentRank(b) || policyTitle(a).localeCompare(policyTitle(b)) || a.id.localeCompare(b.id))
    out.push({ surface, title: members[0]?.module || titles.get(surface) || policyTitle(members[0]!), policies: members })
  }
  // A role's full access leads; modules follow by name.
  const lead = (group: PolicyGroup) => (intentRank(group.policies[0]!) === 0 ? 0 : 1)
  return out.sort((a, b) => lead(a) - lead(b) || a.title.localeCompare(b.title) || a.surface.localeCompare(b.surface))
}
