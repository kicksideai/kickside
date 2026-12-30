// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const repo = resolve(__dirname, '../../../../../../')
const css = (name: string) => readFileSync(join(repo, 'app/facade-src/custom', name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

function rule(sheet: string, selector: string) {
  for (const [, selectors, body] of css(sheet).matchAll(/([^{}]*)\{([^}]*)\}/g)) {
    if (selectors.trim() === selector) return body
  }
  return ''
}

// The theme sheet hardcodes dialog spacing and ignores the --p-dialog-* tokens.
describe('dialog chrome', () => {
  it.each([
    ['.p-dialog.p-dialog', 'border-radius', '--p-dialog-border-radius'],
    ['.p-dialog.p-dialog > .p-dialog-header', 'padding', '--p-dialog-header-padding'],
    ['.p-dialog.p-dialog > .p-dialog-header', 'border-bottom', '--p-dialog-header-border-color'],
    ['.p-dialog.p-dialog > .p-dialog-header > .p-dialog-title', 'font-size', '--p-dialog-title-font-size'],
    ['.p-dialog.p-dialog > .p-dialog-footer', 'padding', '--p-dialog-footer-padding'],
    ['.p-dialog.p-dialog > .p-dialog-footer', 'border-top', '--p-dialog-footer-border-color'],
    ['div.p-dialog-content', 'padding', '--p-dialog-content-padding'],
  ])('%s takes its %s from %s', (selector, property, token) => {
    expect(rule('20-dialog.css', selector)).toMatch(new RegExp(`(^|[\\s;])${property}:[^;]*var\\(${token}\\)`))
  })

  it('gives every confirm window the same width', () => {
    expect(rule('50-confirmdialog.css', '.p-dialog.p-confirmdialog')).toContain('width: min(440px, calc(100vw - 32px))')
  })
})

it('embedded components keep the font of the page around them', () => {
  const children = readFileSync(join(repo, 'app/facade-src/children/05-font-inheritance.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  expect(children).toMatch(/:host \{\s*font-family: inherit;\s*\}/)
})

// The theme sheet hardcodes field colours and corners and ignores the --p-select-* and --p-inputtext-* tokens.
describe('fields', () => {
  const select = ['.p-select.p-select', '.p-select.p-select:not(.w-theme-light *):not(.w-theme-light)', '.p-select.p-select:is(.w-theme-dark, .w-theme-dark *)'].join(',\n')
  const input = ['.p-inputtext.p-component', '.p-inputtext.p-component:not(.w-theme-light *):not(.w-theme-light)', '.p-inputtext.p-component:is(.w-theme-dark, .w-theme-dark *)'].join(',\n')
  it.each([
    ['80-select.css', select, 'background', '--p-select-background'],
    ['80-select.css', select, 'border-color', '--p-select-border-color'],
    ['80-select.css', select, 'border-radius', '--p-select-border-radius'],
    ['80-select.css', select, 'box-shadow', '--p-select-shadow'],
    ['30-inputtext.css', input, 'background', '--p-inputtext-background'],
    ['30-inputtext.css', input, 'border-color', '--p-inputtext-border-color'],
    ['30-inputtext.css', input, 'border-radius', '--p-inputtext-border-radius'],
    ['30-inputtext.css', ':is(input, textarea):placeholder-shown::placeholder', 'color', '--p-inputtext-placeholder-color'],
  ])('%s: %s takes its %s from %s', (sheet, selector, property, token) => {
    expect(rule(sheet, selector)).toMatch(new RegExp(`(^|[\\s;])${property}:[^;]*var\\(${token}\\)`))
  })
})

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : sources(path)
    return /\.(vue|ts)$/.test(entry.name) && !/\.(test|spec)\.ts$/.test(entry.name) ? [path] : []
  })
}

function confirmCalls() {
  const roots = [join(repo, 'app/frontend/applications/main/src')]
  for (const module of readdirSync(join(repo, 'platform'))) {
    const dir = join(repo, 'platform', module, 'ui/src')
    try { readdirSync(dir) } catch { continue }
    roots.push(dir)
  }
  return roots.flatMap(sources).flatMap(path => {
    const text = readFileSync(path, 'utf8')
    return [...text.matchAll(/(?:host\.confirm|confirm\.require)\(\{([\s\S]*?)\n\s*\}\)/g)]
      .map(match => ({ path: path.slice(repo.length + 1), options: match[1] }))
  })
}

// PrimeVue paints a button without options as the filled primary action.
it('every confirm window draws its way out as the quiet button', () => {
  const calls = confirmCalls()
  expect(calls.length).toBeGreaterThan(15)
  const loud = calls.filter(call => !/rejectProps:\s*\{\s*severity:\s*'secondary',\s*outlined:\s*true\s*\}/.test(call.options))
  expect(loud.map(call => call.path)).toEqual([])
})
