import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(resolve(process.cwd(), path), 'utf8')

describe('automation checkbox theme contract', () => {
  it.each([
    ['manager', read('src/styles.css'), '.kx-check'],
    ['trigger editor', read('src/trigger-config/styles.css'), '.kx-tc-check input'],
  ])('%s owns the complete native checkbox appearance', (_name, css, selector) => {
    expect(css).toContain('appearance: none')
    expect(css).toContain('width: 18px')
    expect(css).toContain(`${selector}:checked`)
    expect(css).toContain(`${selector}:focus-visible`)
    expect(css).toContain(`${selector}:disabled`)
    expect(css).toContain('var(--p-button-primary-color)')
  })

  // Destructive button contrast comes from the theme tokens; the module sheet
  // keeps no local override and the shared ui-kit rule uses the contrast token.
  it('leaves destructive button contrast to the theme', () => {
    const css = read('src/styles.css')
    const controlsCss = read('node_modules/@kickside/ui-kit/kx-controls.css')
    expect(css).not.toMatch(/\.kx-btn-danger/)
    expect(css).not.toMatch(/\.p-button-danger\s*\{/)
    expect(controlsCss).toMatch(/\.kx-btn-danger\s*\{[^}]*color:\s*var\(--p-danger-contrast-color\)/)
  })
})
