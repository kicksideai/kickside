// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const proxy = vi.hoisted(() => ({ define: vi.fn(), api: { get: vi.fn() } }))
vi.mock('@wippy-fe/proxy', () => proxy)

const { FirstRunResumeElement, webComponent } = await import('../../src/resume/main.ts')
customElements.define('kickside-first-run-resume', FirstRunResumeElement)

function setup(start_again: unknown) {
  return { data: { success: true, open: true, modules_reviewed: false, start_again } }
}

async function mount() {
  const element = document.createElement('kickside-first-run-resume')
  document.body.append(element)
  await flushPromises()
  return element
}

function note(element: Element) {
  return element.shadowRoot!.querySelector('.note')!.textContent!.trim()
}

describe('setup resume splash step', () => {
  beforeEach(() => {
    document.body.replaceChildren()
    proxy.api.get.mockReset().mockResolvedValue(setup({ start: 'run the same command from the same folder' }))
  })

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
    expect(root.querySelector('p')!.textContent).toContain('offered at each sign-in until you finish or skip it')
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

  it('tells how to start again in the words the running KickSide answers', async () => {
    proxy.api.get.mockResolvedValue(setup({ start: 'run the same command from the same folder', data: '/home/u/<ks>/.wippy' }))
    const element = await mount()
    expect(proxy.api.get).toHaveBeenCalledWith('/api/v1/first-run/setup')
    expect([...element.shadowRoot!.querySelectorAll('.note p')].map(line => line.textContent)).toEqual([
      'Keep the terminal that started KickSide open: it runs only while the terminal does, and Ctrl+C stops it. '
        + 'To start it again, run the same command from the same folder.',
      'Your data is in this folder, keep it:/home/u/<ks>/.wippy',
    ])
    expect(element.shadowRoot!.querySelector('.note code')!.textContent).toBe('/home/u/<ks>/.wippy')
  })

  it.each([
    ['/Users/anna/my-work/kickside/.wippy', ['/', 'Users/', 'anna/', 'my-work/', 'kickside/', '.wippy']],
    ['C:\\Users\\anna\\kickside\\.wippy', ['C:\\', 'Users\\', 'anna\\', 'kickside\\', '.wippy']],
  ])('breaks the data folder %s only after a separator', async (data, parts) => {
    proxy.api.get.mockResolvedValue(setup({ start: 'run it', data }))
    const spans = (await mount()).shadowRoot!.querySelectorAll('.note code span')
    expect([...spans].map(span => span.textContent)).toEqual(parts)
  })

  it('leaves the data folder out when the running KickSide does not name it', async () => {
    expect(note(await mount())).toMatch(/To start it again, run the same command from the same folder\.$/)
  })

  it('names no way to start again when nothing answers', async () => {
    proxy.api.get.mockRejectedValue(new Error('Network Error'))
    expect(note(await mount())).toMatch(/Ctrl\+C stops it\.$/)
  })
})
