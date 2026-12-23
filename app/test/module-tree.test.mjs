// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The application manifest supports local replacement trees with build inputs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

test('a local replacement excludes node dependencies and keeps sources', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'app-tree-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const write = (path, content) => {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, content)
  }
  const module = join(root, 'module')
  const source = join(module, 'src')
  write(join(module, 'wippy.yaml'), readFileSync(new URL('../wippy.yaml', import.meta.url), 'utf8'))
  write(join(source, '_index.yaml'), JSON.stringify({
    version: '1.0',
    namespace: 'app',
    entries: [{ name: 'module_tree_probe', kind: 'process.lua', source: 'file://probe.lua', method: 'run' }],
  }))
  write(join(source, 'probe.lua'), 'return {run = function() return true end}\n')
  for (const parent of ['', 'frontend', 'frontend/applications/main', 'templates/plugin/ui']) {
    const binary = join(module, parent, 'node_modules/.bin/tool')
    mkdirSync(dirname(binary), { recursive: true })
    symlinkSync('../tool/bin/tool.js', binary)
  }
  const consumer = join(root, 'consumer')
  write(join(consumer, 'wippy.yaml'), JSON.stringify({ organization: 'test', module: 'app-tree', directories: { src: 'src' } }))
  write(join(consumer, '.wippy.yaml'), JSON.stringify({
    version: '1.0',
    workspace: { replacements: { 'kickside/kickside': module } },
    registry: { dispatch_internal_kinds: ['registry.entry', 'ns.dependency'] },
  }))
  write(join(consumer, 'src/_index.yaml'), JSON.stringify({
    version: '1.0',
    namespace: 'test',
    entries: [
      { name: 'app', kind: 'ns.dependency', component: 'kickside/kickside', version: '*' },
      { name: 'terminal', kind: 'terminal.host', lifecycle: { auto_start: true } },
    ],
  }))
  const wippy = (...args) => {
    const result = spawnSync(process.env.WIPPY || 'wippy', args, { cwd: consumer, encoding: 'utf8', timeout: 60000 })
    assert.ifError(result.error)
    return { status: result.status, output: result.stdout + result.stderr }
  }

  let loaded = wippy('update', '--src-dir', 'src')
  assert.equal(loaded.status, 0, loaded.output)
  assert.match(readFileSync(join(consumer, 'wippy.lock'), 'utf8'), /kickside\/kickside/)
  loaded = wippy('run', '-x', 'app:module_tree_probe')
  assert.equal(loaded.status, 0, loaded.output)
  symlinkSync('probe.lua', join(source, 'unexcluded.lua'))
  const rejected = wippy('run', '-x', 'app:module_tree_probe')
  assert.notEqual(rejected.status, 0, rejected.output)
  assert.ok(rejected.output.includes('module tree contains symlink'), rejected.output)
})
