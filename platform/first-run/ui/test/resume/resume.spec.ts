// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'

const proxy = vi.hoisted(() => ({ define: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => proxy)

const { FirstRunResumeElement, webComponent } = await import('../../src/resume/main.ts')
customElements.define('kickside-first-run-resume', FirstRunResumeElement)

describe('setup resume splash step', () => {
  it('registers itself with the host under its entry URL', async () => {
    expect(proxy.define).toHaveBeenCalledWith(expect.stringContaining('resume/main.ts'), FirstRunResumeElement)
    expect(await webComponent()).toBe(FirstRunResumeElement)
  })

  it('offers the checklist of optional setup items and asks the splash host to open it', () => {
    const element = document.createElement('kickside-first-run-resume')
    document.body.append(element)
    const navigations: unknown[] = []
    element.addEventListener('navigate', event => navigations.push((event as CustomEvent).detail))
    const root = element.shadowRoot!
    expect(root.querySelector('h2')!.textContent).toBe('Your workspace is ready')
    expect(root.querySelector('p')!.textContent).toContain('Every item is optional')
    const button = root.querySelector('button')!
    expect(button.textContent).toBe('Open the checklist')
    button.click()
    expect(navigations).toEqual([{ path: '/setup/continue' }])
    element.remove()
  })
})
