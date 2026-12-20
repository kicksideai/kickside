// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { EndpointGrant, GrantAction, Policy } from '../types.ts'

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
  // A stored permission whose module is gone keeps only its id.
  if (policy.available === false) return policy.id
  return policy.module || 'Permission'
}

export interface GrantCounter {
  key: 'view' | 'change' | 'blocks'
  label: string
  count: number
  icon: string
}

// What a permission lets a person do, counted by the endpoints it reaches.
export function grantCounters(policy: Policy): GrantCounter[] {
  const counts = policy.grants?.counts
  if (!counts) return []
  const counters: GrantCounter[] = [
    { key: 'view', label: 'View', count: counts.view, icon: 'tabler:eye' },
    { key: 'change', label: 'Change', count: counts.change, icon: 'tabler:pencil' },
    { key: 'blocks', label: 'Blocks', count: counts.restricted + counts.other_restricted, icon: 'tabler:ban' },
  ]
  return counters.filter(counter => counter.count > 0)
}

// The line shown in place of counters when a permission reaches no endpoint.
export function grantNote(policy: Policy): string {
  const grants = policy.grants
  if (!grants) return policy.intent === 'root_admin' ? 'Full administrative access' : ''
  if (grants.counts.endpoints || grants.counts.restricted || grants.counts.other_restricted) return ''
  if (grants.counts.other) return 'Behind-the-scenes access only'
  return grants.incomplete ? 'Details incomplete' : 'Grants nothing'
}

export function endpointLabel(endpoint: EndpointGrant): string | undefined {
  return endpoint.title?.trim() || endpoint.comment?.trim() || undefined
}

// Runtime action families, named for the person reading the grant.
const ACTION_KINDS: Record<string, string> = {
  access: 'Resource access',
  contract: 'Contracts',
  env: 'Environment variables',
  funcs: 'Functions',
  process: 'Processes',
  registry: 'Registry entries',
}

export interface ServiceGroup {
  kind: string
  label: string
  effect: 'allow' | 'deny'
  verbs: string[]
  resources: number
  actions: GrantAction[]
}

// Non-endpoint grants grouped by action family, allowed before blocked.
export function serviceGroups(policy: Policy): ServiceGroup[] {
  const groups = new Map<string, ServiceGroup>()
  const resources = new Map<string, Set<string>>()
  for (const action of policy.grants?.other ?? []) {
    const key = `${action.effect}:${action.kind}`
    let group = groups.get(key)
    if (!group) {
      const label = ACTION_KINDS[action.kind] ?? action.kind.charAt(0).toUpperCase() + action.kind.slice(1)
      group = { kind: action.kind, label, effect: action.effect, verbs: [], resources: 0, actions: [] }
      groups.set(key, group)
      resources.set(key, new Set())
    }
    const ids = resources.get(key)!
    for (const resource of action.resources) ids.add(resource.id)
    group.verbs.push(action.action.slice(action.action.indexOf('.') + 1))
    group.actions.push(action)
    group.resources = ids.size
  }
  return [...groups.values()]
    .sort((a, b) => Number(a.effect === 'deny') - Number(b.effect === 'deny') || a.label.localeCompare(b.label))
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
