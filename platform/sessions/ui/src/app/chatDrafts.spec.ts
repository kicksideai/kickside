// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { createChatDrafts } from './chatDrafts'

it('retains a draft for its session and discards it when authentication changes', async () => {
  let credential = 'first-instance'
  const drafts = createChatDrafts(() => credential)
  drafts.write('one', 'unsent')

  expect(await drafts.read('one')).toBe('unsent')
  expect(await drafts.read('two')).toBe('')

  credential = 'second-instance'
  expect(await drafts.read('one')).toBeUndefined()
  drafts.write('one', 'late input from the previous instance')
  credential = 'first-instance'
  expect(await drafts.read('one')).toBeUndefined()
})

it('keeps the newest draft even when it exceeds the send limit', async () => {
  const drafts = createChatDrafts(() => 'signed-in')
  const latest = 'a'.repeat(65_537)
  drafts.write('one', 'older draft')
  drafts.write('one', latest)

  expect(await drafts.read('one') === latest).toBe(true)
  drafts.write('one', 'trimmed draft')
  expect(await drafts.read('one')).toBe('trimmed draft')
})
