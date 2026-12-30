// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { host } from '@wippy-fe/proxy'

export interface DestructiveSetting {
  value_type: string
  value: unknown
  // A numeric zero may select a finite window rather than mean zero days.
  confirm_decrease?: boolean | { zero: number }
}

// Go's time.ParseDuration uses signed int64 nanoseconds (max 2^63 - 1 ns).
// Maximum whole-day shorthand within int64 ns is floor((2^63 - 1) / 86400e9) = 106751d.
const MAX_GO_POS_DURATION_NS = 9223372036854775807n
const MAX_GO_NEG_DURATION_NS = 9223372036854775808n
const MAX_DURATION_DAYS = 106751n

const GO_UNIT_NS: Record<string, bigint> = {
  ns: 1n,
  us: 1_000n,
  'µs': 1_000n,
  'μs': 1_000n,
  ms: 1_000_000n,
  s: 1_000_000_000n,
  m: 60_000_000_000n,
  h: 3_600_000_000_000n,
}

const DAY_NS = 86_400_000_000_000n

// Match platform/settings/src/defs.lua duration coercion exactly:
// either a positive integer-day shorthand (`^\d+d$` with 1 <= count <= 106751) OR
// Go's time.ParseDuration syntax (ns/us/µs/μs/ms/s/m/h, with no `d` unit) checked
// with exact BigInt nanosecond bounds matching Go's int64 time.Duration.
// Compare exact nanosecond quantities, never lossy float64 or display strings.
export function parseDurationNs(value: unknown): bigint {
  if (typeof value !== 'string' || value.length === 0) throw new Error('Invalid retention duration')
  const dayMatch = /^(\d+)d$/.exec(value)
  if (dayMatch) {
    const trimmed = dayMatch[1].replace(/^0+/, '') || '0'
    if (trimmed.length > 6) throw new Error('Invalid retention duration')
    const days = BigInt(trimmed)
    if (days < 1n || days > MAX_DURATION_DAYS) throw new Error('Invalid retention duration')
    return days * DAY_NS
  }
  if (/^[+-]?0$/.test(value)) return 0n
  const neg = value.startsWith('-')
  const maxNs = neg ? MAX_GO_NEG_DURATION_NS : MAX_GO_POS_DURATION_NS
  const body = value.replace(/^[+-]/, '')
  const part = /(\d+(?:\.\d*)?|\.\d+)(ns|us|µs|μs|ms|s|m|h)/gy
  let totalNs = 0n, end = 0, match: RegExpExecArray | null
  while ((match = part.exec(body))) {
    const unitNs = GO_UNIT_NS[match[2]]
    const [intRaw, fracRaw = ''] = match[1].split('.')
    const intTrimmed = (intRaw || '').replace(/^0+/, '') || '0'
    if (intTrimmed.length > 20) throw new Error('Invalid retention duration')
    const intVal = BigInt(intTrimmed)
    if (intVal > maxNs / unitNs) throw new Error('Invalid retention duration')
    let partNs = intVal * unitNs
    if (fracRaw.length > 0) {
      // Scale fractional digits exactly in nanoseconds (truncating sub-ns digits like Go time.ParseDuration).
      const kept = fracRaw.slice(0, 18)
      const scale = 10n ** BigInt(kept.length)
      partNs += (BigInt(kept) * unitNs) / scale
    }
    if (partNs > maxNs - totalNs) throw new Error('Invalid retention duration')
    totalNs += partNs
    end = part.lastIndex
  }
  if (!end || end !== body.length) {
    throw new Error('Invalid retention duration')
  }
  return neg ? -totalNs : totalNs
}

export function parseDurationSeconds(value: unknown): number {
  return Number(parseDurationNs(value)) / 1e9
}

export async function confirmSettingChange(s: DestructiveSetting, value: unknown, title: string, action: string): Promise<boolean> {
  if (!s.confirm_decrease) return true
  if (s.value_type === 'duration') {
    const beforeNs = parseDurationNs(s.value)
    const afterNs = parseDurationNs(value)
    if (afterNs >= beforeNs) return true
    return host.confirm({
      header: `Reduce ${title}?`,
      message: `${title}: ${String(s.value)} → ${String(value)}. Existing data outside the shorter retention window may be permanently deleted. This cannot be undone.`,
      icon: 'tabler:alert-triangle', acceptLabel: action, rejectLabel: 'Cancel',
      acceptProps: { severity: 'danger' },
      rejectProps: { severity: 'secondary', outlined: true },
    })
  }
  const intWindow = (v: unknown) => {
    const n = Number(v)
    if (s.value_type !== 'int' || !Number.isFinite(n)) throw new Error('Retention confirmation requires an integer or duration')
    return n === 0 && typeof s.confirm_decrease === 'object' ? s.confirm_decrease.zero : n
  }
  const before = intWindow(s.value), after = intWindow(value)
  if (after >= before) return true
  const display = (raw: unknown, effective: number) => Number(raw) !== effective
    ? `${raw} (${effective} effective)` : String(raw)
  return host.confirm({
    header: `Reduce ${title}?`,
    message: `${title}: ${display(s.value, before)} → ${display(value, after)}. Existing data outside the shorter retention window may be permanently deleted. This cannot be undone.`,
    icon: 'tabler:alert-triangle', acceptLabel: action, rejectLabel: 'Cancel',
    acceptProps: { severity: 'danger' },
    rejectProps: { severity: 'secondary', outlined: true },
  })
}
