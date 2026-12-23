// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import MiniDagPreview from './MiniDagPreview.vue'
import type { WorkflowPreview } from '../types'

const HERE = dirname(fileURLToPath(import.meta.url))

describe('MiniDagPreview security, XSS safety, and viewport gating', () => {
  it('never uses v-html anywhere in the component source', () => {
    const src = readFileSync(join(HERE, 'MiniDagPreview.vue'), 'utf8')
    expect(src).not.toContain('v-html')
    expect(src).not.toContain('innerHTML')
  })

  it('renders hostile label payloads safely as plain SVG text without executing or injecting elements', () => {
    const hostile: WorkflowPreview = {
      n: 2,
      e: 1,
      nodes: [
        { id: 'n1', k: 'trigger', l: '<img src=x onerror=alert(1)>', x: 0, y: 50 },
        { id: 'n2', k: 'end', l: '<script>evil()</script>', x: 100, y: 50 },
      ],
      edges: [[0, 1]],
    }
    const wrapper = mount(MiniDagPreview, { props: { preview: hostile } })
    expect(wrapper.find('script').exists()).toBe(false)
    expect(wrapper.find('img').exists()).toBe(false)
    const texts = wrapper.findAll('text.wf-dag-node-lbl')
    expect(texts).toHaveLength(2)
  })

  it('defers SVG DOM mounting until IntersectionObserver reports viewport entry when lazy=true', async () => {
    let triggerIntersect: ((entries: Array<{ isIntersecting: boolean }>) => void) | null = null
    const disconnect = vi.fn()
    class MockObserver {
      constructor(cb: (entries: Array<{ isIntersecting: boolean }>) => void) {
        triggerIntersect = cb
      }
      observe() {}
      disconnect = disconnect
    }
    vi.stubGlobal('IntersectionObserver', MockObserver)

    const preview: WorkflowPreview = {
      n: 3,
      e: 2,
      nodes: [
        { id: 'n1', k: 'trigger', l: 'Start', x: 0, y: 50 },
        { id: 'n2', k: 'agent', l: 'Screen', x: 50, y: 50 },
        { id: 'n3', k: 'end', l: 'Done', x: 100, y: 50 },
      ],
      edges: [[0, 1], [1, 2]],
    }

    const wrapper = mount(MiniDagPreview, { props: { preview, lazy: true } })
    // Not in viewport yet: zero SVG nodes mounted!
    expect(wrapper.find('svg.wf-dag-svg').exists()).toBe(false)

    triggerIntersect!([{ isIntersecting: true }])
    await wrapper.vm.$nextTick()

    expect(wrapper.find('svg.wf-dag-svg').exists()).toBe(true)
    expect(wrapper.findAll('g.wf-dag-node')).toHaveLength(3)
    expect(wrapper.findAll('path.wf-dag-edge')).toHaveLength(2)
    expect(disconnect).toHaveBeenCalled()

    vi.unstubAllGlobals()
  })
})
