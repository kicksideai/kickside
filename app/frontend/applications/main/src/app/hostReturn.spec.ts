// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The host-return relay (EE2-2836).
 *
 * The Web Host retires the app page behind Keeper or Git and brings it back.
 * The page does not reload on that return (`refreshWhenVisible: false`). The
 * relay gives the surface on show a false-to-true edge on its
 * `data-wippy-visible` attribute, which its own visibility refresh answers, and
 * tells shell code that subscribes with `onHostReturn`. Nothing here refreshes
 * anything itself.
 */
import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { WIPPY_VISIBILITY_ATTRIBUTE } from '@wippy-fe/shared'
import manifest from '../../package.json'
import { onHostReturn, provideHostReturn, useHostReturnRefresh } from './hostReturn'

/** A fake `instance.on('@visibility')` that the test can fire. */
function visibilityFeed() {
  let handler: ((visible: boolean) => void) | null = null
  const stop = vi.fn()
  return {
    stop,
    subscribe: (next: (visible: boolean) => void) => { handler = next; return stop },
    send: (visible: boolean) => handler!(visible),
  }
}

/** The values the surface element's visibility attribute takes, in order. */
function watchAttribute(element: Element) {
  const values: string[] = []
  const original = element.setAttribute.bind(element)
  element.setAttribute = (name: string, value: string) => {
    if (name === WIPPY_VISIBILITY_ATTRIBUTE) values.push(value)
    original(name, value)
  }
  return values
}

function harness(feed = visibilityFeed(), { onShow = ref(true), withElement = true } = {}) {
  const element = document.createElement('div')
  element.setAttribute(WIPPY_VISIBILITY_ATTRIBUTE, 'true')
  const values = watchAttribute(element)
  const Surface = defineComponent({
    setup() {
      useHostReturnRefresh(() => (withElement ? element : null), () => onShow.value)
      return () => h('span')
    },
  })
  const Shell = defineComponent({
    setup() {
      provideHostReturn(feed.subscribe)
      return () => h(Surface)
    },
  })
  const wrapper = mount(Shell)
  return { feed, element, values, onShow, wrapper }
}

describe('a return of the page to the front', () => {
  it('clears the visibility attribute of the surface on show, then sets it again', async () => {
    const { feed, values } = harness()
    feed.send(false)
    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual(['false', 'true'])
  })

  it('relays every return, not only the first', async () => {
    const { feed, values } = harness()
    for (let i = 0; i < 2; i++) {
      feed.send(false)
      feed.send(true)
      await nextTick()
      await nextTick()
    }

    expect(values).toEqual(['false', 'true', 'false', 'true'])
  })
})

describe('what is not a return', () => {
  it('ignores the first visible on boot', async () => {
    const { feed, values } = harness()
    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual([])
  })

  it('ignores a second visible without a hide in between', async () => {
    const { feed, values } = harness()
    feed.send(false)
    feed.send(true)
    await nextTick()
    await nextTick()
    values.length = 0

    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual([])
  })

  it('does nothing while the page is hidden', async () => {
    const { feed, values } = harness()
    feed.send(false)
    await nextTick()
    await nextTick()

    expect(values).toEqual([])
  })
})

describe('which surface gets the edge', () => {
  it('leaves a surface that is not on show as it is', async () => {
    const { feed, values } = harness(visibilityFeed(), { onShow: ref(false) })
    feed.send(false)
    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual([])
  })

  it('does not switch a surface back on if it left the screen while its attribute was clear', async () => {
    const { feed, element, values, onShow } = harness()
    const record = element.setAttribute
    element.setAttribute = (name: string, value: string) => {
      record(name, value)
      if (name === WIPPY_VISIBILITY_ATTRIBUTE && value === 'false') onShow.value = false
    }
    feed.send(false)
    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual(['false'])
  })

  it('does nothing for a surface that has no element yet', async () => {
    const { feed, values } = harness(visibilityFeed(), { withElement: false })
    feed.send(false)
    feed.send(true)
    await nextTick()
    await nextTick()

    expect(values).toEqual([])
  })
})

describe('shell code that reloads its own data', () => {
  it('is called once per return and not on boot or on a repeated visible', async () => {
    const feed = visibilityFeed()
    const returned = vi.fn()
    const Page = defineComponent({
      setup() {
        onHostReturn(returned)
        return () => h('span')
      },
    })
    const Shell = defineComponent({
      setup() {
        provideHostReturn(feed.subscribe)
        return () => h(Page)
      },
    })
    mount(Shell)

    feed.send(true)
    await nextTick()
    expect(returned).not.toHaveBeenCalled()

    feed.send(false)
    feed.send(true)
    await nextTick()
    expect(returned).toHaveBeenCalledTimes(1)

    feed.send(true)
    await nextTick()
    expect(returned).toHaveBeenCalledTimes(1)
  })

  it('is never called outside the shell', () => {
    const returned = vi.fn()
    mount(defineComponent({
      setup() {
        onHostReturn(returned)
        return () => h('span')
      },
    }))

    expect(returned).not.toHaveBeenCalled()
  })
})

describe('the page configuration', () => {
  it('turns the proxy reload on every return off, because the relay replaces it', () => {
    expect(manifest.wippy.proxy.injections.refreshWhenVisible).toBe(false)
  })
})

describe('teardown and absence', () => {
  it('unsubscribes from the host when the shell is removed', () => {
    const { feed, wrapper } = harness()
    expect(feed.stop).not.toHaveBeenCalled()

    wrapper.unmount()

    expect(feed.stop).toHaveBeenCalledTimes(1)
  })

  it('a surface outside the shell does nothing and does not throw', () => {
    const Lone = defineComponent({
      setup() {
        useHostReturnRefresh(() => document.createElement('div'), () => true)
        return () => h('span')
      },
    })

    expect(() => mount(Lone)).not.toThrow()
  })

  it('tolerates a host that gives no way to unsubscribe', () => {
    const Shell = defineComponent({
      setup() {
        provideHostReturn(() => undefined)
        return () => h('span')
      },
    })
    const wrapper = mount(Shell)

    expect(() => wrapper.unmount()).not.toThrow()
  })
})
