// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

const loadByTagName = vi.fn(async () => {})
vi.mock('@wippy-fe/proxy', () => ({ loadByTagName }))

const { WORKFLOW_SHARE_TAG, mountWorkflowShare, workflowShareConfig } = await import('./share')

describe('workflow share wiring', () => {
  it('uses the generic component access cascade for the workflow component id', () => {
    expect(workflowShareConfig('wf/a b', 'Lead qualification')).toEqual({
      resource_id: 'wf/a b',
      access_url: '/api/v1/component-access/grants/wf%2Fa%20b',
      share_url: '/api/v1/component-access/share/wf%2Fa%20b',
      title: 'Lead qualification',
    })
  })

  it('loads and mounts kickside-share by tag and removes listeners on close', async () => {
    const host = document.createElement('div')
    const close = vi.fn()
    const handle = await mountWorkflowShare(host, 'wf-42', 'Workflow 42', close)
    expect(handle).not.toBeNull()
    expect(loadByTagName).toHaveBeenCalledWith(WORKFLOW_SHARE_TAG, { timeoutMs: 8000 })
    expect(handle!.el.tagName.toLowerCase()).toBe(WORKFLOW_SHARE_TAG)
    expect(JSON.parse(handle!.el.getAttribute('config') || '{}')).toMatchObject({ resource_id: 'wf-42' })
    const removeSpy = vi.spyOn(handle!.el, 'removeEventListener')
    handle!.el.dispatchEvent(new Event('close'))
    expect(close).toHaveBeenCalledOnce()
    expect(removeSpy).toHaveBeenCalledWith('close', expect.any(Function))
  })

  it('surfaces error and calls onClose without appending an inert element when loadByTagName fails', async () => {
    const host = document.createElement('div')
    const close = vi.fn()
    const onError = vi.fn()
    loadByTagName.mockRejectedValueOnce(new Error('share element failed'))

    const handle = await mountWorkflowShare(host, 'wf-err', 'Workflow Err', close, onError)
    expect(handle).toBeNull()
    expect(host.children.length).toBe(0)
    expect(onError).toHaveBeenCalledWith('share element failed')
    expect(close).toHaveBeenCalledOnce()
  })

  it('closes the owner when the embedded share dialog disappears without a close event, and disposes cleanly', async () => {
    if (!customElements.get(WORKFLOW_SHARE_TAG)) {
      customElements.define(WORKFLOW_SHARE_TAG, class extends HTMLElement {
        constructor() {
          super()
          this.attachShadow({ mode: 'open' }).innerHTML = '<div role="dialog">Share</div>'
        }
      })
    }

    const host = document.createElement('div')
    const close = vi.fn()
    const handle = await mountWorkflowShare(host, 'wf-43', 'Workflow 43', close)
    await Promise.resolve()
    handle!.el.shadowRoot!.innerHTML = ''
    await flushPromises()

    expect(close).toHaveBeenCalledOnce()
    handle!.el.dispatchEvent(new Event('close'))
    expect(close).toHaveBeenCalledOnce()

    // Disposing before dialog disappears disconnects observer and does not call onClose
    const close2 = vi.fn()
    const handle2 = await mountWorkflowShare(host, 'wf-44', 'Workflow 44', close2)
    await Promise.resolve()
    handle2!.dispose()
    handle2!.el.shadowRoot!.innerHTML = ''
    await flushPromises()
    expect(close2).not.toHaveBeenCalled()
  })
})
