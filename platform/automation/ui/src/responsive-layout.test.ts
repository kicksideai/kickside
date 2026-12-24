// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))

describe('automation row composition', () => {
  it('reflows health, status, and actions cleanly without clipping narrow rows', () => {
    const css = readFileSync(join(HERE, 'styles.css'), 'utf8')

    // Wide rows keep identity, health sparkline, and ruler-aligned controls on one
    // line with a full-width footer for messages and declarative metrics beneath.
    expect(css).toContain('"main health controls"')
    expect(css).toContain('"foot foot   foot"')
    // Intermediate viewports (1024px) wrap the command bar cleanly into two rows.
    expect(css).toContain('@media (max-width: 1180px)')
    // Narrow/mobile viewports stack identity, health, controls, and footer cleanly
    // while keeping row actions wrapping without horizontal clipping.
    expect(css).toContain('@media (max-width: 760px)')
    expect(css).toContain('"controls"')
    expect(css).toMatch(/\.kx-actions\s*\{[^}]*flex-wrap:\s*wrap/s)
  })
})
