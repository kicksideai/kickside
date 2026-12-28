// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const confirmMock = vi.fn()
vi.mock('@wippy-fe/proxy', () => ({
  host: { confirm: (...args: unknown[]) => confirmMock(...args) },
}))

const { confirmSettingChange, parseDurationSeconds } = await import('./setting-change')

describe('setting-change duration parser parity with platform/settings/src/defs.lua', () => {
  beforeEach(() => {
    confirmMock.mockReset()
  })

  it('accepts positive integer-day shorthands and valid Go duration syntax up to int64 ns', () => {
    expect(parseDurationSeconds('1d')).toBe(86400)
    expect(parseDurationSeconds('7d')).toBe(7 * 86400)
    expect(parseDurationSeconds('106751d')).toBe(106751 * 86400)
    expect(parseDurationSeconds('72h')).toBe(72 * 3600)
    expect(parseDurationSeconds('15m')).toBe(900)
    expect(parseDurationSeconds('1h30m')).toBe(5400)
    expect(parseDurationSeconds('500ms')).toBe(0.5)
    expect(parseDurationSeconds('0.5h')).toBe(1800)
    expect(parseDurationSeconds('0')).toBe(0)
    expect(parseDurationSeconds('2562047h47m16.854775807s')).toBeCloseTo(9223372036.854776, 3)
  })

  it('rejects compound, fractional, signed, overflowing, or zero day shorthands just like defs.lua', () => {
    for (const bad of ['0d', '00d', '-3d', '+3d', '0.5d', '3.5d', '1d12h', '12h1d', '106752d', '99999999999999999999d', '3000000h', '2562047h47m16.854775808s', 'abc', '', 3, null, undefined]) {
      expect(() => parseDurationSeconds(bad), `expected ${String(bad)} to throw`).toThrow('Invalid retention duration')
    }
  })

  it('prompts only when shortening a retention duration and handles zero-as-unlimited int caps', async () => {
    confirmMock.mockResolvedValue(true)

    // Increasing 3d -> 7d requires no confirmation.
    expect(await confirmSettingChange({ value_type: 'duration', value: '3d', confirm_decrease: true }, '7d', 'Run retention', 'Save')).toBe(true)
    expect(confirmMock).not.toHaveBeenCalled()

    // Decreasing 3d (72h) -> 24h prompts for confirmation.
    expect(await confirmSettingChange({ value_type: 'duration', value: '3d', confirm_decrease: true }, '24h', 'Run retention', 'Save')).toBe(true)
    expect(confirmMock).toHaveBeenCalledOnce()

    // Decreasing from 0 (unlimited -> 100000 effective) to 200 prompts for confirmation.
    confirmMock.mockReset()
    confirmMock.mockResolvedValue(false)
    expect(await confirmSettingChange(
      { value_type: 'int', value: 0, confirm_decrease: { zero: 100000 } },
      200,
      'Max runs',
      'Save',
    )).toBe(false)
    expect(confirmMock).toHaveBeenCalledOnce()
    expect(confirmMock.mock.calls[0][0].message).toContain('0 (100000 effective) → 200')
  })
})
