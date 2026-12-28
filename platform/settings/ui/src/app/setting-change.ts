// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { host } from '@wippy-fe/proxy'

export interface DestructiveSetting {
  value_type: string
  value: unknown
  // A numeric zero may select a finite window rather than mean zero days.
  confirm_decrease?: boolean | { zero: number }
}

// Go's time.ParseDuration uses signed int64 nanoseconds (max ~292.47 years).
const MAX_GO_DURATION_SECONDS = 9223372036.854775
const MAX_SAFE_DAY_COUNT = Math.floor(Number.MAX_SAFE_INTEGER / 86400)

// Match platform/settings/src/defs.lua duration coercion exactly:
// either a positive integer-day shorthand (`^\d+d$` with count >= 1) OR
// Go's time.ParseDuration syntax (ns/us/µs/μs/ms/s/m/h, with no `d` unit).
// Compare quantities, never their display strings.
export function parseDurationSeconds(value: unknown): number {
  if (typeof value !== 'string' || value.length === 0) throw new Error('Invalid retention duration')
  const dayMatch = /^(\d+)d$/.exec(value)
  if (dayMatch) {
    const days = Number(dayMatch[1])
    if (!Number.isSafeInteger(days) || days < 1 || days > MAX_SAFE_DAY_COUNT) throw new Error('Invalid retention duration')
    return days * 86400
  }
  if (/^[+-]?0$/.test(value)) return 0
  const sign = value.startsWith('-') ? -1 : 1
  const body = value.replace(/^[+-]/, '')
  const part = /(\d+(?:\.\d*)?|\.\d+)(ns|us|µs|μs|ms|s|m|h)/gy
  const units: Record<string, number> = { ns: 1e-9, us: 1e-6, µs: 1e-6, μs: 1e-6, ms: 1e-3, s: 1, m: 60, h: 3600 }
  let total = 0, end = 0, match: RegExpExecArray | null
  while ((match = part.exec(body))) {
    total += Number(match[1]) * units[match[2]]
    end = part.lastIndex
  }
  if (!end || end !== body.length || !Number.isFinite(total) || total > MAX_GO_DURATION_SECONDS) {
    throw new Error('Invalid retention duration')
  }
  return sign * total
}

export async function confirmSettingChange(s: DestructiveSetting, value: unknown, title: string, action: string): Promise<boolean> {
  if (!s.confirm_decrease) return true
  const window = (v: unknown) => {
    if (s.value_type === 'duration') return parseDurationSeconds(v)
    const n = Number(v)
    if (s.value_type !== 'int' || !Number.isFinite(n)) throw new Error('Retention confirmation requires an integer or duration')
    return n === 0 && typeof s.confirm_decrease === 'object' ? s.confirm_decrease.zero : n
  }
  const before = window(s.value), after = window(value)
  if (after >= before) return true
  const display = (raw: unknown, effective: number) => s.value_type === 'int' && Number(raw) !== effective
    ? `${raw} (${effective} effective)` : String(raw)
  return host.confirm({
    header: `Reduce ${title}?`,
    message: `${title}: ${display(s.value, before)} → ${display(value, after)}. Existing data outside the shorter retention window may be permanently deleted. This cannot be undone.`,
    icon: 'tabler:alert-triangle', acceptLabel: action, rejectLabel: 'Cancel', acceptClass: 'p-button-danger',
  })
}
