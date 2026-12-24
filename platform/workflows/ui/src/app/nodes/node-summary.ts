// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Pure declarative canvas card summaries and port tone semantics.
// Canvas cards NEVER mount heavy module Web Components; they derive a crisp
// 1-line summary directly from the node's config, interface schema, and catalog metadata.

import type { WfNode } from '../types'
import { isCombineKind } from './combine-node'
import { isForEachKind } from './for-each-node'
import { schemaSummary } from '../domain/schema-policy'

export type PortTone = 'ok' | 'false' | 'reject' | 'err' | 'default'

export function portTone(portId: string | undefined, boundaryRole?: 'start' | 'finish' | 'error'): PortTone {
  if (boundaryRole === 'start') return 'ok'
  const id = (portId || '').toLowerCase()
  if (id === 'failed' || id === 'error') return 'err'
  if (id === 'false' || id === 'no') return 'false'
  if (id === 'reject' || id === 'rejected' || id === 'declined' || id === 'timeout' || id === 'timed_out') return 'reject'
  if (id === 'true' || id === 'yes' || id === 'approve' || id === 'approved' || id === 'result' || id === 'done' || id === 'out' || id === '') return 'ok'
  return 'default'
}

export function boundaryEyebrow(role: 'start' | 'finish' | 'error' | undefined): string | null {
  if (role === 'start') return 'Input Contract'
  if (role === 'finish') return 'Success Output'
  if (role === 'error') return 'Error Output'
  return null
}

function asRecord(v: unknown): Record<string, unknown> {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
}

function schemaKeysSummary(schema: unknown, fallback: string): string {
  const s = asRecord(schema)
  const props = asRecord(s.properties)
  const keys = Object.keys(props)
  if (!keys.length) return fallback
  const shown = keys.slice(0, 4).join(', ')
  return keys.length > 4 ? `{ ${shown}, +${keys.length - 4} }` : `{ ${shown} }`
}

function shortId(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  const afterColon = trimmed.includes(':') ? trimmed.slice(trimmed.lastIndexOf(':') + 1) : trimmed
  return afterColon
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
}

function compactScalar(value: unknown): string {
  if (typeof value === 'string') {
    const line = value.trim().split('\n')[0]?.trim() || ''
    return line.length > 36 ? `${line.slice(0, 35)}…` : line
  }
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return `${value.length} item${value.length === 1 ? '' : 's'}`
  return ''
}

export function nodeConfigSummary(node: WfNode, boundFlow = false): string | undefined {
  const cfg = asRecord(node.config)

  if (node.kind === 'start') {
    return schemaKeysSummary(cfg.input_schema ?? node.input_schema, 'No input fields')
  }
  if (node.kind === 'finish') {
    return schemaKeysSummary(cfg.output_schema ?? node.output_schema, 'Pass-through output')
  }
  if (node.kind === 'error') {
    return schemaKeysSummary(cfg.error_schema ?? node.error_schema, '{ code, message }')
  }

  if (node.kind === 'branch') {
    const pred = typeof cfg.predicate === 'string' ? cfg.predicate.trim()
      : typeof cfg.expression === 'string' ? cfg.expression.trim() : ''
    return pred ? `IF ${pred}` : 'Configure condition'
  }

  if (node.kind === 'cycle') {
    const pred = typeof cfg.predicate === 'string' ? cfg.predicate.trim() : ''
    return pred ? `WHILE ${pred}` : 'Loop while condition holds'
  }

  if (isForEachKind(node.kind)) {
    const items = typeof cfg.items === 'string' ? cfg.items.trim() : ''
    return items ? `EACH ${items}` : 'Iterate over items'
  }

  if (isCombineKind(node.kind)) {
    return cfg.mode === 'first_wins' ? 'First path wins' : 'Wait for all paths'
  }

  if (boundFlow) {
    const child = node.child_interface
    const input = child?.input_schema ?? node.input_schema
    const output = child?.output_schema ?? node.output_schema
    if (input != null || output != null) return `${schemaSummary(input)} → ${schemaSummary(output)}`
    return undefined
  }

  if (node.kind === 'block') {
    // Agent block summary: Agent · model · N tools
    const parts: string[] = []
    if (typeof cfg.agent_id === 'string' && cfg.agent_id.trim()) {
      parts.push(shortId(cfg.agent_id))
    } else if (typeof cfg.name === 'string' && cfg.name.trim()) {
      parts.push(cfg.name.trim())
    }
    if (typeof cfg.model === 'string' && cfg.model.trim()) {
      const m = cfg.model.trim().replace(/^class:/, '')
      parts.push(m)
    }
    if (Array.isArray(cfg.tools) && cfg.tools.length) {
      parts.push(`${cfg.tools.length} tool${cfg.tools.length === 1 ? '' : 's'}`)
    }
    if (parts.length) return parts.join(' · ')

    // Inbox review block summary
    if (node.ref === 'kickside.inbox:block.review') {
      const reviewParts: string[] = []
      if (typeof cfg.assignee === 'string' && cfg.assignee.trim()) reviewParts.push(shortId(cfg.assignee))
      else reviewParts.push('Flow runner')
      if (typeof cfg.priority === 'string' && cfg.priority.trim()) reviewParts.push(cfg.priority.trim())
      if (typeof cfg.timeout === 'string' && cfg.timeout.trim()) reviewParts.push(`SLA ${cfg.timeout.trim()}`)
      return reviewParts.join(' · ')
    }

    // Code / expression / query / prompt preview
    for (const key of ['code', 'script', 'expression', 'query', 'prompt', 'instructions']) {
      const raw = cfg[key]
      if (typeof raw === 'string' && raw.trim()) {
        return compactScalar(raw)
      }
    }

    // Generic concise key: value pairs from config
    const pairs: string[] = []
    for (const [k, v] of Object.entries(cfg)) {
      if (v == null || v === '' || typeof v === 'object') continue
      const formatted = compactScalar(v)
      if (!formatted) continue
      pairs.push(`${k}: ${formatted}`)
      if (pairs.length >= 2) break
    }
    if (pairs.length) return pairs.join(' · ')
  }

  return undefined
}
