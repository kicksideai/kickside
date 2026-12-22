// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Exercise qualified archive publication with real subprocesses and a fixture registry. */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { publishVerified } from '../scripts/publish-release-modules.mjs'
import { FAKE_WIPPY } from './release_registry_fixture.mjs'

const MANIFEST_TRAILER = 'Hub-Artifact-Manifest-SHA256'
const sha256Hex = buf => createHash('sha256').update(buf).digest('hex')

describe('VerifiedPublication', () => {
  let tmpDir
  let root
  let evidence
  let manifest
  let state
  let wippy
  let modules
  let base
  let savedEnv

  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' })

  function commit(message, ...options) {
    git('add', '.')
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '-qm', message, ...options)
  }

  function tagRelease(paths, { qualified = true } = {}) {
    git('reset', '--soft', base)
    const versions = Object.fromEntries(Object.keys(modules).map(p => [p, paths.includes(p) ? '1.2.3' : '1.2.2']))
    fs.writeFileSync(path.join(root, '.release-please-manifest.json'), JSON.stringify(versions))
    commit('release fixture')
    const release = {
      repository: 'kickside',
      base,
      head: git('rev-parse', 'HEAD').trim(),
      source_tree: git('rev-parse', 'HEAD^{tree}').trim(),
      changed_public_paths: [...paths].sort(),
    }
    fs.writeFileSync(path.join(evidence, 'release.json'), JSON.stringify(release))
    const proofs = {}
    for (const p of paths) {
      const name = `fixture/${modules[p].module}`
      const filename = `${name.replaceAll('/', '_')}-1.2.3.wapp`
      const archive = Buffer.from(JSON.stringify({ name, version: '1.2.3', envelope: 'tested-package' }))
      fs.writeFileSync(path.join(evidence, filename), archive)
      proofs[name] = { path: p, version: '1.2.3', artifact: filename, sha256: sha256Hex(archive) }
    }
    fs.writeFileSync(manifest, JSON.stringify(proofs))
    for (const engine of ['sqlite', 'postgres']) {
      const dir = path.join(evidence, engine)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(
        path.join(dir, 'artifacts.json'),
        JSON.stringify(Object.fromEntries(Object.entries(proofs).map(([name, row]) => [name, { ...row, state: 'exercised' }]))),
      )
    }
    if (qualified) {
      const digest = sha256Hex(fs.readFileSync(manifest))
      commit(`release fixture\n\n${MANIFEST_TRAILER}: ${digest}`, '--amend')
    }
    for (const p of paths) {
      git('tag', '-f', `${modules[p].module}-v1.2.3`)
    }
  }

  function setDependencies(modPath, dependencies) {
    const declaration = path.join(root, modPath, 'module.json')
    const mod = JSON.parse(fs.readFileSync(declaration, 'utf8'))
    mod.dependencies = dependencies
    fs.writeFileSync(declaration, JSON.stringify(mod))
  }

  function runPublication({ verifyOnly = false } = {}) {
    publishVerified(root, evidence, wippy, { verifyOnly })
  }

  function events() {
    const eventsPath = path.join(state, 'events')
    if (!fs.existsSync(eventsPath)) return []
    return fs.readFileSync(eventsPath, 'utf8').trim().split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line))
  }

  function withEnv(overrides, fn) {
    const saved = {}
    for (const [k, v] of Object.entries(overrides)) {
      saved[k] = process.env[k]
      process.env[k] = v
    }
    try {
      return fn()
    } finally {
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k]
        else process.env[k] = v
      }
    }
  }

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'release-verified-'))
    root = path.join(tmpDir, 'repo')
    fs.mkdirSync(root)
    evidence = path.join(tmpDir, 'evidence')
    fs.mkdirSync(evidence)
    manifest = path.join(evidence, 'artifacts.json')
    state = path.join(root, 'registry')
    fs.mkdirSync(state)
    wippy = path.join(root, 'fixture-wippy')
    fs.writeFileSync(wippy, FAKE_WIPPY, { mode: 0o755 })
    savedEnv = {
      RELEASE_TEST_STATE: process.env.RELEASE_TEST_STATE,
      RELEASE_TEST_VERIFY_ARCHIVE: process.env.RELEASE_TEST_VERIFY_ARCHIVE,
    }
    process.env.RELEASE_TEST_STATE = state
    process.env.RELEASE_TEST_VERIFY_ARCHIVE = '1'
    fs.writeFileSync(path.join(root, '.gitignore'), 'registry/\nfixture-wippy\n')
    modules = {
      app: { path: 'app', organization: 'fixture', module: 'app', type: 'application', visibility: 'public', embed: [], targets: ['build'] },
      'platform/first': { path: 'platform/first', organization: 'fixture', module: 'first', type: 'library', visibility: 'public', embed: [], targets: [] },
      'platform/page': { path: 'platform/page', organization: 'fixture', module: 'page', type: 'plugin', visibility: 'public', embed: ['fixture.page:ui_fs'], targets: ['build'] },
      'platform/runtime': { path: 'platform/runtime', organization: 'fixture', module: 'runtime', type: 'library', visibility: 'public', embed: [], targets: [] },
      'platform/tool': { path: 'platform/tool', organization: 'fixture', module: 'tool', type: 'library', visibility: 'public', embed: [], targets: ['build'] },
    }
    fs.mkdirSync(path.join(root, '.github'))
    fs.writeFileSync(path.join(root, '.github/modules.json'), JSON.stringify({ modules }))
    fs.writeFileSync(path.join(root, '.release-please-manifest.json'), JSON.stringify(Object.fromEntries(Object.keys(modules).map(p => [p, '1.2.2']))))
    fs.writeFileSync(path.join(root, 'release-please-config.json'), JSON.stringify({
      packages: Object.fromEntries(Object.entries(modules).map(([p, m]) => [p, { component: m.module }])),
    }))
    fs.writeFileSync(path.join(root, 'Makefile'), 'release-build-inputs:\n\t@if [ "$(MOD)" = page ]; then echo build-inputs/src; fi\n')
    const buildInputs = path.join(root, 'build-inputs/src')
    fs.mkdirSync(buildInputs, { recursive: true })
    fs.writeFileSync(path.join(buildInputs, 'dependencies.json'), '["fixture/tool"]')
    for (const [p, mod] of Object.entries(modules)) {
      const dir = path.join(root, p)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, 'module.json'), JSON.stringify({ name: `fixture/${mod.module}`, build: mod.targets.includes('build') }))
    }
    git('init', '-q')
    commit('base fixture')
    base = git('rev-parse', 'HEAD').trim()
    tagRelease(['platform/page', 'platform/first'])
  })

  afterEach(() => {
    for (const [k, v] of Object.entries(savedEnv)) {
      if (v === undefined) delete process.env[k]
      else process.env[k] = v
    }
    fs.rmSync(tmpDir, { recursive: true, force: true })
  })

  it('publishes exact companions then app and resumes without overwriting', () => {
    tagRelease(['app', 'platform/page', 'platform/first'])
    runPublication()
    assert.deepEqual(
      events().filter(e => e.step === 'publish').map(e => e.name),
      ['fixture/first', 'fixture/page', 'fixture/app'],
    )
    for (const mod of ['first', 'page', 'app']) {
      assert.deepEqual(
        fs.readFileSync(path.join(state, `fixture-${mod}-1.2.3`)),
        fs.readFileSync(path.join(evidence, `fixture_${mod}-1.2.3.wapp`)),
      )
    }
    runPublication()
    assert.equal(events().filter(e => e.step === 'publish').length, 3)
  })

  it('partial publication resumes at missing artifact', () => {
    withEnv({ RELEASE_TEST_FAIL_UPLOAD: 'fixture/page' }, () => {
      assert.throws(() => runPublication())
    })
    assert.deepEqual(
      fs.readFileSync(path.join(state, 'fixture-first-1.2.3')),
      fs.readFileSync(path.join(evidence, 'fixture_first-1.2.3.wapp')),
    )
    assert.equal(fs.existsSync(path.join(state, 'fixture-page-1.2.3')), false)
    runPublication()
    assert.deepEqual(
      events().filter(e => e.step === 'publish').map(e => e.name),
      ['fixture/first', 'fixture/page'],
    )
  })

  it('runtime and build dependencies precede their consumers', () => {
    setDependencies('platform/first', ['fixture/runtime', 'external/library'])
    tagRelease(Object.keys(modules).reverse())
    runPublication()
    assert.deepEqual(
      events().filter(e => e.step === 'publish').map(e => e.name),
      ['fixture/runtime', 'fixture/first', 'fixture/tool', 'fixture/page', 'fixture/app'],
    )
  })

  it('dependency cycle prevents all publication', () => {
    setDependencies('platform/first', ['fixture/page'])
    setDependencies('platform/tool', ['fixture/first'])
    tagRelease(Object.keys(modules))
    assert.throws(() => runPublication(), /Companion publication dependency cycle/)
    assert.deepEqual(events(), [])
  })

  it('dependency inspection failure prevents all publication', () => {
    withEnv({ RELEASE_TEST_REGISTRY_ERROR: '1' }, () => {
      assert.throws(() => runPublication())
    })
    assert.deepEqual(events(), [])
  })

  it('single module does not need cohort inspection', () => {
    tagRelease(['platform/first'])
    withEnv({ RELEASE_TEST_REGISTRY_ERROR: '1' }, () => {
      runPublication()
    })
    assert.deepEqual(events().filter(e => e.step === 'publish').map(e => e.name), ['fixture/first'])
  })

  it('later existing conflict prevents all uploads', () => {
    const occupied = path.join(state, 'fixture-page-1.2.3')
    fs.writeFileSync(occupied, 'previously published bytes')
    assert.throws(() => runPublication(), /Published artifact differs/)
    assert.equal(fs.readFileSync(occupied, 'utf8'), 'previously published bytes')
    assert.equal(events().some(e => e.step === 'publish'), false)
  })

  it('changed later archive prevents entire cohort', () => {
    fs.writeFileSync(path.join(evidence, 'fixture_page-1.2.3.wapp'), 'changed after smoke')
    assert.throws(() => runPublication(), /Archive bytes differ/)
    assert.deepEqual(events(), [])
  })

  it('changed uploaded bytes fail verification', () => {
    withEnv({ RELEASE_TEST_CORRUPT_UPLOAD: '1' }, () => {
      assert.throws(() => runPublication(), /Published artifact differs/)
    })
  })

  it('source changes prevent entire cohort', () => {
    fs.writeFileSync(path.join(root, 'platform/page/module.json'), '{}')
    assert.throws(() => runPublication(), /clean checkout/)
    assert.deepEqual(events(), [])
  })

  it('untracked source prevents entire cohort', () => {
    fs.writeFileSync(path.join(root, 'platform/page/unreviewed.lua'), 'return {}')
    assert.throws(() => runPublication(), /clean checkout/)
    assert.deepEqual(events(), [])
  })

  it('registry failure does not become missing artifact', () => {
    withEnv({ RELEASE_TEST_INSTALL_ERROR: 'true' }, () => {
      assert.throws(() => runPublication())
    })
    assert.equal(events().some(e => e.step === 'publish'), false)
  })

  it('mismatched release tag prevents entire cohort', () => {
    git('tag', '-f', 'page-v1.2.3', base)
    assert.throws(() => runPublication(), /exact release tag/)
    assert.deepEqual(events(), [])
  })

  it('app only release still requires both runtime proofs', () => {
    tagRelease(['app'])
    const pgFile = path.join(evidence, 'postgres/artifacts.json')
    const rows = JSON.parse(fs.readFileSync(pgFile, 'utf8'))
    rows['fixture/app'].state = 'packed-only'
    fs.writeFileSync(pgFile, JSON.stringify(rows))
    assert.throws(() => runPublication(), /Smoke evidence differs/)
    assert.deepEqual(events(), [])
  })

  it('raced release tree and parent refuse publication', () => {
    const receiptPath = path.join(evidence, 'release.json')
    const receipt = JSON.parse(fs.readFileSync(receiptPath, 'utf8'))
    for (const field of ['base', 'source_tree']) {
      fs.writeFileSync(receiptPath, JSON.stringify({ ...receipt, [field]: 'a'.repeat(40) }))
      assert.throws(() => runPublication(), /Tagged release .* differs/)
    }
    assert.deepEqual(events(), [])
  })

  it('tagged tree and selected cohort match smoke', () => {
    const receiptPath = path.join(evidence, 'release.json')
    const receipt = JSON.parse(fs.readFileSync(receiptPath, 'utf8'))
    fs.writeFileSync(receiptPath, JSON.stringify({ ...receipt, changed_public_paths: ['platform/first'] }))
    assert.throws(() => runPublication(), /manifest changes differ/)
    assert.deepEqual(events(), [])
  })

  it('verify only checks archives without hub operations', () => {
    runPublication({ verifyOnly: true })
    assert.deepEqual(events(), [])
  })

  it('unmarked tag allows verification only', () => {
    tagRelease(['platform/first'], { qualified: false })
    runPublication({ verifyOnly: true })
    assert.throws(() => runPublication(), new RegExp(MANIFEST_TRAILER))
    assert.deepEqual(events(), [])
  })

  it('tagged digest pins the exact manifest bytes', () => {
    fs.writeFileSync(manifest, fs.readFileSync(manifest, 'utf8') + '\n')
    for (const verifyOnly of [false, true]) {
      assert.throws(() => runPublication({ verifyOnly }), new RegExp(MANIFEST_TRAILER))
    }
    assert.deepEqual(events(), [])
  })
})
