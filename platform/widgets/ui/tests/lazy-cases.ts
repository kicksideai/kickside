// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, onMounted, watch } from 'vue'
import { useProps, WippyVueElement } from '@wippy-fe/webcomponent-vue'
import type { Component } from 'vue'
import type { WippyElementConfig, WippyVueElementConfig } from '@wippy-fe/webcomponent-vue'

vi.mock('@iconify/vue', () => ({ Icon: { render: () => h('svg') }, addCollection: vi.fn() }))

vi.mock('@wippy-fe/proxy', () => ({
  addIcons: vi.fn(), applyThemeMode: vi.fn(),
  define: vi.fn(),
  config: {}, host: {}, on: () => () => {}, hostCss: {}, loadCss: vi.fn(),
}))

Object.defineProperty(HTMLElement.prototype, 'attachInternals', {
  configurable: true, value: () => ({ states: new Set() }),
})

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
})
afterEach(() => {
  document.body.replaceChildren()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (error: Error) => void
  const promise = new Promise<T>((done, fail) => { resolve = done; reject = fail })
  return { promise, resolve, reject }
}

export const message = 'Could not load. Reload the page to try again.'

function fixture(factory: (load: () => Promise<Component>) => WippyVueElementConfig, content?: Component) {
  const pending = deferred<Component>()
  const load = vi.fn(() => pending.promise)
  const mounted = vi.fn()
  const config = factory(load)
  const root = content ?? defineComponent(() => {
    onMounted(mounted)
    return () => h('button', 'Loaded content')
  })
  class Surface extends WippyVueElement {
    static get wippyConfig(): WippyElementConfig {
      return {
        propsSchema: { properties: { intent: { type: 'string', default: '' } } },
        hostCssKeys: [], customCss: false,
      }
    }
    static get vueConfig() { return config }
  }
  customElements.define(`lazy-test-${crypto.randomUUID()}`, Surface)
  const element = new Surface()
  const error = vi.fn()
  element.addEventListener('error', error)
  return { Surface, element, error, load, mounted, resolve: () => pending.resolve(root), reject: pending.reject }
}

export function lazyCases(
  factories: Record<string, (load: () => Promise<Component>) => WippyVueElementConfig>,
  expectedMessage = message,
) {
  for (const [kind, factory] of Object.entries(factories)) {
    describe(kind, () => {
      it('imports only on connection and mounts the resolved component', async () => {
        const f = fixture(factory)
        expect(f.load).not.toHaveBeenCalled()
        document.body.append(f.element)
        await vi.advanceTimersByTimeAsync(0)
        expect(f.load).toHaveBeenCalledOnce()
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.element.shadowRoot?.textContent).toContain('Loaded content')
        expect(f.mounted).toHaveBeenCalledOnce()
        expect(f.error).not.toHaveBeenCalled()
        await vi.advanceTimersByTimeAsync(30000)
        expect(vi.getTimerCount()).toBe(0)
      })

      it('applies attributes set before and during loading once after mount and stays reactive', async () => {
        const applied = vi.fn()
        const root = defineComponent(() => {
          const props = useProps<{ intent: string }>()
          watch(() => props.value.intent, applied, { immediate: true })
          return () => h('span', props.value.intent)
        })
        const f = fixture(factory, root)
        f.element.setAttribute('intent', 'before-connect')
        document.body.append(f.element)
        f.element.setAttribute('intent', 'before-load')
        await vi.advanceTimersByTimeAsync(0)
        expect(applied).not.toHaveBeenCalled()
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(applied).toHaveBeenCalledOnce()
        expect(applied.mock.calls[0]![0]).toBe('before-load')
        expect(f.element.shadowRoot?.textContent).toContain('before-load')
        f.element.setAttribute('intent', 'after-load')
        await vi.advanceTimersByTimeAsync(0)
        expect(applied).toHaveBeenCalledTimes(2)
        expect(applied.mock.calls[1]![0]).toBe('after-load')
        expect(f.element.shadowRoot?.textContent).toContain('after-load')
      })

      it('renders rejection and emits the declared message and original error', async () => {
        const f = fixture(factory)
        document.body.append(f.element)
        const error = new Error('Chunk request failed')
        f.reject(error)
        await vi.advanceTimersByTimeAsync(0)
        expect(f.error).toHaveBeenCalledOnce()
        expect(f.error.mock.calls[0]![0].detail).toEqual({ message: expectedMessage, error })
        const failure = f.element.shadowRoot?.querySelector('wippy-error, [role="alert"]')
        expect(failure).not.toBeNull()
        expect(failure?.getAttribute('message') || failure?.textContent).toBe(expectedMessage)
        await vi.advanceTimersByTimeAsync(30000)
        expect(vi.getTimerCount()).toBe(0)
      })

      it('fails at the 30 second deadline', async () => {
        const f = fixture(factory)
        document.body.append(f.element)
        await vi.advanceTimersByTimeAsync(29999)
        expect(f.error).not.toHaveBeenCalled()
        await vi.advanceTimersByTimeAsync(1)
        expect(f.error).toHaveBeenCalledOnce()
        const detail = f.error.mock.calls[0]![0].detail
        expect(detail.message).toBe(expectedMessage)
        expect(detail.error).toBeInstanceOf(Error)
        expect(detail.error.message).toMatch(/timed out|did not load in time/i)
        expect(f.element.shadowRoot?.querySelector('wippy-error, [role="alert"]')).not.toBeNull()
        await vi.advanceTimersByTimeAsync(30000)
        expect(vi.getTimerCount()).toBe(0)
      })

      it('does not mount after disconnect when the import resolves and clears its timer', async () => {
        const f = fixture(factory)
        document.body.append(f.element)
        f.element.remove()
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.mounted).not.toHaveBeenCalled()
        expect(f.error).not.toHaveBeenCalled()
        expect(vi.getTimerCount()).toBe(0)
      })

      it('does not mount or emit after disconnect when the timeout fires', async () => {
        const f = fixture(factory)
        document.body.append(f.element)
        f.element.remove()
        await vi.advanceTimersByTimeAsync(30000)
        expect(f.mounted).not.toHaveBeenCalled()
        expect(f.error).not.toHaveBeenCalled()
        expect(vi.getTimerCount()).toBe(0)
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.mounted).not.toHaveBeenCalled()
        expect(f.error).not.toHaveBeenCalled()
      })

      it('loads on reconnect and mounts once', async () => {
        const f = fixture(factory)
        document.body.append(f.element)
        await vi.advanceTimersByTimeAsync(0)
        expect(f.load).toHaveBeenCalledOnce()
        f.element.remove()
        document.body.append(f.element)
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.mounted).toHaveBeenCalledOnce()
        expect(f.element.shadowRoot?.textContent).toContain('Loaded content')
        expect(f.error).not.toHaveBeenCalled()
        await vi.advanceTimersByTimeAsync(30000)
        expect(vi.getTimerCount()).toBe(0)
      })

      it('preloads while detached and shares that import with an attachment', async () => {
        const f = fixture(factory)
        const preload = f.Surface.preloadImplementation()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.load).toHaveBeenCalledOnce()
        expect(f.mounted).not.toHaveBeenCalled()
        const mounted = vi.fn(() => expect(f.element.wippyMountState).toBe('mounted'))
        f.element.addEventListener('wippy-mounted', mounted)
        document.body.append(f.element)
        f.resolve()
        await preload
        await vi.advanceTimersByTimeAsync(0)
        expect(f.load).toHaveBeenCalledOnce()
        expect(f.mounted).toHaveBeenCalledOnce()
        expect(mounted).toHaveBeenCalledOnce()
      })

      it('removes pending feedback on every disconnect without discarding the shared import', async () => {
        const f = fixture(factory)
        for (let cycle = 0; cycle < 5; cycle++) {
          document.body.append(f.element)
          await vi.advanceTimersByTimeAsync(250)
          expect(f.element.shadowRoot?.querySelectorAll('[data-lazy-state="loading"]')).toHaveLength(1)
          f.element.remove()
          expect(f.element.shadowRoot?.querySelectorAll('[data-lazy-state]')).toHaveLength(0)
        }
        expect(f.load).toHaveBeenCalledOnce()
        f.resolve()
        await vi.advanceTimersByTimeAsync(0)
        expect(f.mounted).not.toHaveBeenCalled()
        document.body.append(f.element)
        await vi.advanceTimersByTimeAsync(0)
        expect(f.mounted).toHaveBeenCalledOnce()
      })
    })
  }
}
