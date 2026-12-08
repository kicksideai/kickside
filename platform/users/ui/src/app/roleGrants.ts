// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A permission a role gives its holders, as listed by the security scope catalog.
export interface RoleGrant {
  id: string
  title?: string
  intent?: string
}

const SECTIONS: Array<{ intent: string, label: string, unit: string }> = [
  { intent: 'module_access', label: 'Member access', unit: 'modules' },
  { intent: 'module_management', label: 'Administration', unit: 'areas' },
  { intent: 'tool_access', label: 'Agent tools', unit: 'tool sets' },
]
const LISTED = 3

// grantSummary describes a role's permissions in one line: the titles of a few,
// or their count per kind.
export function grantSummary(grants: RoleGrant[]): string {
  if (grants.some(grant => grant.intent === 'root_admin')) return 'Full access'
  const parts: string[] = []
  for (const section of SECTIONS) {
    const titles = grants.filter(grant => grant.intent === section.intent).map(grant => grant.title || grant.id)
    if (!titles.length) continue
    parts.push(`${section.label}: ${titles.length > LISTED ? `${titles.length} ${section.unit}` : titles.join(', ')}`)
  }
  return parts.length ? parts.join(' · ') : 'No permissions'
}

export function grantTitles(grants: RoleGrant[]): string {
  return grants.map(grant => grant.title || grant.id).join(', ')
}
