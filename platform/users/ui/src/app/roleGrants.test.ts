// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { grantSummary, grantTitles } from './roleGrants.ts'

it('summarizes full access', () => {
  expect(grantSummary([
    { id: 'app.security:admin.all_access', title: 'Full access', intent: 'root_admin' },
    { id: 'chestor.autocode.security:module_access', title: 'Autocode', intent: 'module_access' },
  ])).toBe('Full access')
})

it('lists a few permissions by title and counts many', () => {
  const modules = ['Agents', 'Automation', 'Blocks', 'Inbox'].map(title => ({ id: title, title, intent: 'module_access' }))
  expect(grantSummary([
    ...modules,
    { id: 'kickside.users.security:module_access', title: 'Users management', intent: 'module_management' },
    { id: 'kickside.work.security:work_tools', title: 'Work tools', intent: 'tool_access' },
  ])).toBe('Member access: 4 modules · Administration: Users management · Agent tools: Work tools')
  expect(grantSummary(modules.slice(0, 2))).toBe('Member access: Agents, Automation')
})

it('says when a role grants nothing', () => {
  expect(grantSummary([])).toBe('No permissions')
})

it('lists every title for the full description', () => {
  expect(grantTitles([{ id: 'a', title: 'Agents' }, { id: 'kickside.x:y' }])).toBe('Agents, kickside.x:y')
})
