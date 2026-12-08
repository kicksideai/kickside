// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { Policy } from '../types.ts'
import { groupPolicies, holdersOf, intentLabel, moduleTitles } from './permissions.ts'

const catalog: Policy[] = [
  { id: 'kickside.work.templates.security:publish', title: 'Work Templates publishing', surface: 'kickside.work.templates', intent: 'module_management', effect: 'allow' },
  { id: 'kickside.work.templates.security:tool_access', title: 'Work Templates tools', surface: 'kickside.work.templates', intent: 'tool_access', effect: 'allow' },
  { id: 'kickside.work.templates.security:module_access', title: 'Work Templates', surface: 'kickside.work.templates', intent: 'module_access', effect: 'allow' },
  { id: 'kickside.agents.security:module_access', title: 'Agents', surface: 'kickside.agents', intent: 'module_access', effect: 'allow' },
  { id: 'kickside.users.security:module_access', title: 'Users management', surface: 'kickside.users', intent: 'module_management', effect: 'allow' },
]

describe('permission labels', () => {
  it('names each declared intent', () => {
    expect(catalog.map(intentLabel)).toEqual(['Administration', 'Agent tools', 'Member access', 'Member access', 'Administration'])
    expect(intentLabel({ id: 'app.security:admin.all_access', intent: 'root_admin', effect: 'allow' })).toBe('Full access')
    expect(intentLabel({ id: 'app:blocked', intent: 'module_access', effect: 'deny' })).toBe('Blocks')
  })
})

describe('permission groups', () => {
  it('groups permissions by module surface, named by the member access title', () => {
    const groups = groupPolicies(catalog, moduleTitles(catalog))
    expect(groups.map(group => group.title)).toEqual(['Agents', 'Users management', 'Work Templates'])
    expect(groups[2]!.policies.map(policy => policy.title)).toEqual(['Work Templates', 'Work Templates publishing', 'Work Templates tools'])
  })

  it('leads with full access, named by its permission when the catalog has no member access for its surface', () => {
    const root: Policy = { id: 'app.security:admin.all_access', title: 'Full access', surface: 'app.root', intent: 'root_admin', effect: 'allow' }
    const groups = groupPolicies([catalog[3]!, root], moduleTitles(catalog))
    expect(groups.map(group => [group.title, group.policies.length])).toEqual([['Full access', 1], ['Agents', 1]])
  })
})

describe('role holders', () => {
  it('lists the accounts holding a role in name order', () => {
    const accounts = [
      { user_id: '2', email: 'zed@example.test', full_name: 'Zed', security_groups: ['app.security:admin'] },
      { user_id: '1', email: 'amy@example.test', full_name: '', security_groups: ['kickside.security.groups:members', 'app.security:admin'] },
      { user_id: '3', email: 'bot@example.test', full_name: 'Build bot', bot_account: true, security_groups: ['kickside.security.groups:members'] },
    ]
    expect(holdersOf('app.security:admin', accounts).map(holder => holder.user_id)).toEqual(['1', '2'])
    expect(holdersOf('kickside.security.groups:members', accounts)).toEqual([
      { user_id: '1', email: 'amy@example.test', full_name: '', bot_account: undefined },
      { user_id: '3', email: 'bot@example.test', full_name: 'Build bot', bot_account: true },
    ])
    expect(holdersOf('kickside.security.scopes:none', accounts)).toEqual([])
  })
})
