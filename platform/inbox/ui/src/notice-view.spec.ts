// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { noticeView } from './notice-view'
import { noticeStyles } from './notice-styles'
import { loadTicks, saveTicks } from './notice-ticks'

const { get, put, navigate } = vi.hoisted(() => ({ get: vi.fn(), put: vi.fn(), navigate: vi.fn() }))
vi.mock('@wippy-fe/proxy', () => ({ api: { get, put }, host: { navigate } }))

beforeEach(() => { document.body.innerHTML = '' })
afterEach(() => vi.resetAllMocks())

function draw(content: string, metadata: unknown = null, ticked = new Set<string>()) {
  const onTick = vi.fn((key: string, on: boolean) => { if (on) ticked.add(key); else ticked.delete(key) })
  const view = noticeView(content, 'Today', metadata, { ticked, onTick })
  document.body.append(view)
  return { view, onTick }
}

describe('notice body', () => {
  it('ticks a row off and counts what is done', () => {
    const { view, onTick } = draw('1. Call Ada\n2. Call Bo')
    const [first] = view.querySelectorAll<HTMLInputElement>('.row input')
    expect(first.getAttribute('aria-label')).toBe('Done: Call Ada')
    expect(view.querySelector('.progress')!.textContent).toBe('0 of 2 done')
    first.click()
    expect(onTick).toHaveBeenCalledWith(expect.any(String), true, false)
    expect(first.closest('.row')!.classList.contains('done')).toBe(true)
    expect(view.querySelector('.progress')!.textContent).toBe('1 of 2 done')
  })
  it('opens an in-app path in the app and a web address in a new tab', () => {
    const { view } = draw('1. Open [the deal](/crm/deal/7)\n2. Read https://acme.test/x')
    const [app, web] = view.querySelectorAll<HTMLAnchorElement>('.row .button')
    app.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, altKey: true }))
    expect(navigate).not.toHaveBeenCalled()
    app.click()
    expect(navigate).toHaveBeenCalledWith('/crm/deal/7')
    expect([web.target, web.rel]).toEqual(['_blank', 'noopener noreferrer'])
  })
  it('allows unchecking a pre-checked markdown task item', () => {
    const { view, onTick } = draw('- [x] Send notes\n- [ ] Call Ada')
    const [first] = view.querySelectorAll<HTMLInputElement>('.row input')
    expect(first.checked).toBe(true)
    expect(view.querySelector('.progress')!.textContent).toBe('1 of 2 done')
    first.click()
    expect(onTick).toHaveBeenCalledWith(expect.any(String), false, true)
    expect(first.checked).toBe(false)
    expect(first.closest('.row')!.classList.contains('done')).toBe(false)
    expect(view.querySelector('.progress')!.textContent).toBe('0 of 2 done')
  })
  it('renders a body with nothing to act on exactly as written', () => {
    const { view } = draw('Just <b>words</b>.', { fields: [{ label: 'Count', value: 3 }] })
    expect(view.querySelector('wc-render-markdown')!.getAttribute('source')).toBe('Just <b>words</b>.')
    expect(view.querySelector('.original')).toBeNull()
    expect(view.querySelector('.field')!.textContent).toBe('Count3')
  })
  it('keeps the original text one click away', () => {
    const { view } = draw('1. Call Ada https://acme.test\n2. Call Bo')
    const original = view.querySelector<HTMLDetailsElement>('.original')!
    original.open = true
    original.dispatchEvent(new Event('toggle'))
    expect(original.querySelector('wc-render-markdown')!.getAttribute('source')).toBe('1. Call Ada https://acme.test\n2. Call Bo')
  })
  it('shows the last email first, the ones before it folded, and the reply', async () => {
    const writeText = vi.fn(async () => {})
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    const { view } = draw('Reply needed.', {
      thread: [{ from: 'Ada', date: '2026-01-05T09:00:00Z', body: 'First' }, { from: 'Bo', date: '2026-01-06T09:00:00Z', subject: 'Scope', body: '<img src=x onerror=boom()>' }],
      draft: { to: 'bo@acme.test', subject: 'Re: Scope', body: 'Hello Bo', url: 'https://mail.test/d/1' },
    })
    const [last, earlier] = view.querySelectorAll('.thread .message')
    expect(last.querySelector('.letter')!.textContent).toBe('<img src=x onerror=boom()>')
    expect(view.querySelector('img')).toBeNull()
    expect(earlier.tagName).toBe('DETAILS')
    const buttons = [...view.querySelectorAll<HTMLElement>('.draft .button')]
    expect(buttons.map((button) => button.textContent)).toEqual(['Open the draft', 'Write it in my mail app', 'Copy reply'])
    buttons[2].click()
    await Promise.resolve()
    expect(writeText).toHaveBeenCalledWith('Hello Bo')
    expect(view.textContent).toContain('Not sent')
  })
  it('clears the prior copy reset timer on rapid double-clicks and announces polite status', async () => {
    vi.useFakeTimers()
    try {
      const writeText = vi.fn(async () => {})
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
      const { view } = draw('Reply needed.', {
        draft: { to: 'bo@acme.test', subject: 'Re: Scope', body: 'Hello Bo' },
      })
      const button = view.querySelector<HTMLButtonElement>('.draft button.button')!
      const live = view.querySelector<HTMLElement>('[aria-live="polite"]')!
      expect(live).toBeTruthy()

      button.click()
      await Promise.resolve()
      expect(button.textContent).toBe('Copied')
      expect(live.textContent).toBe('Copied')

      await vi.advanceTimersByTimeAsync(1500)
      button.click()
      await Promise.resolve()
      expect(button.textContent).toBe('Copied')
      expect(live.textContent).toBe('Copied')

      // 600ms later is past the first click's 2000ms timer, but must stay 'Copied' for the second click.
      await vi.advanceTimersByTimeAsync(600)
      expect(button.textContent).toBe('Copied')

      await vi.advanceTimersByTimeAsync(1400)
      expect(button.textContent).toBe('Copy reply')
      expect(live.textContent).toBe('')
    } finally {
      vi.useRealTimers()
    }
  })
  it('gives every theme variable in noticeStyles a fallback value and stacks fields on narrow screens', () => {
    const bareVars = [...noticeStyles.matchAll(/var\((--p-[a-z0-9-]+)\s*\)/g)].map((m) => m[1])
    expect(bareVars).toEqual([])
    expect(noticeStyles).toMatch(/@media\s*\(max-width:\s*640px\)\s*\{[^}]*\.field\s*\{[^}]*flex-direction:\s*column[^}]*\}[^}]*\.field\s+\.value\s*\{[^}]*text-align:\s*left/)
  })
})

describe('checklist boxes', () => {
  it('are drawn by the shared checkbox rule', () => {
    const element = readFileSync(resolve(process.cwd(), 'src/notice.ts'), 'utf8')
    expect(element).toMatch(/from '@kickside\/ui-kit\/kx-checkbox\.css\?inline'/)
    expect(element).toMatch(/inlineCss: checkboxStyles \+ noticeStyles/)
    expect(noticeStyles).not.toMatch(/accent-color|\.tick input/)
  })
})

describe('ticks', () => {
  it('keeps ticks per item in the reader\'s profile and drops an emptied item', async () => {
    let stored: Record<string, unknown> = { other: { at: 1, keys: ['z'] } }
    get.mockImplementation(async () => ({ data: { success: true, value: structuredClone(stored) } }))
    put.mockImplementation(async (_path: string, body: { value: Record<string, unknown> }) => { stored = body.value; return { data: { success: true } } })
    await Promise.all([saveTicks('one', ['a']), saveTicks('two', ['b'])])
    expect(Object.keys(stored).sort()).toEqual(['one', 'other', 'two'])
    expect(await loadTicks('one')).toEqual(['a'])
    await saveTicks('one', [])
    expect(Object.keys(stored).sort()).toEqual(['other', 'two'])
  })
  it('reports a write the profile refused, and still writes the next one', async () => {
    get.mockResolvedValue({ data: { success: true, value: {} } })
    put.mockResolvedValueOnce({ data: { success: false } }).mockResolvedValueOnce({ data: { success: true } })
    await expect(saveTicks('one', ['a'])).rejects.toThrow()
    await expect(saveTicks('one', ['a'])).resolves.toBeUndefined()
  })
})
