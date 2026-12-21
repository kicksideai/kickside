import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8')
const moduleCss = read('src/styles.css')
const controlsCss = read('node_modules/@kickside/ui-kit/kx-controls.css')

describe('agent checkbox theme contract', () => {
  it('does not restyle native checkbox internals', () => {
    expect(moduleCss).not.toMatch(/\.kx-toggle input/)
    expect(moduleCss).not.toMatch(/\.kx-toggle input::before/)
  })

  // Destructive button contrast comes from the theme tokens; the module sheet
  // keeps no local override and the shared ui-kit rule uses the contrast token.
  it('leaves destructive button contrast to the theme', () => {
    expect(moduleCss).not.toMatch(/\.kx-btn-danger/)
    expect(moduleCss).not.toMatch(/\.p-button-danger\s*\{/)
    expect(controlsCss).toMatch(/\.kx-btn-danger\s*\{[^}]*color:\s*var\(--p-danger-contrast-color\)/)
  })
})
