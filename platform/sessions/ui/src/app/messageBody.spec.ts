// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { HIDDEN_BODY, messageBody } from './messageBody.ts'

describe('messageBody', () => {
  it('says the details are hidden when Session withholds the row data', () => {
    expect(messageBody({ data: null })).toEqual({ text: HIDDEN_BODY, hidden: true })
  })

  it('treats a row without a data field as hidden', () => {
    expect(messageBody({} as { data: string | null })).toEqual({ text: HIDDEN_BODY, hidden: true })
  })

  it('keeps an empty body for an empty string', () => {
    expect(messageBody({ data: '' })).toEqual({ text: '', hidden: false })
  })

  it('shows a JSON string as text', () => {
    expect(messageBody({ data: JSON.stringify('hello') })).toEqual({ text: 'hello', hidden: false })
  })

  it('shows the text, content or message field of a JSON object', () => {
    expect(messageBody({ data: JSON.stringify({ text: 'a' }) }).text).toBe('a')
    expect(messageBody({ data: JSON.stringify({ content: 'b' }) }).text).toBe('b')
    expect(messageBody({ data: JSON.stringify({ message: 'c' }) }).text).toBe('c')
  })

  it('prints other JSON objects indented', () => {
    expect(messageBody({ data: '{"arguments":{"id":1}}' })).toEqual({
      text: JSON.stringify({ arguments: { id: 1 } }, null, 2),
      hidden: false,
    })
  })

  it('shows data that is not JSON as it is', () => {
    expect(messageBody({ data: 'plain text' })).toEqual({ text: 'plain text', hidden: false })
  })
})
