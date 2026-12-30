// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api, loadByTagName } from '@wippy-fe/proxy'
import { readNotice } from './notice-content'
import { webComponent } from './notice'

vi.mock('@wippy-fe/webcomponent-core', () => ({
  WippyElement: class {},
  define: vi.fn(),
}))

const content = '## What changed\n\n**Discount update**\n- Review the terms.\n- Confirm the date.\n\n<img src=x onerror="alert(1)"><script>alert(1)</script>\n[unsafe](javascript:alert(1))'
const hosts: HTMLElement[] = []

afterEach(() => {
  for (const host of hosts.splice(0)) host.remove()
  vi.mocked(loadByTagName).mockClear()
  vi.mocked(api.get).mockReset()
  vi.mocked(api.put).mockReset()
})

async function mountNotice(source = content, extra: { itemId?: string; itemTitle?: string; dataMeta?: string } = {}) {
  const Notice = await webComponent()
  const notice = new Notice()
  const host = document.createElement('div')
  hosts.push(host)
  document.body.appendChild(host)
  const shadow = host.attachShadow({ mode: 'open' })
  const container = document.createElement('div')
  shadow.appendChild(container)
  const dataMeta = extra.dataMeta ?? JSON.stringify({ fields: [{ label: 'Terms <img src=x>', value: '"Annual" & <script>alert(2)</script>' }] })
  Reflect.get(notice, 'onMount').call(notice, shadow, container, {
    content: source,
    dataMeta,
    itemId: extra.itemId ?? '',
    itemTitle: extra.itemTitle ?? '',
  })
  return { notice, container, dataMeta }
}

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej })
  return { promise, resolve, reject }
}

function rowKey(markdown: string, index: number): string {
  const rows = readNotice(markdown).sections.flatMap((section) => section.blocks.flatMap((block) => (block.kind === 'actions' ? block.rows : [])))
  return rows[index].key
}

async function flushMicrotasks() {
  for (let i = 0; i < 32; i += 1) await Promise.resolve()
}

describe('notice content renderer', () => {
  it('passes headings, bold, lists and untrusted HTML unchanged to the shared Markdown renderer', async () => {
    const { container } = await mountNotice()
    expect(loadByTagName).toHaveBeenCalledWith('wc-render-markdown', { timeoutMs: 8000 })
    const renderer = container.querySelector('wc-render-markdown')
    expect(renderer).not.toBeNull()
    expect(renderer!.getAttribute('source')).toBe(content)
    expect(container.querySelector('img, script, [onerror]')).toBeNull()
  })

  it('keeps metadata fields escaped beside the Markdown body', async () => {
    const { container } = await mountNotice()
    expect(container.querySelector('.label')?.textContent).toBe('Terms <img src=x>')
    expect(container.querySelector('.value')?.textContent).toBe('"Annual" & <script>alert(2)</script>')
    expect(container.querySelector('img, script, [onerror]')).toBeNull()
  })

  it('forwards updated content and retains metadata fields', async () => {
    const { notice, container, dataMeta } = await mountNotice('Plain text')
    const updated = '# Updated\n\n**Read this**\n\n- First\n- Second'
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: updated, dataMeta })
    expect(container.querySelector('wc-render-markdown')?.getAttribute('source')).toBe(updated)
    expect(container.querySelectorAll('.field')).toHaveLength(1)
  })

  it('renders metadata without creating an empty Markdown body', async () => {
    const { container } = await mountNotice('')
    expect(container.querySelector('wc-render-markdown')).toBeNull()
    expect(container.querySelectorAll('.field')).toHaveLength(1)
  })
})

describe('notice tick persistence and async safety', () => {
  it('keeps newer props when loadTicks resolves after onPropsChanged', async () => {
    const load = deferred<{ data: { success: boolean; value: Record<string, { at: number; keys: string[] }> } }>()
    vi.mocked(api.get).mockReturnValueOnce(load.promise as never)
    const initial = '1. Call Ada\n2. Call Bo'
    const updated = '1. Call Ada\n2. Call Bo\n3. Call Cy'
    const { notice, container } = await mountNotice(initial, { itemId: 'item-props', dataMeta: '' })

    Reflect.get(notice, 'onPropsChanged').call(notice, { content: updated, dataMeta: '', itemId: 'item-props', itemTitle: 'Updated' })
    expect(container.querySelectorAll('.row')).toHaveLength(3)

    load.resolve({ data: { success: true, value: { 'item-props': { at: 1, keys: [rowKey(initial, 0)] } } } })
    await flushMicrotasks()

    const boxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]
    expect(boxes).toHaveLength(3)
    expect(boxes.map((box) => box.checked)).toEqual([true, false, false])
    expect(container.querySelector('.progress')?.textContent).toBe('1 of 3 done')
  })

  it('preserves open details and local toggles when loadTicks resolves', async () => {
    const load = deferred<{ data: { success: boolean; value: Record<string, { at: number; keys: string[] }> } }>()
    const stored: Record<string, { at: number; keys: string[] }> = {}
    vi.mocked(api.get)
      .mockReturnValueOnce(load.promise as never)
      .mockImplementation(async () => ({ data: { success: true, value: structuredClone(stored) } }) as never)
    vi.mocked(api.put).mockResolvedValue({ data: { success: true } } as never)

    const longBg = 'Background context words. '.repeat(40)
    const body = `## Next steps\n1. Call Ada\n2. Call Bo\n\n## Background\n${longBg}`
    const { container } = await mountNotice(body, { itemId: 'item-race', dataMeta: '' })

    const fold = container.querySelector<HTMLDetailsElement>('details.fold')!
    fold.open = true
    const boxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]
    boxes[1].click()
    expect(boxes[1].checked).toBe(true)

    // Server returns row 0 ticked and an explicit untick for row 1; local toggle on row 1 must win.
    load.resolve({ data: { success: true, value: { 'item-race': { at: 1, keys: [rowKey(body, 0), `!${rowKey(body, 1)}`] } } } })
    await flushMicrotasks()

    expect(container.querySelector<HTMLDetailsElement>('details.fold')).toBe(fold)
    expect(fold.open).toBe(true)
    expect([...container.querySelectorAll<HTMLInputElement>('.row input')].map((box) => box.checked)).toEqual([true, true])
    expect(container.querySelector('.progress')?.textContent).toBe('All 2 done')
  })

  it('does not leak saveTicks errors onto another item after switching', async () => {
    const failingSave = deferred<never>()
    vi.mocked(api.get).mockResolvedValue({ data: { success: true, value: {} } } as never)
    vi.mocked(api.put).mockReturnValueOnce(failingSave.promise as never)

    const { notice, container } = await mountNotice('1. Call Ada\n2. Call Bo', { itemId: 'item-a', dataMeta: '' })
    await flushMicrotasks()

    container.querySelector<HTMLInputElement>('.row input')!.click()
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: '1. Review B\n2. Ship B', dataMeta: '', itemId: 'item-b', itemTitle: 'Item B' })
    await flushMicrotasks()

    failingSave.reject(new Error('profile unavailable'))
    await flushMicrotasks()

    expect(container.querySelector('.note')).toBeNull()
  })

  it('persists unchecking a markdown - [x] task item across redraws and reloads', async () => {
    let stored: Record<string, { at: number; keys: string[] }> = {}
    vi.mocked(api.get).mockImplementation(async () => ({ data: { success: true, value: structuredClone(stored) } }) as never)
    vi.mocked(api.put).mockImplementation(async (_path: string, body: unknown) => {
      stored = (body as { value: Record<string, { at: number; keys: string[] }> }).value
      return { data: { success: true } } as never
    })

    const tasks = '- [x] Send notes\n- [ ] Call Ada'
    const firstKey = rowKey(tasks, 0)
    const { notice, container } = await mountNotice(tasks, { itemId: 'item-task', dataMeta: '' })
    await flushMicrotasks()

    const firstBox = container.querySelector<HTMLInputElement>('.row input')!
    expect(firstBox.checked).toBe(true)
    firstBox.click()
    await flushMicrotasks()

    expect(stored['item-task']?.keys).toEqual([`!${firstKey}`])
    expect(container.querySelector('.progress')?.textContent).toBe('0 of 2 done')

    // Redraw same item with updated title -> stays unchecked.
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: tasks, dataMeta: '', itemId: 'item-task', itemTitle: 'Updated title' })
    expect(container.querySelector<HTMLInputElement>('.row input')!.checked).toBe(false)
    expect(container.querySelector('.progress')?.textContent).toBe('0 of 2 done')

    // Reload fresh element -> restored untick keeps - [x] unchecked.
    const reloaded = await mountNotice(tasks, { itemId: 'item-task', dataMeta: '' })
    await flushMicrotasks()
    expect(reloaded.container.querySelector<HTMLInputElement>('.row input')!.checked).toBe(false)
    expect(reloaded.container.querySelector('.progress')?.textContent).toBe('0 of 2 done')
  })

  it('delta-merges early clicks even if user immediately switches items before loadTicks resolves', async () => {
    const load = deferred<{ data: { success: boolean; value: Record<string, { at: number; keys: string[] }> } }>()
    let saved: Record<string, { at: number; keys: string[] }> | undefined
    const body = '1. Call Ada\n2. Call Bo'
    const keyA = rowKey(body, 0)
    const keyB = rowKey(body, 1)

    vi.mocked(api.get)
      .mockReturnValueOnce(load.promise as never)
      .mockResolvedValue({ data: { success: true, value: { 'item-early': { at: 1, keys: [keyA] } } } } as never)
    vi.mocked(api.put).mockImplementation(async (_path: string, payload: unknown) => {
      saved = (payload as { value: Record<string, { at: number; keys: string[] }> }).value
      return { data: { success: true } } as never
    })

    const { notice, container } = await mountNotice(body, { itemId: 'item-early', dataMeta: '' })
    const boxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]

    // Click task B BEFORE initial loadTicks resolves, then immediately switch to another item.
    boxes[1].click()
    expect(boxes[1].checked).toBe(true)
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: '1. Other task\n2. Second', dataMeta: '', itemId: 'item-other', itemTitle: 'Other' })
    await flushMicrotasks()

    // FIFO queue holds patchTicks behind the pending initial loadTicks until load resolves.
    expect(api.put).not.toHaveBeenCalled()
    load.resolve({ data: { success: true, value: { 'item-early': { at: 1, keys: [keyA] } } } })
    await flushMicrotasks()

    // Delta write persisted B merged with server's A even though we switched away before loadTicks settled.
    expect(api.put).toHaveBeenCalledTimes(1)
    expect(saved?.['item-early']?.keys?.slice().sort()).toEqual([keyA, keyB].sort())
  })

  it('preserves server ticks [A, B] when initial loadTicks fails and user clicks row C', async () => {
    const body = '1. Call Ada\n2. Call Bo\n3. Call Cy'
    const keyA = rowKey(body, 0)
    const keyB = rowKey(body, 1)
    const keyC = rowKey(body, 2)
    let saved: Record<string, { at: number; keys: string[] }> | undefined

    vi.mocked(api.get)
      .mockRejectedValueOnce(new Error('transient read error'))
      .mockResolvedValue({ data: { success: true, value: { 'item-fail': { at: 1, keys: [keyA, keyB] } } } } as never)
    vi.mocked(api.put).mockImplementation(async (_path: string, payload: unknown) => {
      saved = (payload as { value: Record<string, { at: number; keys: string[] }> }).value
      return { data: { success: true } } as never
    })

    const { container } = await mountNotice(body, { itemId: 'item-fail', dataMeta: '' })
    await flushMicrotasks()

    const boxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]
    boxes[2].click()
    await flushMicrotasks()

    expect(api.put).toHaveBeenCalledTimes(1)
    expect(saved?.['item-fail']?.keys?.slice().sort()).toEqual([keyA, keyB, keyC].sort())
  })

  it('keeps the save-error banner visible for failed row C when row A succeeds, and clears once row C succeeds', async () => {
    const body = '1. Call Ada\n2. Call Bo\n3. Call Cy'
    vi.mocked(api.get).mockResolvedValue({ data: { success: true, value: {} } } as never)
    vi.mocked(api.put)
      .mockRejectedValueOnce(new Error('save C failed'))
      .mockResolvedValue({ data: { success: true } } as never)

    const { notice, container } = await mountNotice(body, { itemId: 'item-banner', dataMeta: '' })
    await flushMicrotasks()

    const boxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]
    // Row C fails to save -> banner appears.
    boxes[2].click()
    await flushMicrotasks()
    expect(container.querySelector('.note')?.textContent).toContain('Could not save your checklist change')

    // Same-item prop refresh (redraw) MUST keep the unsaved-change warning banner visible.
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: body, dataMeta: '', itemId: 'item-banner', itemTitle: 'Updated title' })
    expect(container.querySelector('.note')?.textContent).toContain('Could not save your checklist change')

    // Row A succeeds -> banner MUST stay visible because row C is still unsaved!
    const refreshedBoxes = [...container.querySelectorAll<HTMLInputElement>('.row input')]
    refreshedBoxes[0].click()
    await flushMicrotasks()
    expect(container.querySelector('.note')?.textContent).toContain('Could not save your checklist change')

    // Retrying row C succeeds -> failedKeys is now empty -> banner element is removed from DOM.
    refreshedBoxes[2].click()
    await flushMicrotasks()
    expect(container.querySelector('.note')).toBeNull()
  })

  it('serializes loadTicks behind in-flight patchTicks so switching A -> B -> A never reads stale state', async () => {
    const bodyA = '1. Call Ada\n2. Call Bo'
    const bodyB = '1. Review B\n2. Ship B'
    const keyA0 = rowKey(bodyA, 0)
    let stored: Record<string, { at: number; keys: string[] }> = {}
    const writeGate = deferred<{ data: { success: boolean } }>()

    vi.mocked(api.get).mockImplementation(async () => ({ data: { success: true, value: structuredClone(stored) } }) as never)
    vi.mocked(api.put).mockImplementation(async (_path: string, payload: unknown) => {
      const result = await writeGate.promise
      stored = (payload as { value: Record<string, { at: number; keys: string[] }> }).value
      return result as never
    })

    const { notice, container } = await mountNotice(bodyA, { itemId: 'item-seq-a', dataMeta: '' })
    await flushMicrotasks()

    // Tick row 0 on A (write is held open by writeGate).
    container.querySelector<HTMLInputElement>('.row input')!.click()
    await flushMicrotasks()
    expect(api.put).toHaveBeenCalledTimes(1)

    // Switch A -> B -> A while patchTicks(A) is still in flight.
    const getsBeforeReturn = vi.mocked(api.get).mock.calls.length
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: bodyB, dataMeta: '', itemId: 'item-seq-b', itemTitle: 'B' })
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: bodyA, dataMeta: '', itemId: 'item-seq-a', itemTitle: 'A' })
    await flushMicrotasks()
    // Neither B nor A read may race ahead of the in-flight PUT!
    expect(vi.mocked(api.get).mock.calls.length).toBe(getsBeforeReturn)

    // Release the write -> stored now contains keyA0 -> queued loadTicks(A) runs and restores row 0 checked.
    writeGate.resolve({ data: { success: true } })
    await flushMicrotasks()
    expect(stored['item-seq-a']?.keys).toEqual([keyA0])
    expect(container.querySelector<HTMLInputElement>('.row input')!.checked).toBe(true)
  })

  it('ignores a stale loadTicks GET from an earlier visit after switching A -> B -> A', async () => {
    const bodyA = '1. Call Ada\n2. Call Bo'
    const bodyB = '1. Review B\n2. Ship B'
    const keyA0 = rowKey(bodyA, 0)
    const keyA1 = rowKey(bodyA, 1)
    const staleGetA = deferred<{ data: { success: boolean; value: Record<string, { at: number; keys: string[] }> } }>()

    vi.mocked(api.get)
      .mockReturnValueOnce(staleGetA.promise as never)
      .mockResolvedValueOnce({ data: { success: true, value: {} } } as never)
      .mockResolvedValueOnce({ data: { success: true, value: { 'item-aba': { at: 2, keys: [keyA1] } } } } as never)

    const { notice, container } = await mountNotice(bodyA, { itemId: 'item-aba', dataMeta: '' })
    // Switch A -> B -> A while GET #1 for A is still pending.
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: bodyB, dataMeta: '', itemId: 'item-aba-b', itemTitle: 'B' })
    Reflect.get(notice, 'onPropsChanged').call(notice, { content: bodyA, dataMeta: '', itemId: 'item-aba', itemTitle: 'A' })
    await flushMicrotasks()

    // Now stale GET #1 (carrying old keyA0) settles -> restoreSeq MUST ignore it, and FIFO GET #3 applies keyA1.
    staleGetA.resolve({ data: { success: true, value: { 'item-aba': { at: 1, keys: [keyA0] } } } })
    await flushMicrotasks()
    expect([...container.querySelectorAll<HTMLInputElement>('.row input')].map((b) => b.checked)).toEqual([false, true])
  })
})
