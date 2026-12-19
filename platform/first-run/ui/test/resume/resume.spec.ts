// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'

const proxy = vi.hoisted(() => ({ define: vi.fn(), host: { navigate: vi.fn() } }))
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
    element.setAttribute('splash-id', 'first_run_setup')
    const dones: unknown[] = []
    element.addEventListener('done', event => dones.push((event as CustomEvent).detail))
    element.addEventListener('navigate', event => navigations.push((event as CustomEvent).detail))
    const root = element.shadowRoot!
    expect(root.querySelector('h2')!.textContent).toBe('Your workspace is ready')
    expect(root.querySelector('p')!.textContent).toContain('Every item is optional')
    const note = root.querySelector('.note')!.textContent!
    expect(note).toContain('Ctrl+C')
    expect(note).toContain('wippy run kickside/kickside -c --profile quickstart')
    const button = root.querySelector<HTMLButtonElement>('[data-action="open"]')!
    expect(button.textContent).toBe('Open the checklist')
    button.click()
    expect(navigations).toEqual([{ path: '/setup/continue' }])
    const later = root.querySelector<HTMLButtonElement>('[data-action="later"]')!
    expect(later.textContent).toBe('Later')
    later.click()
    expect(dones).toEqual([{ status: 'skipped' }])
    element.remove()
  })

  it('reports that it is ready when it connects, as the navigation surface host expects of an element', () => {
    const element = document.createElement('kickside-first-run-resume')
    const loads: Event[] = []
    element.addEventListener('load', event => loads.push(event))
    document.body.append(element)
    expect(loads).toHaveLength(1)
    element.remove()
  })

  it('asks the Web Host to open the checklist from the navigation surface, where there is no splash host', () => {
    const element = document.createElement('kickside-first-run-resume')
    document.body.append(element)
    const navigations: unknown[] = []
    element.addEventListener('navigate', event => navigations.push((event as CustomEvent).detail))
    element.shadowRoot!.querySelector<HTMLButtonElement>('[data-action="open"]')!.click()
    expect(proxy.host.navigate).toHaveBeenCalledWith('/setup/continue')
    expect(navigations).toEqual([])
    element.remove()
  })
})
