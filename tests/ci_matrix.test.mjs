// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* PR matrices follow source ownership and transitive dependencies. */

import assert from 'node:assert/strict'
import { execFile, execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  PRECHECK,
  PRECHECK_APP,
  dependencyGraph,
  owner,
  passedRows,
  remainingRows,
  selectMatrix,
} from '../scripts/ci_matrix.mjs'
import { YamlError, dump, load } from '../scripts/yaml_safe.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const HEAD = 'a'.repeat(40)
const COMMITTED = 1797825600

function precheck(changes = {}) {
  return {
    id: 7,
    name: PRECHECK,
    head_sha: HEAD,
    status: 'completed',
    conclusion: 'success',
    completed_at: '2026-12-21T04:20:00Z',
    app: { id: PRECHECK_APP, slug: 'kickside-ci' },
    output: { text: JSON.stringify({ base: 'b'.repeat(40), rows: [['core/base', 'sqlite'], ['core/base', 'postgres']] }) },
    ...changes,
  }
}

function createFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ci-matrix-'))
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  const write = (rel, content) => {
    const target = path.join(root, rel)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.writeFileSync(target, content)
  }
  const dependency = (mod, dep, directory = 'src') => {
    write(`${mod}/${directory}/_index.yaml`, dump({
      entries: [{ kind: 'ns.dependency', component: `example/${dep}` }],
    }))
  }
  const commit = () => {
    git('add', '.')
    git('commit', '-qm', 'test fixture')
    return git('rev-parse', 'HEAD')
  }
  git('init', '-q')
  git('config', 'user.name', 'Test')
  git('config', 'user.email', 'test@example.invalid')
  const paths = ['core/base', 'platform/middle', 'platform/leaf', 'platform/other']
  const matrix = {
    include: paths.flatMap(mod => ['sqlite', 'postgres'].map(engine => ({ module: mod, engine, commands: `test ${mod}` }))),
  }
  write('.github/module-matrix.json', JSON.stringify(matrix))
  for (const mod of paths) {
    write(`${mod}/wippy.yaml`, `organization: example\nmodule: ${mod.split('/').pop()}\n`)
  }
  dependency('platform/middle', 'base')
  dependency('platform/leaf', 'middle', 'test')
  const base = commit()
  return { root, paths, matrix, base, git, write, dependency, commit, cleanup: () => fs.rmSync(root, { recursive: true, force: true }) }
}

describe('MatrixTests', () => {
  let fx

  beforeEach(() => { fx = createFixture() })
  afterEach(() => { fx.cleanup() })

  const select = (eventName = 'pull_request', branch = 'feature') => selectMatrix(fx.root, eventName, {
    pull_request: { base: { sha: fx.base }, head: { sha: fx.git('rev-parse', 'HEAD'), ref: branch } },
  })
  const assertModules = (expected, eventName = 'pull_request', branch = 'feature') => {
    const expSet = new Set(expected)
    assert.deepEqual(select(eventName, branch), { include: fx.matrix.include.filter(r => expSet.has(r.module)) })
  }

  it('one module keeps its engines and commands', () => {
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(['platform/other'])
  })

  it('core change selects transitive source and harness dependents', () => {
    fx.write('core/base/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('test files of a module select only that module', () => {
    fx.write('core/base/test/src/case_test.lua', 'return {}')
    fx.write('core/base/ui/tests/page.test.ts', 'export {}')
    fx.commit()
    assertModules(['core/base'])
  })

  it('test files next to a source change keep the dependents', () => {
    fx.write('core/base/test/src/case_test.lua', 'return {}')
    fx.write('core/base/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('a source change keeps its dependents when one of them changes its tests', () => {
    fx.write('core/base/source.lua', 'return {}')
    fx.write('platform/middle/test/src/case_test.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('test files select the modules that read them', () => {
    fx.write('core/base/test/shared/fixture.lua', 'return {}')
    const link = path.join(fx.root, 'platform/other/test/fixture.lua')
    fs.mkdirSync(path.dirname(link), { recursive: true })
    fs.symlinkSync('../../../core/base/test/shared/fixture.lua', link)
    fx.base = fx.commit()
    fx.write('core/base/test/shared/fixture.lua', 'return {changed = true}')
    fx.commit()
    assertModules(['core/base', 'platform/other'])
  })

  it('a build that reads test files of another module keeps its dependents', () => {
    fx.write('core/base/test/shared/value.ts', 'export const value = 1')
    fx.write('platform/middle/ui/src/read.ts', "import {value} from '../../../../core/base/test/shared/value.ts'\n")
    fx.base = fx.commit()
    fx.write('core/base/test/shared/value.ts', 'export const value = 2')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('an import without a file extension reads the test file next to the code', () => {
    fx.write('core/base/ui/src/value.spec.ts', 'export const value = 1')
    fx.write('platform/middle/ui/src/read.ts', "import {value} from '../../../../core/base/ui/src/value.spec'\n")
    fx.base = fx.commit()
    fx.write('core/base/ui/src/value.spec.ts', 'export const value = 2')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('a link to a test directory selects the module that holds the link', () => {
    fx.write('core/base/ui/tests/fixture.ts', 'export const value = 1')
    const link = path.join(fx.root, 'platform/other/test/shared')
    fs.mkdirSync(path.dirname(link), { recursive: true })
    fs.symlinkSync('../../../core/base/ui/tests', link, 'dir')
    fx.base = fx.commit()
    fx.write('core/base/ui/tests/fixture.ts', 'export const value = 2')
    fx.commit()
    assertModules(['core/base', 'platform/other'])
  })

  it('tests next to the code they test select only their module', () => {
    fx.write('core/base/ui/src/app/Page.spec.ts', 'export {}')
    fx.write('core/base/ui/src/app/page.test.mjs', 'export {}')
    fx.commit()
    assertModules(['core/base'])
  })

  it('dependencies use manifest identity and terminate on cycles', () => {
    fx.write('platform/other/wippy.yaml', 'organization: example\nmodule: renamed\n')
    fx.dependency('platform/middle', 'renamed')
    fx.dependency('platform/other', 'middle')
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths.slice(1))
  })

  it('external dependencies and non dependency entries add no edges', () => {
    fx.write('platform/leaf/src/_index.yaml', 'entries:\n  - kind: ns.dependency\n    component: elsewhere/other\n  - kind: registry.entry\n    component: example/other\n')
    fx.write('platform/leaf/test/wippy.lock', dump({ modules: [{ name: 'elsewhere/other' }] }))
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(['platform/other'])
  })

  it('symlinked harness inputs select transitive consumers', () => {
    fx.write('platform/other/src/maintenance_actors/_index.yaml', 'entries: []\n')
    const link = path.join(fx.root, 'platform/middle/test/maintenance_actor_declarations/core/_index.yaml')
    fs.mkdirSync(path.dirname(link), { recursive: true })
    fs.symlinkSync('../../../../other/src/maintenance_actors/_index.yaml', link)
    fx.base = fx.commit()
    fx.write('platform/other/src/maintenance_actors/_index.yaml', 'entries: []\nversion: "1.0"\n')
    fx.commit()
    assertModules(['platform/other', 'platform/middle'])
  })

  it('symlinked directories select consumers', () => {
    fx.write('platform/other/src/policies/policy.lua', 'return {}')
    const link = path.join(fx.root, 'platform/leaf/test/policies')
    fs.mkdirSync(path.dirname(link), { recursive: true })
    fs.symlinkSync('../../other/src/policies', link, 'dir')
    fx.base = fx.commit()
    fx.write('platform/other/src/policies/policy.lua', 'return {changed = true}')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf'])
  })

  it('harness workspace replacements select local consumers', () => {
    fx.dependency('platform/leaf', 'external', 'test')
    fx.write('platform/leaf/test/.wippy.yaml', dump({ workspace: { replacements: { 'example/other': '../../other' } } }))
    fx.write('platform/leaf/test/wippy.lock', dump({ modules: [{ name: 'example/external' }] }))
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf'])
  })

  it('harness dependencies select the harness owner only', () => {
    fx.dependency('platform/middle', 'other', 'test')
    fx.write('platform/leaf/test/wippy.lock', dump({ modules: [{ name: 'example/middle' }] }))
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(['platform/other', 'platform/middle'])
  })

  it('source dependencies of a harness dependent stay transitive', () => {
    fx.dependency('platform/middle', 'other', 'test')
    fx.base = fx.commit()
    fx.write('core/base/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths.slice(0, 3))
  })

  it('lockfile local modules select consumers through external dependencies', () => {
    fx.dependency('platform/middle', 'external')
    fx.write('platform/middle/test/wippy.lock', dump({ modules: [{ name: 'example/external' }, { name: 'example/other' }] }))
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(['platform/middle', 'platform/other'])
  })

  it('unresolved external chain selects consumer and its dependents', () => {
    for (const [index, locked] of [[0, null], [1, [{ name: 'example/base' }]]]) {
      fx.dependency('platform/middle', 'external')
      if (locked !== null) fx.write('platform/middle/test/wippy.lock', dump({ modules: locked }))
      fx.base = fx.commit()
      fx.write('platform/other/source.lua', `return {value = ${index}}`)
      fx.commit()
      assertModules(fx.paths.slice(1))
    }
  })

  it('unresolved external chain does not add jobs for empty diff', () => {
    fx.dependency('platform/middle', 'external')
    fx.base = fx.commit()
    assertModules([])
  })

  it('unresolved shared external chain selects every module', () => {
    fx.dependency('build-inputs', 'external')
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths)
  })

  it('local frontend source imports select their consumers', () => {
    fx.write('platform/leaf/ui/vite.config.ts', "export default {alias: {shared: resolve(__dirname, '../../other/ui/src')}}\n")
    fx.base = fx.commit()
    fx.write('platform/other/ui/src/control.ts', 'export const value = 1')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf'])
  })

  it('shared build dependencies select every module', () => {
    fx.dependency('build-inputs', 'other')
    fx.base = fx.commit()
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths)
  })

  it('renames select both source and destination owners', () => {
    fx.write('platform/other/move.lua', 'return {}')
    fx.base = fx.commit()
    fx.git('mv', 'platform/other/move.lua', 'platform/leaf/move.lua')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf'])
  })

  it('deletions select the owner and dependents', () => {
    fx.git('rm', 'platform/middle/src/_index.yaml')
    fx.commit()
    assertModules(['platform/middle', 'platform/leaf'])
  })

  it('diff uses the merge base', () => {
    fx.write('platform/other/source.lua', 'return {}')
    const head = fx.commit()
    fx.git('reset', '--hard', fx.base)
    fx.write('core/base/unrelated.lua', 'return {}')
    const base = fx.commit()
    const result = selectMatrix(fx.root, 'pull_request', {
      pull_request: { base: { sha: base }, head: { sha: head, ref: 'feature' } },
    })
    assert.deepEqual([...new Set(result.include.map(r => r.module))], ['platform/other'])
  })

  it('matrix row change selects only the module of that row', () => {
    const rows = fx.matrix.include.map(r => (r.module === 'platform/other' ? { ...r, commands: r.commands + ' --changed' } : r))
    fx.write('.github/module-matrix.json', JSON.stringify({ include: rows }))
    fx.commit()
    fx.matrix = { include: rows }
    assertModules(['platform/other'])
  })

  it('matrix row added or removed selects only that module', () => {
    let rows = fx.matrix.include.filter(r => !(r.module === 'platform/leaf' && r.engine === 'postgres'))
    fx.write('.github/module-matrix.json', JSON.stringify({ include: rows }))
    fx.commit()
    fx.matrix = { include: rows }
    assertModules(['platform/leaf'])
    fx.base = fx.git('rev-parse', 'HEAD')
    rows = [...rows, { module: 'platform/other', engine: 'extra', commands: 'test extra' }]
    fx.write('.github/module-matrix.json', JSON.stringify({ include: rows }))
    fx.commit()
    fx.matrix = { include: rows }
    assertModules(['platform/other'])
  })

  it('matrix reordering and whitespace select nothing', () => {
    fx.write('.github/module-matrix.json', JSON.stringify({ include: [...fx.matrix.include].reverse() }, null, 2))
    fx.commit()
    fx.matrix = JSON.parse(fs.readFileSync(path.join(fx.root, '.github/module-matrix.json'), 'utf8'))
    assertModules([])
  })

  it('matrix change with a source change adds the modules of both', () => {
    const rows = fx.matrix.include.map(r => (r.module === 'platform/other' ? { ...r, commands: r.commands + ' --changed' } : r))
    fx.write('.github/module-matrix.json', JSON.stringify({ include: rows }))
    fx.write('core/base/source.lua', 'return {}')
    fx.commit()
    fx.matrix = { include: rows }
    assertModules(fx.paths)
  })

  it('matrix changes beyond rows select the full matrix', () => {
    const full = { ...fx.matrix, 'fail-fast': false }
    fx.write('.github/module-matrix.json', JSON.stringify(full))
    fx.commit()
    assert.deepEqual(select(), full)
  })

  it('test sources that read other modules select only their owner', () => {
    fx.dependency('platform/middle', 'leaf')
    fx.write('platform/leaf/ui/tests/read.test.ts', "import {value} from '../../../other/ui/src/value'\n")
    fx.write('platform/leaf/ui/vitest.config.ts', "export default {root: '../../other/ui/'}\n")
    fx.base = fx.commit()
    fx.write('platform/other/ui/src/value.ts', 'export const value = 1')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf'])
  })

  it('build sources that read other modules keep transitive consumers', () => {
    fx.dependency('platform/middle', 'leaf')
    fx.write('platform/leaf/ui/src/read.ts', "import {value} from '../../../other/ui/src/value'\n")
    fx.base = fx.commit()
    fx.write('platform/other/ui/src/value.ts', 'export const value = 1')
    fx.commit()
    assertModules(['platform/other', 'platform/leaf', 'platform/middle'])
  })

  it('shared paths select the full matrix', () => {
    for (const p of ['.github/workflows/ci.yml', 'Makefile', 'scripts/build.mjs', 'build-inputs/source.lua', 'root-config.yaml', 'core/shared.lua']) {
      fx.write(p, 'shared input')
      fx.commit()
      assertModules(fx.paths)
      fx.git('reset', '--hard', fx.base)
    }
  })

  it('main push dispatch and reusable workflow keep the full matrix', () => {
    for (const eventName of ['push', 'workflow_dispatch', 'workflow_call']) {
      assert.deepEqual(selectMatrix(fx.root, eventName, {}), fx.matrix)
    }
  })

  it('release please pr keeps the full matrix', () => {
    fx.write('platform/other/source.lua', 'return {}')
    fx.commit()
    assertModules(fx.paths, 'pull_request', 'release-please--branches--main')
  })

  it('empty diff emits no jobs', () => {
    assertModules([])
  })

  it('missing diff commit fails', () => {
    fx.base = 'f'.repeat(40)
    assert.throws(() => select())
  })

  it('invalid dependency yaml fails', () => {
    fx.write('platform/other/src/_index.yaml', 'entries: [ns.dependency')
    fx.commit()
    assert.throws(() => select(), YamlError)
  })

  it('cli writes matrix and module outputs', () => {
    fx.write('platform/other/source.lua', 'return {}')
    const head = fx.commit()
    const event = path.join(fx.root, 'event.json')
    fs.writeFileSync(event, JSON.stringify({ pull_request: { base: { sha: fx.base }, head: { sha: head, ref: 'feature' } } }))
    const output = path.join(fx.root, 'output')
    execFileSync(process.execPath, [path.join(ROOT, 'scripts/ci_matrix.mjs'), '--repository', fx.root], {
      env: { ...process.env, GITHUB_EVENT_NAME: 'pull_request', GITHUB_EVENT_PATH: event, GITHUB_OUTPUT: output },
      timeout: 30_000,
    })
    const values = Object.fromEntries(fs.readFileSync(output, 'utf8').trim().split('\n').map(l => {
      const i = l.indexOf('=')
      return [l.slice(0, i), l.slice(i + 1)]
    }))
    assert.deepEqual(JSON.parse(values.modules), ['platform/other'])
    assert.deepEqual(JSON.parse(values.matrix), { include: fx.matrix.include.slice(-2) })
  })
})

describe('PrecheckTests', () => {
  const passed = (...runs) => passedRows({ check_runs: runs }, HEAD, COMMITTED)
  const assertNothing = (reason, ...runs) => {
    const { rows, reason: msg } = passed(...runs)
    assert.equal(rows.size, 0)
    assert.ok(msg.includes(reason), `${msg} does not include ${reason}`)
  }

  it('success of our app names the rows that passed', () => {
    const { rows, base, reason } = passed(precheck())
    assert.deepEqual([...rows].sort(), ['core/base\0postgres', 'core/base\0sqlite'])
    assert.equal(base, 'b'.repeat(40))
    assert.ok(reason.includes('2 rows'))
  })

  it('missing pending red foreign old other-commit checks keep the matrix', () => {
    assertNothing('no pre-check')
    assertNothing('in_progress', precheck({ status: 'in_progress', conclusion: null, completed_at: null }))
    for (const c of ['failure', 'cancelled', 'neutral', 'skipped', 'timed_out', 'action_required']) {
      assertNothing(c, precheck({ conclusion: c }))
    }
    assertNothing('no pre-check', precheck({ app: { id: 15368, slug: 'github-actions' } }))
    assertNothing('no pre-check', precheck({ app: { id: 15368, slug: 'kickside-ci' } }))
    assertNothing('no pre-check', precheck({ app: null }))
    assertNothing('older', precheck({ completed_at: '2026-12-21T03:59:59Z' }))
    assertNothing('another commit', precheck({ head_sha: 'c'.repeat(40) }))
  })

  it('the newest check counts', () => {
    assertNothing('failure', precheck(), precheck({ id: 8, conclusion: 'failure' }))
    assert.equal(passed(precheck({ id: 8 }), precheck({ conclusion: 'failure' })).rows.size, 2)
  })

  it('success without readable rows keeps the matrix', () => {
    const rows = '"rows": [["core/base", "sqlite"]]'
    for (const text of [
      null, '', 'Passed', '{}', '[]', '{"base": "b", "rows": "core/base"}',
      '{"base": "b", "rows": [["core/base"]]}', '{"base": "b", "rows": [[1, 2]]}',
      `{${rows}}`, `{"base": null, ${rows}}`,
    ]) {
      assertNothing('rows', precheck({ output: { text } }))
    }
  })

  it('rows the precheck did not run stay', () => {
    const matrix = { include: ['core/base', 'platform/middle'].map(m => ({ module: m, engine: 'sqlite', commands: 'test' })) }
    assert.deepEqual(remainingRows(matrix, new Set(['core/base\0sqlite'])), { include: matrix.include.slice(1) })
    assert.deepEqual(remainingRows(matrix, new Set()), matrix)
  })
})

describe('PrecheckCommandTests', () => {
  let fx
  let changes

  beforeEach(() => { fx = createFixture(); changes = 0 })
  afterEach(() => { fx.cleanup() })

  async function runCmd(answer, { eventName = 'pull_request', branch = 'feature', status = 200, filePath = 'core/base/source.lua', mainChanges = [] } = {}) {
    const main = fx.git('rev-parse', '--abbrev-ref', 'HEAD')
    changes += 1
    fx.base = fx.git('rev-parse', 'HEAD')
    const checked = fx.base
    fx.git('branch', `feature-${changes}`)
    const featureDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ci-matrix-feat-'))
    const serverRequests = []
    let head
    const server = http.createServer((req, res) => {
      serverRequests.push(req.url)
      const body = typeof answer === 'function' ? answer(head, checked) : answer
      res.writeHead(status)
      res.end(Buffer.isBuffer(body) ? body : JSON.stringify(body))
    })
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    try {
      // Create feature commit using a worktree to avoid git checkout
      fx.git('worktree', 'add', '-q', featureDir, `feature-${changes}`)
      const target = path.join(featureDir, filePath)
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, `-- ${changes}`)
      execFileSync('git', ['add', '.'], { cwd: featureDir })
      execFileSync('git', ['commit', '-qm', 'feature'], { cwd: featureDir })
      head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: featureDir, encoding: 'utf8' }).trim()
      fx.git('worktree', 'remove', '--force', featureDir)

      for (const changed of mainChanges) {
        fx.write(changed, `-- main ${changes}`)
        fx.base = fx.commit()
      }
      fx.git('merge', '-q', '--no-ff', '-m', 'merge', head)
      void main

      const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'ci-matrix-io-'))
      try {
        const event = path.join(scratch, 'event.json')
        fs.writeFileSync(event, JSON.stringify({ pull_request: { base: { sha: fx.base }, head: { sha: head, ref: branch } } }))
        const output = path.join(scratch, 'output')
        const result = await new Promise((resolve, reject) => {
          execFile(process.execPath, [path.join(ROOT, 'scripts/ci_matrix.mjs'), '--repository', fx.root], {
            encoding: 'utf8',
            timeout: 30_000,
            env: {
              ...process.env,
              GITHUB_EVENT_NAME: eventName,
              GITHUB_EVENT_PATH: event,
              GITHUB_OUTPUT: output,
              GITHUB_TOKEN: 'token',
              GITHUB_REPOSITORY: 'example/app',
              GITHUB_API_URL: `http://127.0.0.1:${server.address().port}`,
            },
          }, (error, stdout, stderr) => {
            if (error && error.killed) reject(error)
            else resolve({ status: error ? error.code : 0, stdout, stderr })
          })
        })
        assert.equal(result.status, 0, result.stderr)
        const values = Object.fromEntries(fs.readFileSync(output, 'utf8').trim().split('\n').map(l => {
          const i = l.indexOf('=')
          return [l.slice(0, i), l.slice(i + 1)]
        }))
        const rows = JSON.parse(values.matrix).include.map(r => [r.module, r.engine])
        return { rows, modules: JSON.parse(values.modules), log: result.stdout, requests: serverRequests }
      } finally {
        fs.rmSync(scratch, { recursive: true, force: true })
      }
    } finally {
      server.closeAllConnections()
      server.close()
      fs.rmSync(featureDir, { recursive: true, force: true })
    }
  }

  const passing = (mods, base = null) => (head, checked) => ({
    check_runs: [precheck({
      head_sha: head,
      completed_at: '2999-01-01T00:00:00Z',
      output: {
        text: JSON.stringify({
          base: base ?? checked,
          rows: mods.flatMap(m => ['sqlite', 'postgres'].map(e => [m, e])),
        }),
      },
    })],
  })

  it('prechecked rows leave and dependents stay', async () => {
    const { rows, modules, log, requests } = await runCmd(passing(['core/base']))
    assert.deepEqual([...new Set(rows.map(r => r[0]))].sort(), ['platform/leaf', 'platform/middle'])
    assert.deepEqual(modules, fx.paths.slice(0, 3).sort())
    assert.ok(log.includes('core/base / sqlite'))
    assert.equal(requests.length, 1)
  })

  it('matrix is empty when every selected row passed', async () => {
    const { rows, modules } = await runCmd(passing(fx.paths.slice(0, 3)))
    assert.deepEqual(rows, [])
    assert.deepEqual(modules, fx.paths.slice(0, 3).sort())
  })

  it('main changes rerun only affected modules', async () => {
    const r1 = await runCmd(passing(fx.paths.slice(0, 3)))
    assert.deepEqual(r1.rows, [])
    const r2 = await runCmd(passing(fx.paths.slice(0, 3)), { mainChanges: ['platform/other/source.lua'] })
    assert.deepEqual(r2.rows, [])
    const r3 = await runCmd(passing(fx.paths.slice(0, 3)), { mainChanges: ['platform/leaf/source.lua'] })
    assert.deepEqual([...new Set(r3.rows.map(r => r[0]))].sort(), ['platform/leaf'])
    assert.ok(r3.log.includes('main changed since the pre-check'))
    const r4 = await runCmd(passing(fx.paths.slice(0, 3)), { mainChanges: ['platform/middle/source.lua'] })
    assert.deepEqual([...new Set(r4.rows.map(r => r[0]))].sort(), ['platform/leaf', 'platform/middle'])
    const r5 = await runCmd(passing(fx.paths.slice(0, 3)), { mainChanges: ['scripts/shared.mjs'] })
    assert.deepEqual([...new Set(r5.rows.map(r => r[0]))].sort(), fx.paths.slice(0, 3).sort())
  })

  it('unreadable api or unknown base keeps the matrix', async () => {
    for (const [answer, status] of [[{ message: 'Server Error' }, 502], [Buffer.from('<html>'), 200], [{}, 200], [[], 200]]) {
      const { rows, log } = await runCmd(answer, { status })
      assert.equal(rows.length, 6)
      assert.ok(log.includes('every selected row runs'))
    }
    for (const base of ['f'.repeat(40), 'main', '--help']) {
      const { rows, log } = await runCmd(passing(fx.paths.slice(0, 3), base))
      assert.deepEqual([...new Set(rows.map(r => r[0]))].sort(), fx.paths.slice(0, 3).sort())
      assert.ok(log.includes('every selected row runs'))
    }
  })

  it('the full matrix always runs', async () => {
    const src = 'core/base/source.lua'
    for (const [eventName, branch, filePath] of [
      ['push', 'main', src],
      ['workflow_dispatch', 'main', src],
      ['pull_request', 'release-please--branches--main', src],
      ['pull_request', 'feature', '.github/workflows/ci.yml'],
    ]) {
      const { rows, requests } = await runCmd(passing(fx.paths), { eventName, branch, filePath })
      assert.equal(rows.length, 8)
      assert.deepEqual(requests, [])
    }
  })
})

describe('WorkflowTests', () => {
  it('repository harness inputs have dependency edges', () => {
    const modules = [...new Set(JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include.map(r => r.module))].sort()
    const { consumers, harnessConsumers } = dependencyGraph(ROOT, modules)
    for (const [dep, consumer] of [
      ['core/core', 'core/execution'],
      ['platform/workflows', 'core/component'],
      ['platform/oauth', 'platform/sync'],
    ]) {
      assert.ok(consumers.get(dep).has(consumer) || harnessConsumers.get(dep).has(consumer), `${dep} -> ${consumer}`)
    }
    assert.equal(consumers.get('platform/automation').has('platform/identity'), false)
    assert.equal(harnessConsumers.get('platform/automation').has('platform/identity'), true)
  })

  it('workflow consumes selection and keeps check names', () => {
    const jobs = load(fs.readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8')).jobs
    const modules = jobs.modules
    assert.equal(modules.name, '${{ matrix.module }} / ${{ matrix.engine }}')
    assert.equal(modules.needs, 'select-modules')
    assert.equal(modules.strategy.matrix, '${{ fromJSON(needs.select-modules.outputs.matrix) }}')
    assert.ok(modules.if.includes('fromJSON(needs.select-modules.outputs.matrix).include[0] != null'))
    assert.ok(jobs['modules-fork'].if.includes('fromJSON(needs.select-modules.outputs.matrix).include[0] != null'))
    assert.equal(jobs['modules-fork']['runs-on'], 'ubuntu-24.04')
    assert.equal(Object.hasOwn(jobs['modules-fork'], 'container'), false)
    assert.ok(jobs['app-release-assets'].if.includes('fromJSON(needs.select-modules.outputs.modules)'))
    assert.ok(jobs['app-release-assets-fork'].if.includes('fromJSON(needs.select-modules.outputs.modules)'))
    assert.equal(jobs['app-release-assets-fork']['runs-on'], 'ubuntu-24.04')
    assert.equal(Object.hasOwn(jobs['app-release-assets-fork'], 'container'), false)
    const selector = jobs['select-modules']
    const checkout = selector.steps.find(step => step.uses)
    assert.equal(checkout.with['fetch-depth'], 0)
    const commands = selector.steps.map(step => step.run || '').join('\n')
    assert.ok(commands.includes('ci_matrix.test.mjs'))
    assert.ok(commands.includes('scripts/ci_matrix.mjs'))
    assert.deepEqual(selector.permissions, { contents: 'read', checks: 'read' })
    const selectStep = selector.steps.find(step => step.id === 'select')
    assert.deepEqual(selectStep.env, { GITHUB_TOKEN: '${{ github.token }}' })
  })

  it('full matrix matches the module catalog and engine profiles', () => {
    const matrix = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/modules.json'), 'utf8')).modules
    const expected = new Set()
    for (const [mod, spec] of Object.entries(catalog)) {
      for (const engine of ['sqlite', ...spec.profiles]) {
        expected.add(`${mod}\0${engine}`)
        if (spec.load_tests) expected.add(`${mod}\0${engine}-load`)
      }
    }
    expected.add('app/templates/plugin\0sqlite')
    expected.add('app/templates/plugin\0postgres')
    assert.deepEqual(matrix.map(r => `${r.module}\0${r.engine}`).sort(), [...expected].sort())
    assert.ok(matrix.every(r => r.commands.startsWith('set -euo pipefail\n')))
  })

  it('nested template paths match their own matrix owner', () => {
    assert.equal(owner('app/templates/plugin/src/log.lua', ['app', 'app/templates/plugin']), 'app/templates/plugin')
    assert.equal(owner('app/src/app/_index.yaml', ['app', 'app/templates/plugin']), 'app')
  })

  it('release publishes each module with the type of its manifest', () => {
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/modules.json'), 'utf8')).modules
    for (const [mod, spec] of Object.entries(catalog)) {
      const manifest = load(fs.readFileSync(path.join(ROOT, spec.path, 'wippy.yaml'), 'utf8'))
      assert.equal(spec.type, manifest.type, mod)
    }
  })
})

describe('LoadRowTests', () => {
  it('load rows and plain test runs are configured correctly', () => {
    const rows = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
    const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/modules.json'), 'utf8')).modules
    const loadMods = Object.fromEntries(Object.entries(catalog).filter(([, spec]) => spec.load_tests))
    assert.deepEqual(loadMods['core/core'].load_tests, ['event.read.test:freshness_load_test'])
    const leftOut = '--set vars.load_suite_type=load'
    for (const row of rows) {
      const loadRow = row.engine.endsWith('-load')
      assert.equal(row.commands.includes(leftOut), Object.hasOwn(loadMods, row.module) && !loadRow)
      assert.equal(row.runner ?? null, loadRow ? 'large' : null)
      if (loadRow) {
        const cmd = row.commands.split('\n').find(l => l.startsWith('wippy test '))
        assert.ok(cmd.startsWith('wippy test ' + loadMods[row.module].load_tests.join(' ') + ' '))
        assert.ok(row.commands.includes('/No tests found/ { empty=1 }'))
      }
    }
    for (const [mod, spec] of Object.entries(loadMods)) {
      const harness = load(fs.readFileSync(path.join(ROOT, mod, spec.harness, '.wippy.yaml'), 'utf8'))
      assert.equal(harness.vars.load_suite_type, 'test')
      for (const name of spec.load_tests) {
        assert.equal(harness.override[`${name}:meta.type`], '${load_suite_type}')
      }
    }
    const runsOn = load(fs.readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8')).jobs.modules['runs-on']
    assert.ok(runsOn.startsWith("${{ matrix.runner == 'large' && 'kickside-k3s-large' || "), runsOn)
  })
})

describe('BuildInputLockTest', () => {
  it('application frontend locks the ui kit its release build installs', () => {
    const modules = load(fs.readFileSync(path.join(ROOT, 'build-inputs/wippy.lock'), 'utf8')).modules
    const installed = Object.fromEntries(modules.map(m => [m.name, m.version]))['kickside/ui-kit']
    const packages = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/frontend/applications/main/package-lock.json'), 'utf8')).packages
    assert.equal(packages['.wippy/npm/@kickside/ui-kit'].version, installed)
  })
})

function uiTestFiles(dir) {
  const skip = new Set(['node_modules', '.wippy', 'dist'])
  const out = []
  const visit = (cur) => {
    for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
      if (skip.has(entry.name)) continue
      const full = path.join(cur, entry.name)
      if (entry.isDirectory()) visit(full)
      else if (entry.isFile() && /\.(?:test\.ts|spec\.ts|test\.mjs)$/.test(entry.name)) {
        out.push(path.relative(dir, full).split(path.sep).join('/'))
      }
    }
  }
  visit(dir)
  return out.sort()
}

function rowRunsUiTests(mod, commands, files) {
  const name = mod.split('/').pop()
  const lines = commands.split(/\r?\n/)
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  if (lines.some(l => new RegExp(`^make -C ${esc(mod)} test-ui(?:\\s|$)`).test(l))) {
    const makefile = path.join(ROOT, mod, 'Makefile')
    return fs.existsSync(makefile) && /^test-ui:/m.test(fs.readFileSync(makefile, 'utf8'))
  }
  if (lines.some(l => new RegExp(`^make test MOD=${esc(name)}(?:\\s|$)`).test(l))) return true
  const re = new RegExp(`^\\(\\s*cd ${esc(mod)}/ui && npx --no-install vitest run(?:\\s+--config\\s+(\\S+))?(?:\\s|$)`)
  for (const l of lines) {
    const m = re.exec(l)
    if (!m) continue
    if (!m[1]) return true
    const cfg = fs.readFileSync(path.join(ROOT, mod, 'ui', m[1]), 'utf8')
    if (files.every(f => cfg.includes(f))) return true
  }
  return false
}

describe('InterfaceTestsGuard', () => {
  it('every module with ui tests runs them in ci', () => {
    const rows = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
    const byMod = new Map()
    for (const row of rows) {
      if (!byMod.has(row.module)) byMod.set(row.module, [])
      byMod.get(row.module).push(row.commands)
    }
    const missing = []
    for (const group of ['core', 'platform']) {
      for (const entry of fs.readdirSync(path.join(ROOT, group), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const uiDir = path.join(ROOT, group, entry.name, 'ui')
        if (!entry.isDirectory() || !fs.existsSync(uiDir) || !fs.statSync(uiDir).isDirectory()) continue
        const files = uiTestFiles(uiDir)
        if (files.length === 0) continue
        const mod = `${group}/${entry.name}`
        if (!(byMod.get(mod) || []).some(cmd => rowRunsUiTests(mod, cmd, files))) missing.push(mod)
      }
    }
    assert.deepEqual(missing, [])
  })

  it('other package test suites run in ci', () => {
    const rows = JSON.parse(fs.readFileSync(path.join(ROOT, '.github/module-matrix.json'), 'utf8')).include
    assert.ok(rows.filter(r => r.module === 'platform/ui-kit').some(r => r.commands.includes('cd platform/ui-kit\nmake test\n')))
    const mk = fs.readFileSync(path.join(ROOT, 'platform/ui-kit/Makefile'), 'utf8')
    assert.ok(mk.includes('node --test test/*.test.mjs'))
    assert.ok(mk.includes('npx --no-install vitest run'))
    const wf = fs.readFileSync(path.join(ROOT, '.github/workflows/ci.yml'), 'utf8')
    assert.ok(wf.includes('npm test --prefix app/frontend/applications/main'))
    assert.ok(wf.includes('node --test app/scripts/check-app-bundle.test.mjs'))
  })
})
