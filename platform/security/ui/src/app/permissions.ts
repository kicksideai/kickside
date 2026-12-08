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

function titleOf(policy: Policy): string {
  return policy.title || policy.id
}

// The module a surface belongs to is named by the title of its member-access
// policy; a surface without one is named by its first permission.
export function moduleTitles(catalog: Policy[]): Map<string, string> {
  const titles = new Map<string, string>()
  for (const policy of catalog) {
    if (policy.surface && policy.intent === 'module_access' && !titles.has(policy.surface)) titles.set(policy.surface, titleOf(policy))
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
    members.sort((a, b) => intentRank(a) - intentRank(b) || titleOf(a).localeCompare(titleOf(b)) || a.id.localeCompare(b.id))
    out.push({ surface, title: titles.get(surface) ?? titleOf(members[0]!), policies: members })
  }
  // A role's full access leads; modules follow by name.
  const lead = (group: PolicyGroup) => (intentRank(group.policies[0]!) === 0 ? 0 : 1)
  return out.sort((a, b) => lead(a) - lead(b) || a.title.localeCompare(b.title) || a.surface.localeCompare(b.surface))
}

export interface Holder {
  user_id: string
  email: string
  full_name: string
  bot_account?: boolean
}

export interface Account extends Holder {
  security_groups?: string[]
}

export function holdersOf(roleId: string, accounts: Account[]): Holder[] {
  return accounts
    .filter(account => account.security_groups?.includes(roleId))
    .map(({ user_id, email, full_name, bot_account }) => ({ user_id, email, full_name, bot_account }))
    .sort((a, b) => (a.full_name || a.email).localeCompare(b.full_name || b.email) || a.user_id.localeCompare(b.user_id))
}
