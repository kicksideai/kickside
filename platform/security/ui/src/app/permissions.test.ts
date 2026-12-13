// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import type { Policy } from '../types.ts'
import { endpointLabel, grantCounters, grantNote, groupPolicies, intentLabel, moduleTitles } from './permissions.ts'
import { useSecurityApi } from './useSecurityApi'

vi.mock('@wippy-fe/proxy', () => ({ api: { get: vi.fn() } }))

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

describe('grant summaries', () => {
  const counts = { endpoints: 0, view: 0, change: 0, other: 0, restricted: 0, other_restricted: 0 }
  const withCounts = (extra: Partial<typeof counts>): Policy => ({ id: 'app:p', grants: { administrative: false, incomplete: false, counts: { ...counts, ...extra } } })

  it('counts view, change and blocked endpoints, omitting empty kinds', () => {
    expect(grantCounters(withCounts({ endpoints: 4, view: 1, change: 3, restricted: 1, other_restricted: 1 })).map(c => [c.label, c.count]))
      .toEqual([['View', 1], ['Change', 3], ['Blocks', 2]])
    expect(grantCounters(withCounts({ endpoints: 2, view: 2 })).map(c => c.label)).toEqual(['View'])
  })

  it('describes a permission that reaches no endpoint', () => {
    expect(grantNote(withCounts({ other: 4 }))).toBe('Behind-the-scenes access only')
    expect(grantNote(withCounts({}))).toBe('Grants nothing')
    expect(grantNote(withCounts({ endpoints: 1, view: 1 }))).toBe('')
    expect(grantNote({ id: 'app:root', intent: 'root_admin' })).toBe('Full administrative access')
  })

  it('labels an endpoint by its declared title, then its comment', () => {
    const endpoint = { id: 'app:e', method: 'GET', path: '/e', conditional: false }
    expect(endpointLabel({ ...endpoint, title: 'Open', comment: 'Opens' })).toBe('Open')
    expect(endpointLabel({ ...endpoint, comment: 'Opens' })).toBe('Opens')
    expect(endpointLabel({ ...endpoint, title: ' ' })).toBeUndefined()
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

describe('security catalog loading', () => {
  it('loads the role and permission catalogs without requesting accounts', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: { scopes: [], policies: [] } } as Awaited<ReturnType<typeof api.get>>)
    await useSecurityApi().load()
    expect(api.get).toHaveBeenCalledTimes(2)
    expect(api.get).toHaveBeenNthCalledWith(1, '/api/v1/security/scopes?view=permissions&include_unavailable=true')
    expect(api.get).toHaveBeenNthCalledWith(2, '/api/v1/security/policies?assignable=true')
  })
})
