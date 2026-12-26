// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { api } from '@wippy-fe/proxy'
import Automations from './automations.vue'
import {
  categoryOf, flowSummaryOf, groupAutomations, moduleSourceLabel, runHealthOf, statusBucketOf, toneOf,
} from './automation-presentation-model'
import type { Automation, AutomationType } from './automation-types'

const g = globalThis as any
const HERE = dirname(fileURLToPath(import.meta.url))

if (!customElements.get('wc-overhaul-sync-manage')) {
  customElements.define('wc-overhaul-sync-manage', class extends HTMLElement {})
}
if (!customElements.get('wc-overhaul-rec-manage')) {
  customElements.define('wc-overhaul-rec-manage', class extends HTMLElement {})
}

const TYPES: AutomationType[] = [
  {
    id: 'kickside.sync:sync',
    title: 'Data Sync',
    category: 'data',
    icon: 'tabler:arrows-exchange',
    component: { manage_ui: { tag_name: 'wc-overhaul-sync-manage', base_path: 'sync', entry_point: 'manage.js' } },
    actions: [{ name: 'status' }, { name: 'resync' }, { name: 'pause' }, { name: 'resume' }, { name: 'reconfigure' }],
    controls: [{ name: 'run_now', request_id_required: true }, { name: 'resync', request_id_required: true }],
    public_state_schema: { fields: [{ key: 'when', type: 'text', role: 'subtitle' }] },
  },
  {
    id: 'kickside.automation.recurring:task',
    title: 'Recurring task',
    icon: 'tabler:calendar-repeat',
    component: { manage_ui: { tag_name: 'wc-overhaul-rec-manage', base_path: 'recurring', entry_point: 'manage.js' } },
    actions: [{ name: 'pause' }, { name: 'resume' }, { name: 'reconfigure' }],
    controls: [{ name: 'run_now', request_id_required: true }],
    public_state_schema: { fields: [{ key: 'when', type: 'text', role: 'subtitle' }] },
  },
  {
    id: 'kickside.channel.responder:channel_responder',
    title: 'Channel Responder',
    category: 'connections',
    icon: 'tabler:message-2-bolt',
    actions: [{ name: 'status' }, { name: 'pause' }, { name: 'resume' }],
    public_state_schema: { fields: [{ key: 'channel', type: 'text' }, { key: 'agent', type: 'text' }] },
  },
]

const ROWS: Automation[] = [
  {
    id: 'sync-1',
    type: 'kickside.sync:sync',
    title: 'HubSpot Deals to Revenue Pipeline',
    access_level: 15,
    public_state: {
      enabled: true,
      status: 'failed',
      when: 'Every 15m',
      last_error: 'OAuth token expired (401)',
      flow_summary: { source_label: 'HubSpot Deals', target_label: 'CRM: Revenue Pipeline', target_path: '/crm/revenue' },
      recent_runs: ['ok', 'ok', 'ok', 'ok', 'err'],
    } as any,
  },
  {
    id: 'rec-1',
    type: 'kickside.automation.recurring:task',
    title: 'Check New KB Documents',
    public_state: {
      enabled: true,
      status: 'active',
      when: 'Every 30m',
      flow_summary: { source_label: 'Every 30m', target_label: 'Monitor Pipeline', target_path: '/pipelines/red-flag' },
      recent_runs: ['ok', 'ok', 'ok', 'ok', 'ok'],
    } as any,
  },
  {
    id: 'ch-1',
    type: 'kickside.channel.responder:channel_responder',
    title: 'Slack Ops Triage',
    public_state: {
      enabled: false,
      status: 'paused',
      channel: 'Slack #ops',
      agent: 'Ops Copilot',
    } as any,
  },
]

describe('automation-presentation-model', () => {
  it('classifies categories, buckets, tones, and module source badges cleanly', () => {
    expect(categoryOf(ROWS[0], TYPES[0])).toBe('sync')
    expect(categoryOf(ROWS[1], TYPES[1])).toBe('scheduled')
    expect(categoryOf(ROWS[2], TYPES[2])).toBe('channel')
    expect(categoryOf({ id: 'w1', type: 'acme.webhooks:hook' })).toBe('event')

    expect(statusBucketOf('warn')).toBe('failing')
    expect(statusBucketOf('off')).toBe('paused')
    expect(statusBucketOf('on')).toBe('active')
    expect(statusBucketOf('live')).toBe('active')

    expect(toneOf('sync', 'on')).toBe('info')
    expect(toneOf('channel', 'on')).toBe('help')
    expect(toneOf('scheduled', 'off')).toBe('muted')

    expect(moduleSourceLabel(TYPES[0])).toBe('Data Sync module')
    expect(moduleSourceLabel(TYPES[2])).toBe('Channels module')
    expect(moduleSourceLabel(undefined)).toBe('Automation module')
  })

  it('extracts safe flow summaries and rejects unsafe URL schemes', () => {
    expect(flowSummaryOf(ROWS[0], 'Every 15m')).toEqual({
      source: 'HubSpot Deals',
      target: 'CRM: Revenue Pipeline',
      targetPath: '/crm/revenue',
    })
    expect(flowSummaryOf(ROWS[2], '')).toEqual({
      source: 'Slack #ops',
      target: 'Agent: Ops Copilot',
      targetPath: undefined,
    })
    expect(flowSummaryOf({
      id: 'x',
      public_state: {
        flow_summary: { source_label: 'A', target_label: 'B', target_path: 'javascript:alert(1)' },
      } as any,
    }, '')).toEqual({ source: 'A', target: 'B', targetPath: undefined })
  })

  it('produces honest sparklines and never fabricates history for never-run rows', () => {
    expect(runHealthOf(ROWS[0], { kind: 'warn', label: 'Failing' })).toEqual({
      dots: ['ok', 'ok', 'ok', 'ok', 'err'],
      label: '4/5 ok',
    })
    expect(runHealthOf({ id: 'fresh', public_state: { enabled: true, status: 'active' } }, { kind: 'on', label: 'Active' })).toBeNull()
  })

  it('pins failing rows into Needs Attention ahead of category groups', () => {
    const groups = groupAutomations(
      ROWS,
      a => (a.id === 'sync-1' ? { kind: 'warn', label: 'Failed' } : { kind: 'on', label: 'Active' }),
      a => categoryOf(a, TYPES.find(t => t.id === a.type)),
    )
    expect(groups.map(grp => grp.key)).toEqual(['failing', 'scheduled', 'channel'])
    expect(groups[0].showKindChip).toBe(true)
    expect(groups[1].showKindChip).toBe(false)
  })
})

describe('Automations overhaul surface & unified manage drawer', () => {
  beforeEach(() => {
    ;(api.post as any).mockClear()
    g.__realtime__ = { on: vi.fn(() => vi.fn()) }
    g.__props__ = { config: {} }
    g.__emitted__ = []
    g.__api__ = {
      '/automations/types': { success: true, types: TYPES },
      '/api/v1/automations': { success: true, automations: ROWS.map(r => ({ ...r, public_state: { ...r.public_state } })) },
      '/api/v1/automations/rec-1/actions/run_now': { success: true, result: { state: 'succeeded' } },
    }
  })

  it('mounts zero manage_ui web components on list paint and supports category, status, and flow search filtering', async () => {
    const w = mount(Automations)
    await flushPromises()

    // Zero module manage_ui WCs mounted during list render.
    expect(w.element.querySelector('wc-overhaul-sync-manage')).toBeNull()
    expect(w.element.querySelector('wc-overhaul-rec-manage')).toBeNull()

    expect(w.get('[data-testid="automations-count"]').text()).toBe('3')
    expect(w.find('[data-testid="needs-attention-banner"]').exists()).toBe(true)
    expect(w.find('[data-testid="group-failing"]').exists()).toBe(true)
    expect(w.find('[data-testid="group-scheduled"]').exists()).toBe(true)
    expect(w.find('[data-testid="group-channel"]').exists()).toBe(true)

    // Filter by category tab.
    await w.get('[data-testid="cat-tab-scheduled"]').trigger('click')
    expect(w.findAll('.kx-row')).toHaveLength(1)
    expect(w.text()).toContain('Check New KB Documents')

    // Filter by status dropdown.
    await w.get('[data-testid="cat-tab-all"]').trigger('click')
    await w.get('[data-testid="status-filter-trigger"]').trigger('click')
    await w.get('[data-testid="status-opt-paused"]').trigger('click')
    expect(w.findAll('.kx-row')).toHaveLength(1)
    expect(w.text()).toContain('Slack Ops Triage')

    // Search matches target flow label and Reset filters restores all rows.
    await w.get('.kx-search-input').setValue('nonexistent-xyz')
    expect(w.findAll('.kx-row')).toHaveLength(0)
    await w.findAll('button').find(b => b.text() === 'Reset filters')!.trigger('click')
    expect(w.findAll('.kx-row')).toHaveLength(3)

    w.unmount()
  })

  it('collapses groups, fires direct Run now from the row, and navigates on flow target click', async () => {
    const w = mount(Automations)
    await flushPromises()

    // Direct Run now button on the active scheduled row.
    const recRow = w.find('[data-testid="group-scheduled"] .kx-row')
    const runBtn = recRow.get('[data-testid="row-run-now"]')
    await runBtn.trigger('click')
    await flushPromises()
    expect((api.post as any).mock.calls.some((c: any[]) => c[0] === '/api/v1/automations/rec-1/actions/run_now')).toBe(true)

    // Clicking target link does not open the detail drawer.
    await recRow.get('.kx-flow-target.is-link').trigger('click')
    expect(w.find('[data-testid="detail-drawer"]').exists()).toBe(false)

    // Collapsing a group hides its rows cleanly.
    await w.get('[data-testid="group-scheduled"] .kx-group-head').trigger('click')
    expect(w.findAll('[data-testid="group-scheduled"] .kx-row')).toHaveLength(0)

    w.unmount()
  })

  it('opens the unified manage drawer directly on Config from Inspect & Fix without duplicate footer save controls', async () => {
    const w = mount(Automations)
    await flushPromises()

    await w.get('[data-testid="attn-inspect"]').trigger('click')
    await flushPromises()

    expect(w.find('.kx-modal-manage').exists()).toBe(false)
    const config = w.get('[data-testid="drawer-config"]')
    const manageEl = config.element.querySelector('wc-overhaul-sync-manage') as HTMLElement | null
    expect(manageEl).toBeTruthy()
    expect(JSON.parse(manageEl!.getAttribute('config') || '{}').id).toBe('sync-1')

    // Execution Identity card renders for ADMIN access_level.
    expect(w.find('[data-testid="drawer-execution-identity"]').exists()).toBe(true)

    // The drawer footer does not render a duplicate Save changes button alongside the module card's own Save button.
    expect(w.find('[data-testid="drawer-save"]').exists()).toBe(false)

    // Switching back to Overview and choosing Reconfigure from the drawer menu returns to Config reliably.
    await w.get('[data-testid="drawer-tab-overview"]').trigger('click')
    await flushPromises()
    expect(w.find('[data-testid="drawer-config"]').exists()).toBe(false)

    await w.get('[data-testid="detail-drawer"] button[aria-label="More actions for HubSpot Deals to Revenue Pipeline"]').trigger('click')
    await flushPromises()
    await w.get('button[aria-label="Edit HubSpot Deals to Revenue Pipeline"]').trigger('click')
    await flushPromises()
    expect(w.find('[data-testid="drawer-config"]').exists()).toBe(true)

    // Pressing Escape closes the drawer.
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }))
    await flushPromises()
    expect(w.find('[data-testid="detail-drawer"]').exists()).toBe(false)

    w.unmount()
  })
})

describe('Automations CSS theme & contrast token contract', () => {
  it('uses only @wippy-fe/theme and @kickside/ui-kit tokens without hardcoded colors or raw severity text colors', () => {
    const css = readFileSync(join(HERE, '../styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    expect(css).not.toMatch(/#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(/i)
    expect(css).not.toContain('.kx-modal-manage')
    // Never apply raw --p-success / --p-info / --p-warn / --p-danger directly on `color:` — use --kx-ink-*!
    expect(css).not.toMatch(/(?<![\w-])color:\s*var\(--p-(?:success|info|warn|danger)-/)
  })
})
