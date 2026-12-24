// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))

const nodeStyles = readFileSync(resolve(HERE, '../../styles/nodes.css'), 'utf8')

describe('docked outcome port tray layout', () => {
  it('docks output and Failed port pills cleanly inside the card footer without hanging overflow', () => {
    expect(nodeStyles).toMatch(/\.wfn-ports\s*\{[^}]*display:\s*grid[^}]*border-top:/s)
    expect(nodeStyles).toMatch(/\.wfn-port-pill\s*\{[^}]*cursor:\s*pointer/s)
    expect(nodeStyles).toMatch(/\.wfn-port-pill--err\s*\{[^}]*color:\s*var\(--kx-ink-danger\)/s)
    expect(nodeStyles).not.toContain('.wfn-lock')
  })
})
