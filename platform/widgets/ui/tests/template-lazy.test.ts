// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import type { Component } from 'vue'
import { lazyCases } from './lazy-cases'

const template = vi.hoisted(() => ({ load: null as null | (() => Promise<{ rootComponent: Component }>) }))

// Keep the entry's own dynamic import and configuration; substitute only the
// deferred module result so each lifecycle case can control resolution.
vi.mock('../../../../app/templates/plugin/ui/src/lazy-mount', () => ({
  get mountConfig() {
    if (!template.load) throw new Error('template loader is not configured')
    return template.load()
  },
}))

import { webComponent } from '../../../../app/templates/plugin/ui/src/index'

const Starter = await webComponent()
const message = 'Could not load this page. Reload the page to try again.'

lazyCases({
  template: load => {
    template.load = async () => ({ rootComponent: await load() })
    return Starter.vueConfig
  },
}, message)

it('mounts the actual starter entry through its shared page loader', async () => {
  const mounted = vi.fn()
  template.load = async () => ({
    rootComponent: defineComponent(() => {
      mounted()
      return () => h('span', 'Starter loaded')
    }),
  })
  customElements.define(`starter-test-${crypto.randomUUID()}`, Starter)
  const element = new Starter()
  document.body.append(element)
  await vi.advanceTimersByTimeAsync(0)
  expect(Starter.wippyConfig.containerClasses).toContain('starter-mount')
  expect(element.shadowRoot?.textContent).toContain('Starter loaded')
  expect(mounted).toHaveBeenCalledOnce()
})
