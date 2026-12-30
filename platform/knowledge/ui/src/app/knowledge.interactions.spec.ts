// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { api, on } from '@wippy-fe/proxy'
import Knowledge from './knowledge.vue'
import KbDialog from './KbDialog.vue'
import Onboard from './Onboard.vue'
beforeEach(() => {
  ;(globalThis as any).__props__ = { config: {} }
  ;(globalThis as any).__realtimeHandlers__ = []
  ;(globalThis as any).__api__ = {
    '/knowledge/list': { success: true, items: [
      { id: 'kb1', name: 'Docs KB', kb_type: 'document', document_count: 3, access_level: 3 },
      { id: 'kb2', name: 'Wiki KB', kb_type: 'wiki' },
    ] },
    '/knowledge/models': { success: true, models: [{ id: 'm', name: 'Embed' }] },
    '/knowledge/engines': { success: true, engines: [
      {
        kb_type: 'document',
        label: 'Document',
        description: 'Files and pages chunked, embedded, and retrieved by semantic search.',
        badge: { label: 'Document', icon: 'tabler:files', tone: 'neutral' },
        stats_spec: [{ path: 'document_count', icon: 'tabler:file-text', singular: 'document', plural: 'documents', min: 1 }],
        create_ui_id: 'kx-kb-create',
        manage_ui_id: 'kx-kb-document',
      },
      {
        kb_type: 'wiki',
        label: 'Wiki',
        description: 'A concept graph with a fixed default link depth.',
        badge: { label: 'Wiki', icon: 'tabler:notebook', tone: 'help' },
        stats_spec: [{ path: 'concept_count', icon: 'tabler:topology-star-3', singular: 'concept', plural: 'concepts', min: 1 }],
        create_ui_id: 'kx-kb-create',
        manage_ui_id: 'kx-kb-wiki',
      },
    ] },
  }
})
describe('knowledge.vue interactions', () => {
  it('lists KBs and filters via search', async () => {
    const w = mount(Knowledge)
    await flushPromises()
    expect(w.html()).toContain('Docs KB')
    const s = w.find('input[type=search], input[type=text], input')
    if (s.exists()) { await s.setValue('wiki'); await flushPromises() }
    w.unmount()
  })

  it('patches KB rows from component public meta realtime', async () => {
    const w = mount(Knowledge)
    await flushPromises()
    ;(globalThis as any).__emitRealtime__({
      topic: 'component.kb1',
      data: {
        event: 'component.meta.changed',
        component_id: 'kb1',
        meta: {
          title: 'Renamed KB',
          kb_type: 'document',
          document_count: '4',
          embedding_count: '12',
        },
      },
    })
    await flushPromises()
    expect(w.text()).toContain('Renamed KB')
    expect(w.text()).toContain('4')
    w.unmount()
  })

  it('keeps existing counters when realtime carries status-only meta', async () => {
    const w = mount(Knowledge)
    await flushPromises()

    ;(globalThis as any).__emitRealtime__({
      topic: 'component.kb1',
      data: {
        event: 'component.meta.changed',
        component_id: 'kb1',
        meta: {
          kb_type: 'document',
          document_count: '3',
        },
      },
    })
    await flushPromises()
    expect(w.text()).toContain('3')

    ;(globalThis as any).__emitRealtime__({
      topic: 'component.kb1',
      data: {
        event: 'component.meta.changed',
        component_id: 'kb1',
        meta: { status: 'error', last_error: 'failed to get upload content' },
      },
    })
    await flushPromises()

    expect(w.text()).toContain('3')
    expect(w.text()).not.toContain('0 documents')
    w.unmount()
  })

  it('shows both document and wiki engine choices in the create dialog', async () => {
    const w = mount(Knowledge)
    await flushPromises()

    const create = w.find('[data-testid="knowledge-create"]')
    expect(create.exists()).toBe(true)
    await create.trigger('click')
    await flushPromises()

    const typeNames = w.findAll('.kx-cat-name').map(n => n.text())
    expect(typeNames).toContain('Document')
    expect(typeNames).toContain('Wiki')
    expect(w.findAll('.kx-cat-card').length).toBeGreaterThanOrEqual(2)
    w.unmount()
  })

  it('keeps a large engine catalog searchable inside the create dialog', async () => {
    ;(globalThis as any).__api__['/knowledge/engines'] = {
      success: true,
      engines: [
        ...(globalThis as any).__api__['/knowledge/engines'].engines,
        ...Array.from({ length: 12 }, (_, i) => ({
          kb_type: `custom_${i}`,
          label: `Custom ${i}`,
          description: `Synthetic engine ${i}`,
          create_ui_id: 'kx-kb-create',
          manage_ui_id: 'kx-kb-document',
        })),
      ],
    }

    const w = mount(Knowledge)
    await flushPromises()
    await w.find('[data-testid="knowledge-create"]').trigger('click')
    await flushPromises()

    expect(w.findAll('.kx-cat-card').length).toBe(14)
    const search = w.find('input[aria-label="Search knowledge base types"]')
    expect(search.exists()).toBe(true)

    await search.setValue('wiki')
    await flushPromises()

    const typeNames = w.findAll('.kx-cat-name').map(n => n.text())
    expect(typeNames).toEqual(['Wiki'])
    w.unmount()
  })
})

describe('knowledge onboarding upload status', () => {
  it('uses uploads component meta realtime as invalidation instead of polling', async () => {
    const apiMock = api as unknown as {
      get: { mockClear: () => void; mock: { calls: unknown[][] } }
      post: { mockClear: () => void }
    }
    const onMock = on as unknown as { mockClear: () => void; mock: { calls: unknown[][] } }
    apiMock.get.mockClear()
    apiMock.post.mockClear()
    onMock.mockClear()

    ;(globalThis as any).__api__ = {
      '/api/v1/uploads/u1': {
        success: true,
        component_id: 'uploads-u1',
        upload: { uuid: 'u1', status: 'processing' },
      },
      '/api/v1/uploads': { success: true, uuid: 'u1', component_id: 'uploads-u1' },
    }

    const w = mount(Onboard)
    const file = new File(['hello'], 'hello.md', { type: 'text/markdown' })
    await w.find('.kn-drop').trigger('drop', { dataTransfer: { files: [file] } })
    await flushPromises()

    expect(onMock.mock.calls.some(([topic]) => topic === 'component.uploads-u1')).toBe(true)
    expect(apiMock.get.mock.calls.length).toBe(1)
    expect(w.text()).toContain('Processing')

    ;(globalThis as any).__api__['/api/v1/uploads/u1'] = {
      success: true,
      component_id: 'uploads-u1',
      upload: { uuid: 'u1', status: 'completed' },
    }
    ;(globalThis as any).__emitRealtime__({
      topic: 'component.uploads-u1',
      data: {
        event: 'component.meta.changed',
        component_id: 'uploads-u1',
        meta: { file_count: 1, pending_count: 0 },
      },
    })
    await flushPromises()

    expect(apiMock.get.mock.calls.length).toBe(2)
    expect(w.text()).toContain('Build knowledge base (1)')
    w.unmount()
  })
})

describe('knowledge.vue detail + create', () => {
  beforeEach(() => {
    ;(globalThis as any).__api__['/knowledge/kb1'] = { success: true, id: 'kb1', name: 'Docs KB', kb_type: 'document' }
  })
  it('owns the summary only in the About popover when no management view exists', async () => {
    ;(globalThis as any).__props__ = { route: 'kb1' }
    ;(globalThis as any).__api__['/knowledge/engines'] = { success: true, engines: [] }
    ;(globalThis as any).__api__['/knowledge/kb1'] = {
      success: true, id: 'kb1', name: 'Docs KB', kb_type: 'records',
      auto_summary: 'Inventory reference material', auto_description: 'Warehouse procedures',
    }
    const w = mount(Knowledge)
    await flushPromises()
    expect(w.find('.kx-detail-summary').exists()).toBe(false)
    expect(w.text()).not.toContain('Inventory reference material')
    await w.get('button[aria-label="About this knowledge base"]').trigger('click')
    await flushPromises()
    expect(w.get('.anchored-panel').attributes('style')).toContain('visibility: visible')
    expect(w.findAll('.kx-summary-pop-sum')).toHaveLength(1)
    expect(w.get('.kx-summary-pop-sum').text()).toBe('Inventory reference material')
    expect(w.get('.kx-summary-pop-desc').text()).toBe('Warehouse procedures')
    w.unmount()
  })

  it('opens a KB detail and the create dialog', async () => {
    const w = mount(Knowledge)
    await flushPromises()
    await w.get('[data-testid="knowledge-create"]').trigger('click')
    await flushPromises()
    const dialog = w.getComponent(KbDialog)
    expect(dialog.props('open')).toBe(true)
    dialog.vm.$emit('close')

    await w.get('[aria-label="Open Docs KB"]').trigger('click')
    await flushPromises()
    expect(w.get('.kx-bar h1').text()).toBe('Docs KB')
    expect(w.get('.kx-bar-r button[aria-label="Edit"]').attributes('title')).toBe('Edit')
    w.unmount()
  })

  it('does not open edit from partial list data when the full record fails to load', async () => {
    ;(globalThis as any).__api__['/knowledge/kb1'] = { success: false, error: 'settings unavailable' }
    const w = mount(Knowledge)
    await flushPromises()

    const edit = w.find('button[aria-label="Edit Docs KB"]')
    expect(edit.exists()).toBe(true)
    await edit.trigger('click')
    await flushPromises()

    expect(w.text()).toContain('settings unavailable')
    expect(w.text()).not.toContain('Edit knowledge base')
    w.unmount()
  })

  it('patches the detail header from component meta realtime', async () => {
    ;(globalThis as any).__api__['/knowledge/engines'] = {
      success: true,
      engines: [{ kb_type: 'document', label: 'Document', manage_ui_id: 'kx-test-manage' }],
    }
    const w = mount(Knowledge)
    await flushPromises()

    await w.get('[aria-label="Open Docs KB"]').trigger('click')
    await flushPromises()
    const engineEl = w.element.querySelector('kx-test-manage')
    expect(engineEl).toBeTruthy()

    engineEl?.dispatchEvent(new CustomEvent('kb-changed'))
    ;(globalThis as any).__emitRealtime__({
      topic: 'component.kb1',
      data: {
        event: 'component.meta.changed',
        component_id: 'kb1',
        meta: {
          title: 'Renamed Docs',
          kb_type: 'document',
          document_count: 4,
        },
      },
    })
    await flushPromises()

    expect(w.text()).toContain('Renamed Docs')
    w.unmount()
  })

  it('omits tabindex on detail h1 when empty description and untruncated, and sets tabindex=0 when description exists or heading is truncated', async () => {
    ;(globalThis as any).__props__ = { route: 'kb1' }
    ;(globalThis as any).__api__['/knowledge/kb1'] = { success: true, id: 'kb1', name: 'Docs KB', description: '   ', kb_type: 'document' }
    const wEmpty = mount(Knowledge, { attachTo: document.body })
    await flushPromises()
    expect(wEmpty.get('h1[data-kb-name]').attributes('tabindex')).toBeUndefined()
    wEmpty.unmount()

    // Empty description + truncated heading (scrollWidth > clientWidth) -> ResizeObserver updates cutName -> tabindex="0".
    const resizeCbs: ResizeObserverCallback[] = []
    const OrigRO = globalThis.ResizeObserver
    globalThis.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) { resizeCbs.push(cb) }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver
    try {
      const wCut = mount(Knowledge, { attachTo: document.body })
      await flushPromises()
      const h1 = wCut.get('h1[data-kb-name]').element as HTMLElement
      Object.defineProperty(h1, 'scrollWidth', { configurable: true, value: 420 })
      Object.defineProperty(h1, 'clientWidth', { configurable: true, value: 180 })
      for (const cb of resizeCbs) cb([], {} as ResizeObserver)
      await flushPromises()
      expect(wCut.get('h1[data-kb-name]').attributes('tabindex')).toBe('0')
      wCut.unmount()
    } finally {
      globalThis.ResizeObserver = OrigRO
    }

    ;(globalThis as any).__api__['/knowledge/kb1'] = { success: true, id: 'kb1', name: 'Docs KB', description: 'Product documentation.', kb_type: 'document' }
    const wDesc = mount(Knowledge, { attachTo: document.body })
    await flushPromises()
    expect(wDesc.get('h1[data-kb-name]').attributes('tabindex')).toBe('0')
    wDesc.unmount()
  })

  it('teleports card KbTip out of .kx-card, hides it on click or .kx scroll, and keeps card navigation clean', async () => {
    ;(globalThis as any).__api__['/knowledge/list'] = {
      success: true,
      items: [
        { id: 'kb1', name: 'Docs KB', description: 'Guides and manuals.', kb_type: 'document', document_count: 3, access_level: 3 },
        { id: 'kb2', name: 'Wiki KB', description: 'Team handbook.', kb_type: 'wiki', document_count: 2, access_level: 3 },
      ],
    }
    ;(globalThis as any).__api__['/knowledge/kb2'] = { success: true, id: 'kb2', name: 'Wiki KB', description: 'Team handbook.', kb_type: 'wiki' }
    const w = mount(Knowledge, { attachTo: document.body, global: { stubs: { Teleport: false } } })
    await flushPromises()

    await w.get('.kx-card button.kx-card-open').trigger('focusin')
    await flushPromises()

    const tip = w.get('[role="tooltip"]')
    expect(tip.text()).toContain('Guides and manuals.')
    // Teleported to .kx, outside .kx-card so it is never trapped in card stacking contexts.
    expect(tip.element.closest('.kx-card')).toBeNull()
    expect(tip.element.closest('.kx')).toBe(w.element)

    // Clicking the tooltip closes it without navigating into KB detail.
    await tip.trigger('click')
    await flushPromises()
    expect(w.find('[role="tooltip"]').exists()).toBe(false)
    expect(w.find('.kx-bar h1').exists()).toBe(false)
    expect(w.findAll('.kx-card')).toHaveLength(2)

    // Reopen tooltip and scroll `.kx`: tooltip must hide so it never floats detached inside ShadowRoot.
    await w.get('.kx-card button.kx-card-open').trigger('focusin')
    await flushPromises()
    expect(w.find('[role="tooltip"]').exists()).toBe(true)
    w.element.dispatchEvent(new Event('scroll'))
    await flushPromises()
    expect(w.find('[role="tooltip"]').exists()).toBe(false)

    // Clicking the second card's open button navigates cleanly to Wiki KB.
    await w.findAll('.kx-card button.kx-card-open')[1].trigger('click')
    await flushPromises()
    expect(w.get('.kx-bar h1').text()).toBe('Wiki KB')
    w.unmount()
  })
})
