// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const confirmMock = vi.fn()
vi.mock('@wippy-fe/proxy', () => ({
  host: { confirm: (...args: unknown[]) => confirmMock(...args) },
}))

const { confirmSettingChange, parseDurationNs, parseDurationSeconds } = await import('./setting-change')

describe('setting-change duration parser parity with platform/settings/src/defs.lua', () => {
  beforeEach(() => {
    confirmMock.mockReset()
  })

  it('accepts positive integer-day shorthands and valid Go duration syntax with exact bigint nanosecond precision', () => {
    expect(parseDurationNs('1d')).toBe(86_400_000_000_000n)
    expect(parseDurationNs('7d')).toBe(7n * 86_400_000_000_000n)
    expect(parseDurationNs('106751d')).toBe(106751n * 86_400_000_000_000n)
    expect(parseDurationNs('72h')).toBe(72n * 3_600_000_000_000n)
    expect(parseDurationNs('15m')).toBe(900_000_000_000n)
    expect(parseDurationNs('1h30m')).toBe(5_400_000_000_000n)
    expect(parseDurationNs('500ms')).toBe(500_000_000n)
    expect(parseDurationNs('0.5h')).toBe(1_800_000_000_000n)
    expect(parseDurationNs('0')).toBe(0n)
    expect(parseDurationNs('2562047h47m16.854775807s')).toBe(9223372036854775807n)
    expect(parseDurationNs('2562047h47m16.854775806s')).toBe(9223372036854775806n)
    expect(parseDurationSeconds('1d')).toBe(86400)
    expect(parseDurationSeconds('500ms')).toBe(0.5)
  })

  it('rejects compound, fractional, signed, overflowing, or zero day shorthands just like defs.lua', () => {
    for (const bad of ['0d', '00d', '-3d', '+3d', '0.5d', '3.5d', '1d12h', '12h1d', '106752d', '99999999999999999999d', '3000000h', '2562047h47m16.854775808s', 'abc', '', 3, null, undefined]) {
      expect(() => parseDurationNs(bad), `expected ${String(bad)} to throw`).toThrow('Invalid retention duration')
    }
  })

  it('prompts only when shortening a retention duration (down to 1ns at int64 max) and handles zero-as-unlimited int caps', async () => {
    confirmMock.mockResolvedValue(true)

    // Increasing 3d -> 7d requires no confirmation.
    expect(await confirmSettingChange({ value_type: 'duration', value: '3d', confirm_decrease: true }, '7d', 'Run retention', 'Save')).toBe(true)
    expect(confirmMock).not.toHaveBeenCalled()

    // Decreasing 3d (72h) -> 24h prompts for confirmation.
    expect(await confirmSettingChange({ value_type: 'duration', value: '3d', confirm_decrease: true }, '24h', 'Run retention', 'Save')).toBe(true)
    expect(confirmMock).toHaveBeenCalledOnce()

    // Equal int64 max duration does NOT prompt.
    confirmMock.mockReset()
    expect(await confirmSettingChange(
      { value_type: 'duration', value: '2562047h47m16.854775807s', confirm_decrease: true },
      '2562047h47m16.854775807s',
      'Run retention',
      'Save',
    )).toBe(true)
    expect(confirmMock).not.toHaveBeenCalled()

    // A 1-nanosecond decrease from int64 max MUST still prompt (exact bigint comparison, not float64).
    confirmMock.mockResolvedValue(false)
    expect(await confirmSettingChange(
      { value_type: 'duration', value: '2562047h47m16.854775807s', confirm_decrease: true },
      '2562047h47m16.854775806s',
      'Run retention',
      'Save',
    )).toBe(false)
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
