// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { addCollection } from '@iconify/vue'
import { api, define, loadByTagName, on, ws } from '@wippy-fe/proxy'

// Register the Tabler glyphs rendered by top-level Facade host panels
// (@HOST/chat-wrapper closable X / selector chevron + sessions panels)
// synchronously on boot before any panel renders or falls back to api.iconify.design.
export const HOST_CHROME_ICONS = {
  prefix: 'tabler',
  width: 24,
  height: 24,
  icons: {
    'alert-circle': { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-4v4m0 4h.01"/>' },
    check: { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 12l5 5L20 7"/>' },
    'chevron-down': { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 9l6 6l6-6"/>' },
    copy: { body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 9.667A2.667 2.667 0 0 1 9.667 7h8.666A2.667 2.667 0 0 1 21 9.667v8.666A2.667 2.667 0 0 1 18.333 21H9.667A2.667 2.667 0 0 1 7 18.333z"/><path d="M4.012 16.737A2 2 0 0 1 3 15V5c0-1.1.9-2 2-2h10c.75 0 1.158.385 1.5 1"/></g>' },
    download: { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5l5-5m-5-7v12"/>' },
    'file-description': { body: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2m-8-4h6m-6-4h6"/></g>' },
    'loader-2': { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3a9 9 0 1 0 9 9"/>' },
    'message-circle': { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3 20l1.3-3.9C1.976 12.663 2.874 8.228 6.4 5.726c3.526-2.501 8.59-2.296 11.845.48c3.255 2.777 3.695 7.266 1.029 10.501S11.659 20.922 7.7 19z"/>' },
    messages: { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21 14l-3-3h-7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1zm-7 1v2a1 1 0 0 1-1 1H6l-3 3V11a1 1 0 0 1 1-1h2"/>' },
    x: { body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6L6 18M6 6l12 12"/>' },
  },
}

export function registerHostChromeIcons() {
  if (typeof addCollection === 'function') addCollection(HOST_CHROME_ICONS)
  const registry = typeof customElements !== 'undefined' ? customElements : null
  if (!registry) return
  const applyToElement = (ctor) => {
    if (ctor && typeof ctor.addCollection === 'function') ctor.addCollection(HOST_CHROME_ICONS)
  }
  const existing = registry.get('iconify-icon')
  if (existing) {
    applyToElement(existing)
  } else if (typeof registry.whenDefined === 'function') {
    void registry.whenDefined('iconify-icon').then(applyToElement).catch(() => {})
  }
}

registerHostChromeIcons()

const INTENT_CHANNEL = '@HOST/intent'
const CHAT_TAG = 'kickside-chat-coordinator'
const PICKER_TAG = 'kickside-chat-empty-state'
const ARTIFACT_TAG = 'kickside-artifact-coordinator'

function isChatIntent({ channel, payload }) {
  return channel === INTENT_CHANNEL && (payload?.intent === 'startChat' || payload?.intent === 'openSession')
}

function artifactBus(bus) {
  return {
    ...bus,
    // Older Sessions coordinators relay every chat intent to the main frame.
    // The app-owned chat coordinator is already the owner on this layout.
    subscribe: (handler, channel) => bus.subscribe(event => {
      if (!isChatIntent(event)) handler(event)
    }, channel),
  }
}

/** @returns {Promise<{kind: 'drawer'} | {kind: 'drawer-unavailable'}>} */
async function drawerAvailability() {
  try {
    if (![CHAT_TAG, PICKER_TAG].every(tag => customElements.get(tag))) {
      const { data } = await api.get('/api/v1/views/components/list', { params: { auto_register: true } })
      const registered = new Set(data?.components?.map(component => component.wippy?.tagName))
      if (![CHAT_TAG, PICKER_TAG].every(tag => registered.has(tag)))
        return { kind: 'drawer-unavailable' }
      await Promise.all([loadByTagName(CHAT_TAG), loadByTagName(PICKER_TAG)])
    }
    return { kind: 'drawer' }
  } catch {
    return { kind: 'drawer-unavailable' }
  }
}

function waitForWelcome(signal) {
  signal.throwIfAborted()
  return new Promise((resolve, reject) => {
    const off = on('welcome', () => {
      off()
      signal.removeEventListener('abort', abort)
      resolve()
    })
    function abort() {
      off()
      reject(signal.reason)
    }
    signal.addEventListener('abort', abort, { once: true })
  })
}

export class KicksideManagedCoordinator extends HTMLElement {
  #mount
  #unsubscribe
  #request = 0
  #start

  connectedCallback() {
    const mount = {}
    this.#mount = mount
    void this.#connect(mount).catch(error => {
      if (this.#mount === mount) console.error('[kickside-managed-coordinator] could not mount', error)
    })
  }

  disconnectedCallback() {
    this.#mount = undefined
    this.#start?.abort()
    this.#unsubscribe?.()
    this.#unsubscribe = undefined
    this.replaceChildren()
  }

  async #connect(mount) {
    const bus = this.__wippyHostBus
    const host = this.__wippyHost
    if (!bus || !host) return

    if (this.getAttribute('component') === 'artifact') {
      await loadByTagName(ARTIFACT_TAG)
      if (this.#mount === mount) this.#mountChild(ARTIFACT_TAG, host, artifactBus(bus))
      return
    }

    const availability = await drawerAvailability()
    if (this.#mount !== mount) return
    if (availability.kind === 'drawer') {
      this.#mountChild(CHAT_TAG, host, bus)
      return
    }
    // The reserved intent queue waits for this subscription, including requests
    // raised before component discovery completed.
    const unsubscribe = bus.subscribe(event => {
      if (isChatIntent(event)) void this.#openInline(mount, host, event.payload)
    }, INTENT_CHANNEL)
    if (this.#mount === mount) this.#unsubscribe = unsubscribe
    else unsubscribe()
  }

  #mountChild(tag, host, bus) {
    const child = document.createElement(tag)
    child.dataset.wippyPanelId = this.dataset.wippyPanelId
    child.__wippyHost = host
    child.__wippyHostBus = bus
    this.replaceChildren(child)
  }

  async #openInline(mount, host, { intent, uuid, startToken, context }) {
    const request = ++this.#request
    this.#start?.abort()
    let sessionId = uuid
    if (intent === 'startChat') {
      if (typeof startToken !== 'string' || !startToken) return
      this.#start = new AbortController()
      const { signal } = this.#start
      const command = { type: 'session_open', start_token: startToken }
      try {
        const response = await ws.sendWithResponse(command).catch(async error => {
          if (!(error instanceof Error) || error.message !== 'WebSocket is not connected') throw error
          await waitForWelcome(signal)
          signal.throwIfAborted()
          return ws.sendWithResponse(command)
        })
        if (response.topic !== 'session.opened' || !response.data?.session_id) throw new Error()
        sessionId = response.data.session_id
      } catch {
        if (this.#mount === mount && request === this.#request)
          host.toast({ severity: 'error', summary: 'Could not start chat' })
        return
      }
      if (this.#mount !== mount || request !== this.#request) {
        ws.send({ type: 'session_close', session_id: sessionId })
        return
      }
    }
    if (typeof sessionId !== 'string' || !sessionId) return
    if (context?.context) host.setContext(context.context, sessionId, context.source)
    host.navigate('/sessions/' + encodeURIComponent(sessionId))
  }
}

define(import.meta.url, KicksideManagedCoordinator)
