import { loadByTagName } from '@wippy-fe/proxy'

// Workflows are ordinary components for access purposes. Keep the generic share
// widget contract in one place so the list and builder cannot drift into bespoke
// sharing APIs or accidentally point at a definition/event endpoint.
export const WORKFLOW_SHARE_TAG = 'kickside-share'

export function workflowShareConfig(workflowId: string, title = 'Workflow') {
  return {
    resource_id: workflowId,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(workflowId)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(workflowId)}`,
    title: title.trim() || 'Workflow',
  }
}

export interface WorkflowShareHandle {
  el: HTMLElement
  dispose: () => void
}

export async function mountWorkflowShare(
  host: HTMLElement,
  workflowId: string,
  title: string,
  onClose: () => void,
  onError?: (message: string) => void,
): Promise<WorkflowShareHandle | null> {
  host.innerHTML = ''
  if (!customElements.get(WORKFLOW_SHARE_TAG)) {
    try {
      await loadByTagName(WORKFLOW_SHARE_TAG, { timeoutMs: 8000 })
    } catch (e) {
      const msg = e instanceof Error && e.message ? e.message : 'Could not load sharing dialog.'
      onError?.(msg)
      onClose()
      return null
    }
  }
  const el = document.createElement(WORKFLOW_SHARE_TAG)
  el.setAttribute('config', JSON.stringify(workflowShareConfig(workflowId, title)))
  el.style.display = 'block'
  let observer: MutationObserver | null = null
  let seenDialog = false
  let disposed = false
  const dispose = () => {
    if (disposed) return
    disposed = true
    observer?.disconnect()
    observer = null
    el.removeEventListener('close', finish)
    el.remove()
  }
  const finish = () => {
    if (disposed) return
    dispose()
    onClose()
  }
  const checkDialog = () => {
    const visible = !!el.shadowRoot?.querySelector('[role="dialog"]')
    if (visible) seenDialog = true
    else if (seenDialog) finish()
  }
  el.addEventListener('close', finish)
  host.appendChild(el)
  queueMicrotask(() => {
    if (disposed || !el.shadowRoot) return
    observer = new MutationObserver(checkDialog)
    observer.observe(el.shadowRoot, { childList: true, subtree: true })
    checkDialog()
  })
  return { el, dispose }
}
