// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { resolveSpec } from './spec'

describe('event source history', () => {
  const source = 'fixture:record_created'
  const rows = [{ id: source, surface: 'events', event: 'fixture:record.created' }]

  it.each([{ since: '2026-01-02T00:00:00Z' }, { last_days: 7 }])(
    'allows %j when the consumer supports date backfill',
    (backfill) => {
      const trigger = { v: 2, source, backfill }
      expect(resolveSpec(trigger, rows, true).resolution).toMatchObject({
        mode: 'watch',
        spec: { backfill },
      })
      expect(resolveSpec(trigger, rows).error).toBeDefined()
    },
  )
})
