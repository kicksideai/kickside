// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* A module job lints every namespace its own tree declares, tests included, and no dependency. */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SCRIPT = path.join(ROOT, 'scripts', 'lint_namespaces.mjs')

function namespaces(mod) {
  const output = execFileSync(process.execPath, [SCRIPT, mod], { encoding: 'utf8' }).trim()
  if (!output) return []
  const words = output.split(/\s+/)
  assert.deepEqual(
    words.filter((_, i) => i % 2 === 0),
    Array(Math.floor(words.length / 2)).fill('--ns'),
    output,
  )
  return words.filter((_, i) => i % 2 === 1)
}

function withTempDir(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lint-ns-'))
  try {
    fn(dir)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

test('declared namespaces of source and harness are listed once and sorted', () => {
  withTempDir((mod) => {
    for (const [rel, ns] of [
      ['src/_index.yaml', 'kickside.example'],
      ['src/api/_index.yaml', 'kickside.example.api'],
      ['test/src/_index.yaml', 'app'],
      ['test/src/more/_index.yaml', 'app'],
      ['test/stubs/_index.yaml', 'kickside.channel'],
    ]) {
      const target = path.join(mod, ...rel.split('/'))
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, `version: "1.0"\nnamespace: ${ns}\nentries: []\n`)
    }
    assert.deepEqual(namespaces(mod), ['app', 'kickside.channel', 'kickside.example', 'kickside.example.api'])
  })
})

test('frontend dependency and build output trees are not namespaces of the module', () => {
  withTempDir((mod) => {
    for (const [rel, ns] of [
      ['src/_index.yaml', 'kickside.example'],
      ['ui/node_modules/x/_index.yaml', 'vendor.pkg'],
      ['test/.wippy/modules/x/_index.yaml', 'wippy.dependency'],
      ['ui/src/_index.yaml', 'ui.thing'],
    ]) {
      const target = path.join(mod, ...rel.split('/'))
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, `namespace: ${ns}\nentries: []\n`)
    }
    assert.deepEqual(namespaces(mod), ['kickside.example'])
  })
})

test('files without a namespace or entries are ignored', () => {
  withTempDir((mod) => {
    fs.writeFileSync(path.join(mod, 'wippy.yaml'), 'organization: kickside\nmodule: example\n')
    fs.mkdirSync(path.join(mod, 'src'))
    fs.writeFileSync(path.join(mod, 'src', '_index.yaml'), 'namespace: kickside.example\nentries: []\n')
    assert.deepEqual(namespaces(mod), ['kickside.example'])
  })
})

test('harness namespace of a repository module is linted', () => {
  const ns = namespaces(path.join(ROOT, 'core', 'jobs'))
  assert.ok(ns.includes('app'))
  assert.ok(ns.includes('kickside.core.jobs'))
})

test('every module lint target lints the namespaces of its own tree', () => {
  const jobs = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
  const modules = [...new Set(jobs.map(row => row.module))].filter(m => m !== 'app' && m !== 'platform/ui-kit').sort()
  for (const mod of modules) {
    const makefile = fs.readFileSync(path.join(ROOT, mod, 'Makefile'), 'utf8')
    assert.match(makefile, /^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) \$\$\(node \.\.\/\.\.\/\.\.\/scripts\/lint_namespaces\.mjs \.\.\)$/m, mod)
    assert.doesNotMatch(makefile, /^\tcd test && wippy lint \$\(WIPPY_LINT_ARGS\) .*--ns /m, mod)
  }
})
