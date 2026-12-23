// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { boundaryEyebrow, nodeConfigSummary, portTone } from './node-summary'
import type { WfNode } from '../types'

describe('nodeConfigSummary & port semantics', () => {
  it('formats boundary schemas into crisp contract summaries', () => {
    expect(boundaryEyebrow('start')).toBe('Input Contract')
    expect(boundaryEyebrow('finish')).toBe('Success Output')
    expect(boundaryEyebrow('error')).toBe('Error Output')

    const start: WfNode = {
      id: 's', kind: 'start', title: 'Scan Trigger',
      config: { input_schema: { type: 'object', properties: { window: {}, all_kbs: {} } } },
    }
    expect(nodeConfigSummary(start)).toBe('{ window, all_kbs }')
  })

  it('summarizes condition predicates, agent configs, and inbox reviews declaratively', () => {
    expect(nodeConfigSummary({
      id: 'c', kind: 'branch', title: 'Red Flags?', config: { predicate: 'findings.count > 0' },
    })).toBe('IF findings.count > 0')

    expect(nodeConfigSummary({
      id: 'a', kind: 'block', title: 'Screen', ref: 'kickside.agents:block.agent',
      config: { agent_id: 'agents:deal_desk_copilot', model: 'class:balanced', tools: ['a', 'b', 'c'] },
    })).toBe('Deal Desk Copilot · balanced · 3 tools')

    expect(nodeConfigSummary({
      id: 'i', kind: 'block', title: 'Notify', ref: 'kickside.inbox:block.review',
      config: { assignee: 'users:legal_counsel', timeout: '24h' },
    })).toBe('Legal Counsel · SLA 24h')
  })

  it('classifies port tones consistently', () => {
    expect(portTone('failed')).toBe('err')
    expect(portTone('error')).toBe('err')
    expect(portTone('true')).toBe('ok')
    expect(portTone('approve')).toBe('ok')
    expect(portTone('false')).toBe('false')
    expect(portTone('reject')).toBe('reject')
    expect(portTone('', 'start')).toBe('ok')
  })
})
